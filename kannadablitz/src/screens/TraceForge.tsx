import { useCallback, useEffect, useMemo, useRef, useState } from "react";
import { go } from "../app/router";
import type { VocabEntry } from "../content/schema";
import {
  drawCenteredGlyph,
  recognizeDrawnGlyph,
  type GlyphMatchCandidate,
} from "../engine/glyphMatch";
import { seeded } from "../engine/rng";
import { useEngine } from "../engine/store";
import {
  buildForgeBoard,
  composeSwipe,
  decomposeWord,
  detectIntendedWords,
  indexVocabForForge,
  type DetectedWord,
  type ForgeTile,
} from "../engine/wordForge";
import { Icon } from "../ui/Icon";
import { Native, SpeakButton } from "../ui/kit";
import { useSayScript } from "../ui/phonetic";

interface StrokePt {
  x: number;
  y: number;
}

interface Feedback {
  tone: "ok" | "hint" | "miss";
  title: string;
  detail?: string;
  word?: VocabEntry;
  points?: number;
}

const INK_COLOR = "#3b1214";

/**
 * Trace & Detect Words practice game ("Trace Forge"):
 * Trace consonants and attach vowels on a calligraphic canvas. Recognizes drawn
 * letters, vowels, and fused consonant+vowel syllables, and predicts the word
 * the learner is trying to write in real time.
 */
export function TraceForge() {
  const { pack, progress, curriculum, next, answer } = useEngine();
  const sayIt = useSayScript();
  const font = pack.config.fontFamily;

  const [boardSeed, setBoardSeed] = useState(() => Date.now() + 71);
  const [selected, setSelected] = useState<ForgeTile[]>([]);
  const [foundIds, setFoundIds] = useState<string[]>([]);
  const [bonusWords, setBonusWords] = useState<VocabEntry[]>([]);
  const [score, setScore] = useState(0);
  const [combo, setCombo] = useState(0);
  const [feedback, setFeedback] = useState<Feedback | null>(null);
  const [revealedHintId, setRevealedHintId] = useState<string | null>(null);

  // Tracing pad state
  const [guideTile, setGuideTile] = useState<ForgeTile | null>(null);
  const [showGuide, setShowGuide] = useState(true);
  const [strokeCount, setStrokeCount] = useState(0);
  const [detectedGlyphs, setDetectedGlyphs] = useState<GlyphMatchCandidate[]>([]);
  const [lastTraceScore, setLastTraceScore] = useState<number | null>(null);

  const canvasBoxRef = useRef<HTMLDivElement>(null);
  const guideCanvasRef = useRef<HTMLCanvasElement>(null);
  const inkCanvasRef = useRef<HTMLCanvasElement>(null);
  const strokesRef = useRef<StrokePt[][]>([]);
  const activeStrokeRef = useRef<{ id: number; pts: StrokePt[] } | null>(null);

  // Learner-relevant vocab pool
  const pool = useMemo(() => {
    const learned = Object.keys(progress.words);
    const lvlIds = curriculum.levels
      .filter(
        (l) =>
          l.mode !== "letters" &&
          l.mode !== "writing" &&
          l.number <= Math.max(6, (next?.levelNumber ?? 4) + 2),
      )
      .flatMap((l) => l.vocabIds);
    const idSet = new Set([...learned, ...lvlIds]);
    const list = pack.vocab.filter((v) => idSet.has(v.id));
    return list.length >= 20 ? list : pack.vocab;
  }, [pack.vocab, progress.words, curriculum.levels, next?.levelNumber]);

  const indexedVocab = useMemo(() => indexVocabForForge(pack.vocab), [pack.vocab]);

  const board = useMemo(
    () => buildForgeBoard(pack, pool, seeded(boardSeed), 12),
    [pack, pool, boardSeed],
  );

  const consonantTiles = useMemo(
    () => board.tiles.filter((t) => t.kind === "consonant"),
    [board.tiles],
  );
  const vowelTiles = useMemo(
    () => board.tiles.filter((t) => t.kind === "vowel"),
    [board.tiles],
  );

  const composed = useMemo(() => composeSwipe(selected), [selected]);
  const detection = useMemo(
    () => detectIntendedWords(composed, indexedVocab, board.buildableIds, 4),
    [composed, indexedVocab, board.buildableIds],
  );

  // If the last composed segment is a bare consonant, attaching a vowel fuses with it!
  const pendingConsonant = useMemo(() => {
    const lastSeg = composed.segments[composed.segments.length - 1];
    if (lastSeg && lastSeg.parts.length === 1 && lastSeg.parts[0].kind === "consonant") {
      return lastSeg.parts[0].text;
    }
    return null;
  }, [composed.segments]);

  // What glyph should be shown as the dotted trace guide on the canvas?
  const activeGuideGlyph = useMemo(() => {
    if (!guideTile) return null;
    if (guideTile.kind === "vowel" && pendingConsonant && guideTile.matra !== undefined) {
      return pendingConsonant + guideTile.matra;
    }
    return guideTile.text;
  }, [guideTile, pendingConsonant]);

  const liveRoman = useMemo(() => {
    if (!composed.text) return "";
    if (detection.exact) return detection.exact.roman;
    if (detection.conjunct) return detection.conjunct.roman;
    return pack.romanize?.(composed.text) ?? "";
  }, [composed.text, detection.exact, detection.conjunct, pack]);

  const targetIds = useMemo(() => new Set(board.targets.map((t) => t.id)), [board.targets]);

  // Candidate list for freehand canvas recognition: all board tiles + fused syllables if a consonant is pending
  const recognitionCandidates = useMemo(() => {
    const list: { tile: ForgeTile; glyph: string; fusedSyllable?: boolean }[] = board.tiles.map(
      (tile) => ({ tile, glyph: tile.text }),
    );
    if (pendingConsonant) {
      for (const v of vowelTiles) {
        if (v.matra) {
          list.push({
            tile: v,
            glyph: pendingConsonant + v.matra,
            fusedSyllable: true,
          });
        }
      }
    }
    return list;
  }, [board.tiles, pendingConsonant, vowelTiles]);

  const redrawInk = useCallback(() => {
    const canvas = inkCanvasRef.current;
    const box = canvasBoxRef.current;
    if (!canvas || !box) return;
    const dpr = window.devicePixelRatio || 1;
    const size = box.clientWidth || 260;
    const targetPx = Math.round(size * dpr);
    if (canvas.width !== targetPx || canvas.height !== targetPx) {
      canvas.width = targetPx;
      canvas.height = targetPx;
    }
    const ctx = canvas.getContext("2d");
    if (!ctx) return;
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    ctx.clearRect(0, 0, size, size);
    ctx.strokeStyle = INK_COLOR;
    ctx.fillStyle = INK_COLOR;
    ctx.lineCap = "round";
    ctx.lineJoin = "round";
    ctx.lineWidth = Math.max(8, size * 0.048);

    const allStrokes = activeStrokeRef.current
      ? [...strokesRef.current, activeStrokeRef.current.pts]
      : strokesRef.current;

    for (const pts of allStrokes) {
      if (!pts.length) continue;
      if (pts.length === 1) {
        ctx.beginPath();
        ctx.arc(pts[0].x * size, pts[0].y * size, ctx.lineWidth / 2, 0, Math.PI * 2);
        ctx.fill();
        continue;
      }
      ctx.beginPath();
      ctx.moveTo(pts[0].x * size, pts[0].y * size);
      for (let i = 1; i < pts.length - 1; i++) {
        const mx = ((pts[i].x + pts[i + 1].x) / 2) * size;
        const my = ((pts[i].y + pts[i + 1].y) / 2) * size;
        ctx.quadraticCurveTo(pts[i].x * size, pts[i].y * size, mx, my);
      }
      const last = pts[pts.length - 1];
      ctx.lineTo(last.x * size, last.y * size);
      ctx.stroke();
    }
  }, []);

  const clearCanvas = useCallback(() => {
    strokesRef.current = [];
    activeStrokeRef.current = null;
    setStrokeCount(0);
    setDetectedGlyphs([]);
    setLastTraceScore(null);
    redrawInk();
  }, [redrawInk]);

  const paintGuide = useCallback(() => {
    const box = canvasBoxRef.current;
    const canvas = guideCanvasRef.current;
    if (!box || !canvas) return;
    const dpr = window.devicePixelRatio || 1;
    const size = box.clientWidth || 260;
    canvas.width = Math.round(size * dpr);
    canvas.height = Math.round(size * dpr);
    const ctx = canvas.getContext("2d");
    if (!ctx) return;
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    ctx.clearRect(0, 0, size, size);

    if (!showGuide || !activeGuideGlyph) return;
    const { x, y } = drawCenteredGlyph(ctx, activeGuideGlyph, size, font);
    ctx.fillStyle = "rgba(242, 183, 5, 0.16)";
    ctx.fillText(activeGuideGlyph, x, y);
    ctx.setLineDash([4, 7]);
    ctx.lineWidth = 2.4;
    ctx.strokeStyle = "rgba(59, 18, 20, 0.45)";
    ctx.strokeText(activeGuideGlyph, x, y);
  }, [activeGuideGlyph, font, showGuide]);

  useEffect(() => {
    let alive = true;
    const run = () => {
      if (!alive) return;
      paintGuide();
      redrawInk();
    };
    void (document.fonts?.ready ?? Promise.resolve()).then(run);
    run();
    const ro = typeof ResizeObserver !== "undefined" ? new ResizeObserver(run) : null;
    if (canvasBoxRef.current) ro?.observe(canvasBoxRef.current);
    return () => {
      alive = false;
      ro?.disconnect();
    };
  }, [paintGuide, redrawInk]);

  const claimWord = useCallback(
    (word: VocabEntry, kind: "exact" | "conjunct") => {
      const alreadyFound = foundIds.includes(word.id) || bonusWords.some((b) => b.id === word.id);
      if (alreadyFound) {
        setFeedback({
          tone: "hint",
          title: `Already traced ${word.script}`,
          detail: `${word.meaning} (${word.roman})`,
          word,
        });
        setSelected([]);
        clearCanvas();
        return;
      }

      const nextCombo = combo + 1;
      const isTarget = targetIds.has(word.id);
      const pts = (isTarget ? 30 : 20) + Math.min(20, (nextCombo - 1) * 5);

      setScore((s) => s + pts);
      setCombo(nextCombo);
      if (isTarget) setFoundIds((cur) => [...cur, word.id]);
      else setBonusWords((cur) => [word, ...cur]);
      setRevealedHintId((cur) => (cur === word.id ? null : cur));

      answer({ correct: true, skill: "vocab", vocabIds: [word.id], traced: true, practice: true });
      navigator.vibrate?.(16);

      setFeedback({
        tone: "ok",
        title:
          kind === "conjunct"
            ? `Detected conjunct word: ${word.script}`
            : isTarget
              ? `Traced & built: ${word.script}`
              : `Bonus word traced: ${word.script}`,
        detail: `${word.meaning} · ${word.roman}`,
        word,
        points: pts,
      });
      setSelected([]);
      setGuideTile(null);
      clearCanvas();
    },
    [answer, bonusWords, clearCanvas, combo, foundIds, targetIds],
  );

  const appendTile = useCallback(
    (tile: ForgeTile, traceAccuracy?: number) => {
      const nextSelected = selected.length >= 8 ? selected : [...selected, tile];
      setSelected(nextSelected);
      setGuideTile(null);
      clearCanvas();
      if (traceAccuracy !== undefined) setLastTraceScore(traceAccuracy);

      const nextComp = composeSwipe(nextSelected);
      const nextDet = detectIntendedWords(nextComp, indexedVocab, board.buildableIds, 4);
      if (nextDet.exact) {
        claimWord(nextDet.exact, "exact");
      } else if (nextDet.conjunct) {
        claimWord(nextDet.conjunct, "conjunct");
      } else {
        const fused = tile.kind === "vowel" && pendingConsonant;
        setFeedback({
          tone: "hint",
          title: fused
            ? `Attached vowel ${tile.text} → ${pendingConsonant}${tile.matra ?? ""}`
            : `Added ${tile.kind === "vowel" ? "vowel" : "letter"} ${tile.text}`,
          detail:
            traceAccuracy !== undefined
              ? `Trace match ${Math.round(traceAccuracy * 100)}%`
              : nextDet.suggestions[0]
                ? `Could be ${nextDet.suggestions[0].vocab.script} (${nextDet.suggestions[0].vocab.meaning})`
                : undefined,
        });
      }
    },
    [board.buildableIds, claimWord, clearCanvas, indexedVocab, pendingConsonant, selected],
  );

  const runDetection = useCallback(() => {
    const ink = inkCanvasRef.current;
    if (!ink || strokesRef.current.length === 0) return;
    redrawInk();
    const matches = recognizeDrawnGlyph(ink, recognitionCandidates, font, 4);
    setDetectedGlyphs(matches);
    if (guideTile && matches.length > 0) {
      const guided = matches.find((m) => m.tile.id === guideTile.id);
      if (guided) setLastTraceScore(guided.score);
    }
  }, [font, guideTile, recognitionCandidates, redrawInk]);

  const onCanvasPointerDown = (e: React.PointerEvent<HTMLCanvasElement>) => {
    if (e.pointerType === "mouse" && e.button !== 0) return;
    const rect = e.currentTarget.getBoundingClientRect();
    if (!rect.width) return;
    e.preventDefault();
    e.currentTarget.setPointerCapture?.(e.pointerId);
    const pt = {
      x: (e.clientX - rect.left) / rect.width,
      y: (e.clientY - rect.top) / rect.height,
    };
    activeStrokeRef.current = { id: e.pointerId, pts: [pt] };
    redrawInk();
  };

  const onCanvasPointerMove = (e: React.PointerEvent<HTMLCanvasElement>) => {
    const cur = activeStrokeRef.current;
    if (!cur || cur.id !== e.pointerId) return;
    const rect = e.currentTarget.getBoundingClientRect();
    if (!rect.width) return;
    e.preventDefault();
    const pt = {
      x: (e.clientX - rect.left) / rect.width,
      y: (e.clientY - rect.top) / rect.height,
    };
    const last = cur.pts[cur.pts.length - 1];
    if (!last || Math.hypot((pt.x - last.x) * rect.width, (pt.y - last.y) * rect.height) >= 1.5) {
      cur.pts.push(pt);
      redrawInk();
    }
  };

  const onCanvasPointerUp = (e: React.PointerEvent<HTMLCanvasElement>) => {
    const cur = activeStrokeRef.current;
    if (!cur || cur.id !== e.pointerId) return;
    strokesRef.current = [...strokesRef.current, cur.pts];
    activeStrokeRef.current = null;
    setStrokeCount(strokesRef.current.length);
    redrawInk();
    runDetection();
  };

  const evaluateWord = () => {
    if (!selected.length) return;
    if (detection.exact) {
      claimWord(detection.exact, "exact");
      return;
    }
    if (detection.conjunct) {
      claimWord(detection.conjunct, "conjunct");
      return;
    }
    const top = detection.suggestions[0];
    if (top && (top.kind === "vowel_hint" || top.kind === "near")) {
      setFeedback({
        tone: "hint",
        title: `Trying to write ${top.vocab.script} (${top.vocab.meaning})?`,
        detail: top.hint ?? `Check the consonants & vowels for ${top.vocab.roman}`,
        word: top.vocab,
      });
      return;
    }
    if (top && top.kind === "prefix") {
      setFeedback({
        tone: "hint",
        title: `Keep tracing — could be ${top.vocab.script} (${top.vocab.meaning})`,
        detail: top.hint,
        word: top.vocab,
      });
      return;
    }
    setCombo(0);
    setFeedback({
      tone: "miss",
      title: `No dictionary word for “${composed.text}”`,
      detail: "Trace a consonant, then attach a vowel sign to build syllables.",
    });
  };

  const guideNextHint = () => {
    const unfound = board.targets.find((t) => !foundIds.includes(t.id));
    if (!unfound) return;
    setRevealedHintId(unfound.id);
    const atoms = decomposeWord(unfound.script);
    const nextIdx = selected.length;
    if (nextIdx < atoms.length) {
      const needed = atoms[nextIdx].text;
      const match = board.tiles.find((t) => t.text === needed);
      if (match) {
        setGuideTile(match);
        setShowGuide(true);
        clearCanvas();
        setFeedback({
          tone: "hint",
          title: `Trace guide for “${unfound.meaning}”`,
          detail:
            match.kind === "vowel" && pendingConsonant
              ? `Trace ${pendingConsonant}${match.matra ?? ""} (${pendingConsonant} + vowel ${match.text})`
              : `Trace ${match.kind === "vowel" ? "vowel" : "letter"} ${match.text}${match.roman ? ` (${match.roman})` : ""}`,
        });
      }
    }
  };

  const acceptSuggestion = (s: DetectedWord) => {
    if (s.kind === "exact" || s.kind === "conjunct") {
      claimWord(s.vocab, s.kind);
      return;
    }
    const atoms = decomposeWord(s.vocab.script);
    const recipe = atoms.map((a) => a.text).join(" + ");
    setFeedback({
      tone: "hint",
      title: `${s.vocab.script} — ${s.vocab.meaning}`,
      detail: `Trace: ${recipe} (${s.vocab.roman})`,
      word: s.vocab,
    });
  };

  const newBoard = () => {
    setBoardSeed((s) => s + 193);
    setSelected([]);
    setFoundIds([]);
    setBonusWords([]);
    setFeedback(null);
    setRevealedHintId(null);
    setGuideTile(null);
    clearCanvas();
  };

  const allTargetsDone = board.targets.length > 0 && foundIds.length >= board.targets.length;

  return (
    <div className="stack lg forge-wrap">
      <div className="row between wrap" style={{ gap: 10 }}>
        <button type="button" className="btn sm ghost" onClick={() => go({ name: "practice" })}>
          <Icon name="arrowLeft" /> Practice
        </button>
        <div className="row" style={{ gap: 12 }}>
          <div className="stat"><b style={{ color: "var(--terracotta)" }}>{score}</b><span>score</span></div>
          <div className="stat"><b>{foundIds.length}/{board.targets.length}</b><span>targets</span></div>
          {combo > 1 && <span className="tag saffron">×{combo} streak</span>}
        </div>
        <button type="button" className="btn sm" onClick={newBoard}>
          <Icon name="shuffle" /> New board
        </button>
      </div>

      <header style={{ display: "grid", gap: 4 }}>
        <span className="eyebrow">Trace Forge · {pack.config.name}</span>
        <h1 style={{ fontSize: 26 }}>Trace &amp; Detect Words</h1>
        <p className="muted" style={{ fontSize: 13.5 }}>
          Trace consonants and attach vowels on the canvas. We recognize your drawn glyphs, fuse vowel signs, and detect the word you&apos;re building.
        </p>
      </header>

      {/* Live Word + Consonant/Vowel Detector */}
      <section className={`card forge-detector ${detection.exact || detection.conjunct ? "matched" : ""}`} aria-live="polite">
        <div className="row between wrap" style={{ gap: 8 }}>
          <div className="row" style={{ gap: 10, alignItems: "baseline", minHeight: 42 }}>
            {composed.text ? (
              <>
                <Native size={34} style={{ lineHeight: 1.15 }}>{composed.text}</Native>
                {liveRoman && <span className="muted" style={{ fontWeight: 700, fontSize: 15 }}>{liveRoman}</span>}
              </>
            ) : (
              <span className="faint" style={{ fontSize: 14, fontWeight: 700 }}>
                Draw a letter below or pick a guide to start building a word…
              </span>
            )}
          </div>
          <div className="row" style={{ gap: 6 }}>
            <span className="forge-badge letter">{composed.consonantCount} {composed.consonantCount === 1 ? "letter" : "letters"}</span>
            <span className="forge-badge vowel">{composed.vowelCount} {composed.vowelCount === 1 ? "vowel" : "vowels"}</span>
          </div>
        </div>

        {composed.segments.length > 0 && (
          <div className="forge-breakdown" aria-label="Traced letters and vowels">
            {composed.segments.map((seg, idx) => (
              <span key={`${seg.result}.${idx}`} className={`forge-seg ${seg.fused ? "fused" : seg.parts[0]?.kind ?? "consonant"}`}>
                {seg.fused ? (
                  <>
                    <span lang={pack.config.id} className="forge-seg-parts">
                      {seg.parts.map((p) => p.text).join(" + ")}
                    </span>
                    <span className="forge-seg-arrow">→</span>
                    <strong lang={pack.config.id}>{seg.result}</strong>
                  </>
                ) : (
                  <>
                    <strong lang={pack.config.id}>{seg.result}</strong>
                    <small>{seg.parts[0]?.kind === "vowel" ? "vowel" : "letter"}</small>
                  </>
                )}
              </span>
            ))}
          </div>
        )}

        {detection.suggestions.length > 0 && (
          <div className="forge-predict" aria-label="Detected words">
            <span className="forge-predict-label">
              {detection.exact || detection.conjunct ? "Detected word:" : "Trying to write:"}
            </span>
            <div className="row wrap" style={{ gap: 6 }}>
              {detection.suggestions.map((s) => (
                <button
                  key={s.vocab.id}
                  type="button"
                  className={`forge-guess ${s.kind}`}
                  onClick={() => acceptSuggestion(s)}
                >
                  <span lang={pack.config.id} className="forge-guess-script">{s.vocab.script}</span>
                  <span className="forge-guess-meaning">{s.vocab.meaning}</span>
                  {s.kind === "vowel_hint" && s.hint && <span className="forge-guess-hint">{s.hint}</span>}
                </button>
              ))}
            </div>
          </div>
        )}

        {feedback && (
          <div className={`forge-feedback ${feedback.tone}`}>
            <div className="row between" style={{ gap: 8, width: "100%" }}>
              <div className="stack" style={{ gap: 2 }}>
                <strong style={{ fontSize: 14 }}>
                  {feedback.title}
                  {feedback.points ? ` (+${feedback.points})` : ""}
                </strong>
                {feedback.detail && <span style={{ fontSize: 12.5 }}>{feedback.detail}</span>}
              </div>
              {feedback.word && <SpeakButton text={feedback.word.script} roman={feedback.word.roman} small />}
            </div>
          </div>
        )}
      </section>

      {/* Tracing Canvas + Consonant & Vowel Attachment Studio */}
      <section className="card trace-forge-studio">
        <div className="trace-forge-pad-col">
          <div className="row between wrap" style={{ gap: 6 }}>
            <span className="eyebrow">
              {activeGuideGlyph
                ? `Guide: ${activeGuideGlyph}`
                : pendingConsonant
                  ? `Draw a vowel to attach to ${pendingConsonant} — or next letter`
                  : "Freehand draw any letter or vowel"}
            </span>
            <button
              type="button"
              className={`chip ${showGuide ? "active" : ""}`}
              onClick={() => setShowGuide((v) => !v)}
              aria-pressed={showGuide}
            >
              <Icon name="eye" /> {showGuide ? "Guide on" : "Freehand"}
            </button>
          </div>

          <div className="trace-forge-board" ref={canvasBoxRef}>
            <canvas ref={guideCanvasRef} aria-hidden="true" />
            <canvas
              ref={inkCanvasRef}
              onPointerDown={onCanvasPointerDown}
              onPointerMove={onCanvasPointerMove}
              onPointerUp={onCanvasPointerUp}
              onPointerCancel={onCanvasPointerUp}
              onContextMenu={(e) => e.preventDefault()}
              aria-label="Tracing canvas for letters and vowels"
              role="img"
            />
          </div>

          {/* Live Glyph Recognition Strip */}
          {detectedGlyphs.length > 0 && (
            <div className="trace-forge-detected" aria-label="Recognized drawn glyphs">
              <span className="forge-predict-label">Detected from your trace (tap to add):</span>
              <div className="row wrap" style={{ gap: 6 }}>
                {detectedGlyphs.map((cand, i) => (
                  <button
                    key={`${cand.tile.id}.${cand.glyph}.${i}`}
                    type="button"
                    className={`forge-guess ${i === 0 ? "exact" : ""}`}
                    onClick={() => appendTile(cand.tile, cand.score)}
                  >
                    <span lang={pack.config.id} className="forge-guess-script">{cand.glyph}</span>
                    <span className="forge-guess-meaning">
                      {cand.fusedSyllable ? "fused" : cand.tile.kind} · {Math.round(cand.score * 100)}%
                    </span>
                  </button>
                ))}
              </div>
            </div>
          )}

          <div className="row wrap" style={{ gap: 6 }}>
            <button
              type="button"
              className="btn sm"
              disabled={!strokeCount}
              onClick={() => {
                strokesRef.current = strokesRef.current.slice(0, -1);
                setStrokeCount(strokesRef.current.length);
                redrawInk();
                if (strokesRef.current.length) runDetection();
                else setDetectedGlyphs([]);
              }}
            >
              <Icon name="arrowLeft" /> Undo stroke
            </button>
            <button type="button" className="btn sm" disabled={!strokeCount} onClick={clearCanvas}>
              <Icon name="eraser" /> Clear pad
            </button>
            {guideTile && (
              <button
                type="button"
                className="btn sm primary"
                onClick={() => appendTile(guideTile, lastTraceScore ?? undefined)}
              >
                <Icon name="check" /> Add {activeGuideGlyph}
              </button>
            )}
          </div>
        </div>

        {/* Consonant & Vowel Picker / Attachment Column */}
        <div className="trace-forge-palette">
          <div className="stack" style={{ gap: 6 }}>
            <div className="row between">
              <span className="forge-legend"><i className="dot letter" /> 1. Trace a Consonant</span>
              <span className="faint" style={{ fontSize: 11.5 }}>Tap to load guide</span>
            </div>
            <div className="trace-forge-chips" role="group" aria-label="Consonant letters">
              {consonantTiles.map((tile) => {
                const isGuided = guideTile?.id === tile.id;
                return (
                  <div key={tile.id} className={`trace-chip-pair consonant ${isGuided ? "active" : ""}`}>
                    <button
                      type="button"
                      className="trace-chip-main"
                      lang={pack.config.id}
                      data-say={sayIt(tile.text)}
                      onClick={() => {
                        setGuideTile(tile);
                        setShowGuide(true);
                        clearCanvas();
                      }}
                      aria-label={`Trace letter ${tile.text}${tile.roman ? ` (${tile.roman})` : ""}`}
                    >
                      <span className="trace-chip-glyph">{tile.text}</span>
                      {tile.roman && <span className="trace-chip-roman">{tile.roman}</span>}
                    </button>
                    <button
                      type="button"
                      className="trace-chip-add"
                      onClick={() => appendTile(tile)}
                      aria-label={`Add letter ${tile.text}`}
                      title={`Add ${tile.text}`}
                    >
                      +
                    </button>
                  </div>
                );
              })}
            </div>
          </div>

          <div className={`stack trace-vowel-box ${pendingConsonant ? "ready" : ""}`} style={{ gap: 6 }}>
            <div className="row between">
              <span className="forge-legend">
                <i className="dot vowel" />{" "}
                {pendingConsonant ? `2. Attach a Vowel to ${pendingConsonant}` : "2. Vowels (attach after a consonant)"}
              </span>
            </div>
            <div className="trace-forge-chips" role="group" aria-label="Vowel signs">
              {vowelTiles.map((tile) => {
                const isGuided = guideTile?.id === tile.id;
                const preview =
                  pendingConsonant && tile.matra !== undefined
                    ? pendingConsonant + tile.matra
                    : tile.text;
                return (
                  <div key={tile.id} className={`trace-chip-pair vowel ${isGuided ? "active" : ""}`}>
                    <button
                      type="button"
                      className="trace-chip-main"
                      lang={pack.config.id}
                      data-say={sayIt(preview)}
                      onClick={() => {
                        setGuideTile(tile);
                        setShowGuide(true);
                        clearCanvas();
                      }}
                      aria-label={`Trace vowel ${tile.text}${pendingConsonant ? ` as ${preview}` : ""}`}
                    >
                      <span className="trace-chip-glyph">{preview}</span>
                      <span className="trace-chip-roman">
                        {pendingConsonant ? `+${tile.text}` : tile.matra ? `${tile.roman ?? ""} · ${tile.matra}` : tile.roman}
                      </span>
                    </button>
                    <button
                      type="button"
                      className="trace-chip-add"
                      onClick={() => appendTile(tile)}
                      aria-label={`Attach vowel ${tile.text}`}
                      title={`Attach ${tile.text}`}
                    >
                      +
                    </button>
                  </div>
                );
              })}
            </div>
          </div>

          <div className="row wrap" style={{ gap: 8, marginTop: "auto" }}>
            <button
              type="button"
              className="btn sm"
              disabled={!selected.length}
              onClick={() => setSelected((cur) => cur.slice(0, -1))}
            >
              <Icon name="arrowLeft" /> Undo
            </button>
            <button
              type="button"
              className="btn sm"
              disabled={!selected.length}
              onClick={() => { setSelected([]); setFeedback(null); }}
            >
              <Icon name="eraser" /> Clear word
            </button>
            <button
              type="button"
              className="btn sm"
              disabled={allTargetsDone}
              onClick={guideNextHint}
            >
              <Icon name="sparkle" /> Guide next
            </button>
            <button
              type="button"
              className="btn primary"
              style={{ flex: 1 }}
              disabled={selected.length < 2}
              onClick={evaluateWord}
            >
              Check word
            </button>
          </div>
        </div>
      </section>

      {/* Target Words Shelf */}
      <section className="card stack" style={{ gap: 10 }}>
        <div className="row between wrap" style={{ gap: 8 }}>
          <div>
            <span className="eyebrow">Words on this board</span>
            <h2 style={{ fontSize: 18 }}>Trace &amp; build {board.targets.length} target words</h2>
          </div>
          {allTargetsDone ? (
            <button type="button" className="btn sm leaf" onClick={newBoard}>
              <Icon name="sparkle" /> Board cleared! Next board
            </button>
          ) : (
            <span className="muted" style={{ fontSize: 12.5, fontWeight: 700 }}>
              {board.buildableIds.size} total possible
            </span>
          )}
        </div>

        <div className="forge-targets">
          {board.targets.map((t) => {
            const found = foundIds.includes(t.id);
            const atoms = decomposeWord(t.script);
            const cCount = atoms.filter((a) => a.kind === "consonant").length;
            const vCount = atoms.filter((a) => a.kind === "vowel").length;
            const showClue = revealedHintId === t.id;
            return (
              <div key={t.id} className={`forge-target ${found ? "found" : ""}`}>
                {found ? (
                  <div className="row between" style={{ gap: 8 }}>
                    <div className="stack" style={{ gap: 2 }}>
                      <Native size={20}>{t.script}</Native>
                      <span style={{ fontSize: 12.5, fontWeight: 700 }}>{t.meaning}</span>
                      <span className="muted" style={{ fontSize: 11.5 }}>{t.roman}</span>
                    </div>
                    <SpeakButton text={t.script} roman={t.roman} small />
                  </div>
                ) : (
                  <div className="stack" style={{ gap: 4 }}>
                    <div className="row between" style={{ gap: 6 }}>
                      <strong style={{ fontSize: 14 }}>{t.meaning}</strong>
                      <span className="forge-pill-mini">{cCount}L · {vCount}V</span>
                    </div>
                    {showClue ? (
                      <span className="muted" style={{ fontSize: 12 }}>
                        Starts with <strong lang={pack.config.id}>{atoms[0]?.text}</strong> ({t.roman})
                      </span>
                    ) : (
                      <span className="faint" style={{ fontSize: 12 }}>
                        Trace {atoms.length} letters &amp; vowels
                      </span>
                    )}
                  </div>
                )}
              </div>
            );
          })}
        </div>

        {bonusWords.length > 0 && (
          <div className="stack" style={{ gap: 6, marginTop: 6 }}>
            <span className="eyebrow">Bonus words traced ({bonusWords.length})</span>
            <div className="row wrap" style={{ gap: 6 }}>
              {bonusWords.map((w) => (
                <span key={w.id} className="tag leaf">
                  <span lang={pack.config.id} style={{ fontFamily: "var(--native-font)", fontSize: 15 }}>{w.script}</span>
                  {" · "}
                  {w.meaning}
                </span>
              ))}
            </div>
          </div>
        )}
      </section>
    </div>
  );
}
