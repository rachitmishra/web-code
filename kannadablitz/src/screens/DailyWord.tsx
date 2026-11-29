import { useState } from "react";
import { TOPIC_LABEL } from "../engine/curriculum";
import { dayKey } from "../engine/date";
import { exampleFor } from "../engine/exercises";
import { useEngine } from "../engine/store";
import { Icon } from "../ui/Icon";
import { Art, DebugLabel, Native, SpeakButton, useMeaningMode } from "../ui/kit";

/** The daily word: native script first, meaning revealed on tap (or always shown per settings). */
export function DailyWordCard({ large = false }: { large?: boolean }) {
  const { dailyWord: v, state, progress, revealDaily, saveWord, ix, answer } = useEngine();
  const meaningMode = useMeaningMode();
  const today = dayKey();
  const already = progress.dailyWord.day === today && progress.dailyWord.revealed;
  const [open, setOpen] = useState(already);
  const saved = progress.saved.includes(v.id);
  const ex = exampleFor(ix, v);
  const showMeaning = meaningMode === "always" || open;
  const topicLabel = TOPIC_LABEL[v.topic] ?? v.topic;

  const reveal = () => {
    if (showMeaning) return;
    setOpen(true);
    if (!already) {
      revealDaily();
      // seeing the daily word counts as an introduction (no lives involved)
      answer({ correct: true, skill: "vocab", vocabIds: [v.id], teaching: true, xp: 5 });
    }
  };

  return (
    <section className={`daily ${large ? "daily-lg" : ""}`} aria-label="Word of the day">
      <DebugLabel name="DailyWordCard" />
      <div className="daily-inner">
        <div className="daily-head">
          <div className="row" style={{ gap: 8, flexWrap: "wrap" }}>
            <span className="eyebrow">Word of the day</span>
            <span className="tag">{topicLabel}</span>
          </div>
          <div className="row" style={{ gap: 6 }}>
            <span className={`tag ${already ? "leaf" : "saffron"}`}>
              {already ? "✓ +5 XP" : "+5 XP"}
            </span>
            <button
              type="button"
              className={`daily-save ${saved ? "saved" : ""}`}
              onClick={() => saveWord(v.id)}
              aria-pressed={saved}
              aria-label={saved ? "Remove from saved words" : "Save word"}
              title={saved ? "Saved" : "Save word"}
            >
              <Icon name="bookmark" filled={saved} />
              <span>{saved ? "Saved" : "Save"}</span>
            </button>
          </div>
        </div>

        <div className="daily-body">
          <button
            type="button"
            className="daily-art-btn"
            onClick={reveal}
            aria-label="Reveal meaning"
          >
            <Art vocab={v} size={large ? 156 : 116} />
          </button>

          <div className="daily-main">
            <div className="daily-word-row">
              <button
                type="button"
                className="daily-word-btn"
                onClick={reveal}
                aria-expanded={showMeaning}
              >
                <Native
                  as="div"
                  size={v.script.length > 9 ? (large ? 40 : 32) : large ? 54 : 42}
                  style={{ lineHeight: 1.15 }}
                >
                  {v.script}
                </Native>
                {!state.settings.showPhonetics && state.settings.showRoman && v.roman && (
                  <span className="daily-roman">{v.roman}</span>
                )}
              </button>
              <SpeakButton text={v.script} roman={v.roman} />
            </div>

            {showMeaning ? (
              <div className="daily-reveal">
                <div className="daily-meaning-row">
                  <h2 className="daily-meaning">{v.meaning}</h2>
                  {v.pos && <span className="daily-pos">{v.pos}</span>}
                </div>
                {ex && (
                  <div className="daily-example">
                    <Native as="div" size={18}>{ex.script}</Native>
                    <span className="muted" style={{ fontSize: 13 }}>{ex.meaning}</span>
                  </div>
                )}
              </div>
            ) : (
              <button type="button" className="reveal-hint daily-reveal-btn" onClick={reveal}>
                <Icon name="hand" /> Tap to reveal meaning
              </button>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}
