import { lazy, Suspense, useEffect, useRef, useState } from "react";
import type { MascotMood, MascotScenario, MascotScenarioOption } from "../content/schema";
import { trackEvent } from "../engine/analytics";
import { speak } from "../engine/speech";
import { useEngine } from "../engine/store";
import { Icon } from "../ui/Icon";
import { DebugLabel, Native, SpeakButton, useMeaningMode } from "../ui/kit";
import { MascotAvatar } from "../ui/Mascot";

const Mascot3D = lazy(() => import("../ui/Mascot3D").then((m) => ({ default: m.Mascot3D })));

interface ChatMsg {
  id: string;
  sender: "mascot" | "learner";
  script: string;
  roman: string;
  meaning: string;
}

/**
 * Dedicated Talk tab featuring Chinnu as a playable 3D character
 * with two real-world Kannada conversation scenarios:
 * 1) Auto Driver (directions & fare)
 * 2) Courier Delivery Person (gate, address & OTP)
 */
export function MascotHub() {
  const { pack, state, answer } = useEngine();
  const meaningMode = useMeaningMode();
  const mascot = pack.mascot;
  const scenarios = mascot?.scenarios ?? [];
  const showPhon = state.settings.showPhonetics;

  const [activeId, setActiveId] = useState<string | null>(null);
  const [stepIdx, setStepIdx] = useState(0);
  const [messages, setMessages] = useState<ChatMsg[]>([]);
  const [completed, setCompleted] = useState(false);
  const [speaking, setSpeaking] = useState(false);
  const [jumpSignal, setJumpSignal] = useState(0);
  const [openMeanings, setOpenMeanings] = useState<Set<string>>(new Set());
  const [idleLineIdx, setIdleLineIdx] = useState(0);
  const speakTimer = useRef<number | null>(null);

  const activeScenario: MascotScenario | undefined = scenarios.find((s) => s.id === activeId);
  const currentStep = activeScenario && !completed ? activeScenario.steps[stepIdx] : undefined;

  const idleLines = mascot?.lines.filter((l) => l.context !== "wrong") ?? [];
  const idleLine = idleLines.length ? idleLines[idleLineIdx % idleLines.length] : undefined;

  const currentMood: MascotMood = completed
    ? "proud"
    : currentStep?.mood ?? idleLine?.mood ?? "happy";

  const triggerSpeak = (script: string, roman: string) => {
    if (speakTimer.current) window.clearTimeout(speakTimer.current);
    setSpeaking(true);
    if (state.settings.sound) {
      const fb = (pack.phonetics ? pack.phonetics(roman) : roman).replace(/-/g, " ");
      void speak(script, pack.config.speechLang, { fallbackText: fb });
    }
    speakTimer.current = window.setTimeout(() => setSpeaking(false), 1800);
  };

  useEffect(() => () => {
    if (speakTimer.current) window.clearTimeout(speakTimer.current);
  }, []);

  const startScenario = (sc: MascotScenario) => {
    const first = sc.steps[0];
    setActiveId(sc.id);
    setStepIdx(0);
    setCompleted(false);
    setOpenMeanings(new Set());
    setJumpSignal((n) => n + 1);
    setMessages([
      {
        id: `${sc.id}.0.m`,
        sender: "mascot",
        script: first.script,
        roman: first.roman,
        meaning: first.meaning,
      },
    ]);
    triggerSpeak(first.script, first.roman);
  };

  const pickOption = (opt: MascotScenarioOption) => {
    if (!activeScenario || completed) return;
    const nextIdx = stepIdx + 1;
    const learnerMsg: ChatMsg = {
      id: `${activeScenario.id}.${stepIdx}.u`,
      sender: "learner",
      script: opt.script,
      roman: opt.roman,
      meaning: opt.meaning,
    };

    setJumpSignal((n) => n + 1);

    if (nextIdx < activeScenario.steps.length) {
      const nextStep = activeScenario.steps[nextIdx];
      const mascotMsg: ChatMsg = {
        id: `${activeScenario.id}.${nextIdx}.m`,
        sender: "mascot",
        script: nextStep.script,
        roman: nextStep.roman,
        meaning: nextStep.meaning,
      };
      setMessages((prev) => [...prev, learnerMsg, mascotMsg]);
      setStepIdx(nextIdx);
      triggerSpeak(nextStep.script, nextStep.roman);
    } else {
      const end = activeScenario.closing;
      const closingMsg: ChatMsg = {
        id: `${activeScenario.id}.end.m`,
        sender: "mascot",
        script: end.script,
        roman: end.roman,
        meaning: end.meaning,
      };
      setMessages((prev) => [...prev, learnerMsg, closingMsg]);
      setCompleted(true);
      triggerSpeak(end.script, end.roman);
      answer({ correct: true, skill: "comprehension", practice: true, xp: 20 });
      trackEvent("scenario_complete", { scenario_id: activeScenario.id });
    }
  };

  const toggleMeaning = (id: string) => {
    setOpenMeanings((prev) => {
      const next = new Set(prev);
      if (next.has(id)) next.delete(id);
      else next.add(id);
      return next;
    });
  };

  const phonOf = (roman: string) => (pack.phonetics ? pack.phonetics(roman) : roman);

  if (!mascot) return null;

  return (
    <div className="mascot-hub stack lg">
      <DebugLabel name="MascotHub" />

      {/* Playable 3D Character Stage */}
      <section className="card mascot-stage-card stack" style={{ gap: 10 }}>
        <div className="row between" style={{ alignItems: "center" }}>
          <div className="row" style={{ gap: 8, alignItems: "center" }}>
            <span className="mascot-name-badge">{mascot.name}</span>
            <span className="muted" style={{ fontSize: 12.5, fontWeight: 700 }}>
              {activeScenario ? activeScenario.roleLabel : mascot.role}
            </span>
          </div>
          {activeScenario && (
            <button
              type="button"
              className="btn sm ghost"
              onClick={() => { setActiveId(null); setCompleted(false); setMessages([]); }}
            >
              <Icon name="arrowLeft" /> Scenarios
            </button>
          )}
        </div>

        <div className="mascot-3d-wrap">
          <Suspense fallback={<div className="mascot-3d-fallback"><MascotAvatar mood={currentMood} size={120} /></div>}>
            <Mascot3D
              mood={currentMood}
              speaking={speaking}
              prop={activeScenario ? activeScenario.prop : "none"}
              jumpSignal={jumpSignal}
              onPoke={() => {
                if (!activeScenario && idleLines.length) {
                  const next = (idleLineIdx + 1) % idleLines.length;
                  setIdleLineIdx(next);
                  triggerSpeak(idleLines[next].script, idleLines[next].roman);
                }
              }}
            />
          </Suspense>
          <span className="mascot-3d-hint">Drag to spin · Tap {mascot.name}</span>
        </div>

        {/* Idle greeting bubble when no scenario is active */}
        {!activeScenario && idleLine && (
          <div className="row between" style={{ gap: 10, alignItems: "flex-start" }}>
            <button
              type="button"
              className={`mascot-phrase-btn ${meaningMode === "tap" ? "tappable" : ""}`}
              onClick={() => { if (meaningMode === "tap") toggleMeaning("idle"); }}
            >
              {showPhon && <span className="mascot-phon">{phonOf(idleLine.roman)}</span>}
              <Native as="span" size={18} say={false} style={{ color: "var(--ink)", lineHeight: 1.4 }}>
                {idleLine.script}
              </Native>
              {(meaningMode === "always" || (meaningMode === "tap" && openMeanings.has("idle"))) && (
                <span className="muted" style={{ fontSize: 13, fontWeight: 600, marginTop: 2 }}>{idleLine.meaning}</span>
              )}
            </button>
            <div className="row" style={{ gap: 6, flexShrink: 0 }}>
              <SpeakButton text={idleLine.script} roman={idleLine.roman} small />
              <button
                type="button"
                className="icon-btn"
                style={{ width: 36, height: 36 }}
                aria-label="Say something else"
                title="Say something else"
                onClick={() => {
                  const next = (idleLineIdx + 1) % idleLines.length;
                  setIdleLineIdx(next);
                  setJumpSignal((n) => n + 1);
                  triggerSpeak(idleLines[next].script, idleLines[next].roman);
                }}
              >
                <Icon name="refresh" />
              </button>
            </div>
          </div>
        )}
      </section>

      {/* Scenario Selector (strictly 2 scenarios) */}
      {!activeScenario && (
        <section className="stack" style={{ gap: 10 }}>
          <div className="stack" style={{ gap: 2 }}>
            <span className="eyebrow">Roleplay conversations</span>
            <h2>Practise real-life {pack.config.name}</h2>
          </div>
          <div className="grid two">
            {scenarios.slice(0, 2).map((sc) => (
              <button
                key={sc.id}
                type="button"
                className="card clickable scenario-card stack"
                style={{ textAlign: "left", gap: 8 }}
                onClick={() => startScenario(sc)}
              >
                <div className="row between" style={{ width: "100%" }}>
                  <div className={`practice-icon ${sc.prop === "auto" ? "saffron" : "sky"}`}>
                    <Icon name={sc.prop === "auto" ? "map" : "postcard"} />
                  </div>
                  <span className="tag leaf">{sc.steps.length} turns</span>
                </div>
                <div className="stack" style={{ gap: 2 }}>
                  {showPhon && <span className="mascot-phon" style={{ fontSize: 12 }}>{phonOf(sc.titleRoman)}</span>}
                  <Native as="span" size={19} say={false} style={{ color: "var(--ink)" }}>{sc.titleScript}</Native>
                  <strong style={{ fontSize: 15 }}>{sc.title}</strong>
                </div>
                <p className="muted" style={{ fontSize: 13, margin: 0 }}>{sc.subtitle}</p>
                <span className="story-read-cta" style={{ marginTop: "auto" }}>Start conversation <Icon name="arrowRight" /></span>
              </button>
            ))}
          </div>
        </section>
      )}

      {/* Active Scenario Conversation */}
      {activeScenario && (
        <section className="stack" style={{ gap: 12 }} aria-label="Conversation">
          <div className="chat-thread stack" style={{ gap: 10 }}>
            {messages.map((m) => {
              const showM = meaningMode === "always" || (meaningMode === "tap" && openMeanings.has(m.id));
              return (
                <div key={m.id} className={`chat-bubble ${m.sender}`}>
                  <div className="row between" style={{ alignItems: "flex-start", gap: 8 }}>
                    <button
                      type="button"
                      className={`mascot-phrase-btn ${meaningMode === "tap" ? "tappable" : ""}`}
                      onClick={() => { if (meaningMode === "tap") toggleMeaning(m.id); }}
                    >
                      {showPhon && <span className="mascot-phon" style={{ fontSize: 12 }}>{phonOf(m.roman)}</span>}
                      <Native as="span" size={17} say={false} style={{ lineHeight: 1.45, color: "inherit" }}>
                        {m.script}
                      </Native>
                    </button>
                    <SpeakButton text={m.script} roman={m.roman} small />
                  </div>
                  {showM && <p className="chat-meaning">{m.meaning}</p>}
                </div>
              );
            })}
          </div>

          {currentStep && (
            <div className="card stack" style={{ gap: 10 }}>
              <div className="row between">
                <span className="eyebrow">Choose your reply · Turn {stepIdx + 1} of {activeScenario.steps.length}</span>
              </div>
              <div className="stack" style={{ gap: 8 }}>
                {currentStep.options.map((opt) => (
                  <div key={opt.script} className="chat-option row between" style={{ gap: 8 }}>
                    <button
                      type="button"
                      className="chat-option-main"
                      onClick={() => pickOption(opt)}
                    >
                      {showPhon && <span className="mascot-phon" style={{ fontSize: 12 }}>{phonOf(opt.roman)}</span>}
                      <Native as="span" size={17} say={false} style={{ color: "var(--ink)", lineHeight: 1.4 }}>
                        {opt.script}
                      </Native>
                      <span className="muted" style={{ fontSize: 12.5, fontWeight: 600 }}>{opt.meaning}</span>
                    </button>
                    <SpeakButton text={opt.script} roman={opt.roman} small />
                  </div>
                ))}
              </div>
            </div>
          )}

          {completed && (
            <div className="card warm stack" style={{ alignItems: "center", textAlign: "center", gap: 10 }}>
              <span className="tag leaf">+20 XP · Scenario complete!</span>
              <h3>Great conversation!</h3>
              <p className="muted" style={{ fontSize: 13.5, margin: 0 }}>
                You handled {activeScenario.title.toLowerCase()} naturally in {pack.config.name}.
              </p>
              <div className="row wrap" style={{ gap: 8, justifyContent: "center" }}>
                <button type="button" className="btn primary" onClick={() => startScenario(activeScenario)}>
                  <Icon name="refresh" /> Replay
                </button>
                <button type="button" className="btn" onClick={() => { setActiveId(null); setCompleted(false); setMessages([]); }}>
                  Other scenario
                </button>
              </div>
            </div>
          )}
        </section>
      )}
    </div>
  );
}
