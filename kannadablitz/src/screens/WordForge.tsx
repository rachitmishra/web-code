import { useCallback, useMemo, useRef, useState } from "react";
import { go } from "../app/router";
import type { VocabEntry } from "../content/schema";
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

interface Point {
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

/**
 * Interactive Letter & Vowel Swipe practice game ("Word Forge"):
 * Swipe (or tap) across consonants and vowels to fuse Indic syllables in real time,
 * see detected letters & vowels, and get live predictions of the word you're trying to write.
 */
export function WordForge() {
  const { pack, progress, curriculum, next, answer } = useEngine();
  const sayIt = useSayScript();

  const [boardSeed, setBoardSeed] = useState(() => Date.now());
  const [selected, setSelected] = useState<ForgeTile[]>([]);
  const [swiping, setSwiping] = useState(false);
  const [pointer, setPointer] = useState<Point | null>(null);
  const [foundIds, setFoundIds] = useState<string[]>([]);
  const [bonusWords, setBonusWords] = useState<VocabEntry[]>([]);
  const [score, setScore] = useState(0);
  const [combo, setCombo] = useState(0);
  const [feedback, setFeedback] = useState<Feedback | null>(null);
  const [revealedHintId, setRevealedHintId] = useState<string | null>(null);

  const gridRef = useRef<HTMLDivElement>(null);
  const tileRefs = useRef<Map<string, HTMLButtonElement>>(new Map());
  const draggedRef = useRef(false);
  const pointerHandledRef = useRef(false);
  const selectedRef = useRef<ForgeTile[]>([]);
  selectedRef.current = selected;

  // Build learner-relevant vocab pool for board generation
  const pool = useMemo(() => {
    const learned = Object.keys(progress.words);
    const lvlIds = curriculum.levels
      .filter((l) => l.mode !== "letters" && l.mode !== "writing" && l.number <= Math.max(6, (next?.levelNumber ?? 4) + 2))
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

  const composed = useMemo(() => composeSwipe(selected), [selected]);
  const detection = useMemo(
    () => detectIntendedWords(composed, indexedVocab, board.buildableIds, 4),
    [composed, indexedVocab, board.buildableIds],
  );

  const liveRoman = useMemo(() => {
    if (!composed.text) return "";
    if (detection.exact) return detection.exact.roman;
    if (detection.conjunct) return detection.conjunct.roman;
    return pack.romanize?.(composed.text) ?? "";
  }, [composed.text, detection.exact, detection.conjunct, pack]);

  const targetIds = useMemo(() => new Set(board.targets.map((t) => t.id)), [board.targets]);

  const claimWord = useCallback(
    (word: VocabEntry, kind: "exact" | "conjunct" | "accepted") => {
      const alreadyFound = foundIds.includes(word.id) || bonusWords.some((b) => b.id === word.id);
      if (alreadyFound) {
        setFeedback({
          tone: "hint",
          title: `Already found ${word.script}`,
          detail: `${word.meaning} (${word.roman})`,
          word,
        });
        setSelected([]);
        return;
      }

      const nextCombo = combo + 1;
      const isTarget = targetIds.has(word.id);
      const pts = (isTarget ? 25 : 15) + Math.min(20, (nextCombo - 1) * 5);

      setScore((s) => s + pts);
      setCombo(nextCombo);
      if (isTarget) {
        setFoundIds((cur) => [...cur, word.id]);
      } else {
        setBonusWords((cur) => [word, ...cur]);
      }
      setRevealedHintId((cur) => (cur === word.id ? null : cur));

      answer({ correct: true, skill: "vocab", vocabIds: [word.id], practice: true });
      navigator.vibrate?.(16);

      setFeedback({
        tone: "ok",
        title: kind === "conjunct" ? `Detected conjunct: ${word.script}` : isTarget ? `Word built: ${word.script}` : `Bonus word: ${word.script}`,
        detail: `${word.meaning} · ${word.roman}`,
        word,
        points: pts,
      });
      setSelected([]);
    },
    [answer, bonusWords, combo, foundIds, targetIds],
  );

  const evaluateCurrent = useCallback(
    (tiles: ForgeTile[], fromSwipeRelease: boolean) => {
      if (tiles.length === 0) return;
      const comp = composeSwipe(tiles);
      const det = detectIntendedWords(comp, indexedVocab, board.buildableIds, 4);

      if (det.exact) {
        claimWord(det.exact, "exact");
        return;
      }
      if (det.conjunct) {
        claimWord(det.conjunct, "conjunct");
        return;
      }

      const top = det.suggestions[0];
      if (top && (top.kind === "vowel_hint" || top.kind === "near")) {
        setFeedback({
          tone: "hint",
          title: `Trying to write ${top.vocab.script} (${top.vocab.meaning})?`,
          detail: top.hint ?? `Check the letters & vowels for ${top.vocab.roman}`,
          word: top.vocab,
        });
        if (fromSwipeRelease) setSelected([]);
        return;
      }

      if (top && top.kind === "prefix") {
        setFeedback({
          tone: "hint",
          title: `Keep going — could be ${top.vocab.script} (${top.vocab.meaning})`,
          detail: top.hint,
          word: top.vocab,
        });
        // Keep tiles in tap mode so the learner can continue building
        if (fromSwipeRelease && tiles.length >= 2) setSelected([]);
        return;
      }

      if (!fromSwipeRelease || tiles.length >= 2) {
        setCombo(0);
        setFeedback({
          tone: "miss",
          title: `No dictionary word for “${comp.text}”`,
          detail: "Try combining a consonant with a vowel to form syllables.",
        });
        setSelected([]);
      }
    },
    [board.buildableIds, claimWord, indexedVocab],
  );

  const localPoint = (clientX: number, clientY: number): Point | null => {
    const r = gridRef.current?.getBoundingClientRect();
    if (!r) return null;
    return { x: clientX - r.left, y: clientY - r.top };
  };

  const tileCenter = (tileId: string): Point | null => {
    const gridRect = gridRef.current?.getBoundingClientRect();
    const el = tileRefs.current.get(tileId);
    if (!gridRect || !el) return null;
    const r = el.getBoundingClientRect();
    return {
      x: r.left - gridRect.left + r.width / 2,
      y: r.top - gridRect.top + r.height / 2,
    };
  };

  const hitTileAt = (clientX: number, clientY: number): ForgeTile | null => {
    for (const tile of board.tiles) {
      const el = tileRefs.current.get(tile.id);
      if (!el) continue;
      const r = el.getBoundingClientRect();
      // Slightly inset hit box (12%) so diagonal swipes glide cleanly between neighbors
      const padX = r.width * 0.12;
      const padY = r.height * 0.12;
      if (
        clientX >= r.left + padX &&
        clientX <= r.right - padX &&
        clientY >= r.top + padY &&
        clientY <= r.bottom - padY
      ) {
        return tile;
      }
    }
    return null;
  };

  const onPointerDown = (e: React.PointerEvent<HTMLDivElement>) => {
    const hit = hitTileAt(e.clientX, e.clientY);
    if (!hit) return;
    e.preventDefault();
    e.currentTarget.setPointerCapture?.(e.pointerId);
    draggedRef.current = false;
    pointerHandledRef.current = true;
    setFeedback(null);
    setSwiping(true);
    setPointer(localPoint(e.clientX, e.clientY));
    setSelected((cur) => {
      if (cur.length >= 8) return cur;
      return [...cur, hit];
    });
  };

  const onPointerMove = (e: React.PointerEvent<HTMLDivElement>) => {
    if (!swiping) return;
    const pt = localPoint(e.clientX, e.clientY);
    if (!pt) return;
    e.preventDefault();
    setPointer(pt);
    const hit = hitTileAt(e.clientX, e.clientY);
    if (!hit) return;

    setSelected((cur) => {
      if (cur.length === 0) return [hit];
      if (cur[cur.length - 1].id === hit.id) return cur;
      // Gliding back onto the second-to-last tile undoes the last tile
      if (cur.length >= 2 && cur[cur.length - 2].id === hit.id) {
        draggedRef.current = true;
        return cur.slice(0, -1);
      }
      if (cur.length >= 8) return cur;
      draggedRef.current = true;
      navigator.vibrate?.(8);
      return [...cur, hit];
    });
  };

  const onPointerUp = () => {
    if (!swiping) return;
    setSwiping(false);
    setPointer(null);
    if (draggedRef.current && selectedRef.current.length >= 2) {
      evaluateCurrent(selectedRef.current, true);
    }
  };

  const onTileClick = (tile: ForgeTile) => {
    if (pointerHandledRef.current) {
      pointerHandledRef.current = false;
      return;
    }
    setFeedback(null);
    setSelected((cur) => (cur.length >= 8 ? cur : [...cur, tile]));
  };

  const giveHint = () => {
    const unfound = board.targets.find((t) => !foundIds.includes(t.id));
    if (!unfound) return;
    setRevealedHintId(unfound.id);
    const atoms = decomposeWord(unfound.script);
    const nextIdx = selected.length;
    if (nextIdx < atoms.length) {
      const needed = atoms[nextIdx].text;
      const match = board.tiles.find((t) => t.text === needed);
      if (match) {
        setSelected((cur) => [...cur, match]);
        setFeedback({
          tone: "hint",
          title: `Hint for “${unfound.meaning}”`,
          detail: `Added ${match.kind === "vowel" ? "vowel" : "letter"} ${match.text}${match.roman ? ` (${match.roman})` : ""}`,
        });
      }
    }
  };

  const newBoard = () => {
    setBoardSeed((s) => s + 137);
    setSelected([]);
    setFoundIds([]);
    setBonusWords([]);
    setFeedback(null);
    setRevealedHintId(null);
  };

  const acceptSuggestion = (s: DetectedWord) => {
    if (s.kind === "exact" || s.kind === "conjunct") {
      claimWord(s.vocab, s.kind);
      return;
    }
    // For prefix / vowel_hint / near, show the learner the exact letter+vowel recipe!
    const atoms = decomposeWord(s.vocab.script);
    const recipe = atoms.map((a) => a.text).join(" + ");
    setFeedback({
      tone: "hint",
      title: `${s.vocab.script} — ${s.vocab.meaning}`,
      detail: `Swipe: ${recipe} (${s.vocab.roman})`,
      word: s.vocab,
    });
  };

  // Compute SVG polyline points across visited tiles
  const trailPoints: string[] = [];
  if (gridRef.current) {
    for (const tile of selected) {
      const c = tileCenter(tile.id);
      if (c) trailPoints.push(`${c.x},${c.y}`);
    }
    if (swiping && pointer && trailPoints.length > 0) {
      trailPoints.push(`${pointer.x},${pointer.y}`);
    }
  }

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
        <span className="eyebrow">Word Forge · {pack.config.name}</span>
        <h1 style={{ fontSize: 26 }}>Letter &amp; Vowel Swipe</h1>
        <p className="muted" style={{ fontSize: 13.5 }}>
          Swipe across consonants and vowels to fuse syllables. We detect your letters, vowels, and the word you&apos;re trying to write in real time.
        </p>
      </header>

      {/* Live Word + Letter/Vowel Detector Card */}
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
                Swipe or tap letters &amp; vowels below…
              </span>
            )}
          </div>
          <div className="row" style={{ gap: 6 }}>
            <span className="forge-badge letter">{composed.consonantCount} {composed.consonantCount === 1 ? "letter" : "letters"}</span>
            <span className="forge-badge vowel">{composed.vowelCount} {composed.vowelCount === 1 ? "vowel" : "vowels"}</span>
          </div>
        </div>

        {/* Live syllable fusion breakdown */}
        {composed.segments.length > 0 && (
          <div className="forge-breakdown" aria-label="Detected letters and vowels">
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

        {/* Live "Trying to write..." word predictions */}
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

        {/* Result / hint toast */}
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

      {/* Interactive Swipe Grid: Consonants + Vowels */}
      <section className="card stack" style={{ gap: 12 }}>
        <div className="row between wrap" style={{ gap: 8 }}>
          <div className="row" style={{ gap: 10, fontSize: 12, fontWeight: 700 }}>
            <span className="forge-legend"><i className="dot letter" /> Letters (Consonants)</span>
            <span className="forge-legend"><i className="dot vowel" /> Vowels (attach as signs)</span>
          </div>
          {allTargetsDone && (
            <button type="button" className="btn sm leaf" onClick={newBoard}>
              <Icon name="sparkle" /> Board cleared! Next board
            </button>
          )}
        </div>

        <div
          ref={gridRef}
          className="forge-grid"
          onPointerDown={onPointerDown}
          onPointerMove={onPointerMove}
          onPointerUp={onPointerUp}
          onPointerCancel={onPointerUp}
          role="group"
          aria-label="Letter and vowel swipe board"
        >
          <svg className="forge-svg" aria-hidden="true">
            {trailPoints.length >= 2 && (
              <polyline points={trailPoints.join(" ")} className="forge-trail" />
            )}
          </svg>

          {board.tiles.map((tile) => {
            const pickCount = selected.filter((t) => t.id === tile.id).length;
            const lastIdx = selected.map((t) => t.id).lastIndexOf(tile.id);
            const isPicked = pickCount > 0;
            return (
              <button
                key={tile.id}
                ref={(el) => {
                  if (el) tileRefs.current.set(tile.id, el);
                  else tileRefs.current.delete(tile.id);
                }}
                type="button"
                lang={pack.config.id}
                className={`forge-tile ${tile.kind} ${isPicked ? "active" : ""}`}
                onClick={() => onTileClick(tile)}
                aria-pressed={isPicked}
                aria-label={`${tile.kind === "vowel" ? "Vowel" : "Letter"} ${tile.text}${tile.roman ? ` (${tile.roman})` : ""}`}
                data-say={sayIt(tile.text)}
              >
                <span className="forge-tile-kind">
                  {tile.kind === "vowel" ? (tile.matra ? `vowel · ${tile.matra}` : "vowel") : "letter"}
                </span>
                <span className="forge-tile-glyph">{tile.text}</span>
                {tile.roman && <span className="forge-tile-roman">{tile.roman}</span>}
                {isPicked && <i className="forge-tile-order">{lastIdx + 1}</i>}
              </button>
            );
          })}
        </div>

        <div className="row" style={{ gap: 8 }}>
          <button
            type="button"
            className="btn"
            disabled={!selected.length}
            onClick={() => setSelected((cur) => cur.slice(0, -1))}
          >
            <Icon name="arrowLeft" /> Undo
          </button>
          <button
            type="button"
            className="btn"
            disabled={!selected.length}
            onClick={() => { setSelected([]); setFeedback(null); }}
          >
            <Icon name="eraser" /> Clear
          </button>
          <button
            type="button"
            className="btn"
            disabled={allTargetsDone}
            onClick={giveHint}
          >
            <Icon name="sparkle" /> Hint
          </button>
          <button
            type="button"
            className="btn primary lg"
            style={{ flex: 1 }}
            disabled={selected.length < 2}
            onClick={() => evaluateCurrent(selected, false)}
          >
            Check word
          </button>
        </div>
      </section>

      {/* Target Words to Discover */}
      <section className="card stack" style={{ gap: 10 }}>
        <div className="row between">
          <div>
            <span className="eyebrow">Words on this board</span>
            <h2 style={{ fontSize: 18 }}>Discover {board.targets.length} target words</h2>
          </div>
          <span className="muted" style={{ fontSize: 12.5, fontWeight: 700 }}>
            {board.buildableIds.size} total possible
          </span>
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
                        Swipe {atoms.length} tiles to spell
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
            <span className="eyebrow">Bonus words discovered ({bonusWords.length})</span>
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
