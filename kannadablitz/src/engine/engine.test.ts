import { describe, expect, it } from "vitest";
import { KANNADA_PACK } from "../content/packs/kn";
import { TAMIL_PACK } from "../content/packs/ta";
import { HINDI_PACK } from "../content/packs/hi";
import { BUILTIN_PACKS, DOWNLOADABLE_PACKS, exportPack, getPack, importPack, listPacks, removePack } from "../content/registry";
import { sanitizeImportedPack, validatePack } from "../content/validate";
import { buildCurriculum, EXERCISES_PER_SUBLEVEL, REQUIRED_SUBLEVELS } from "./curriculum";
import { checkSentence, comboTracePlans, indexPack, materialize, materializeAll, sentencePracticePlans, splitAksharas, wordSwipePlans } from "./exercises";
import { seeded } from "./rng";
import {
  applyAnswer, applySessionComplete, initialState, liveStreak, nextSublevel, packOf, regenLives, sublevelState, LIFE_REGEN_MS,
} from "./progress";
import { review, mastery } from "./srs";
import { dayKey } from "./date";
import { isSafeImageSrc } from "./illustration";
import { generateSyncTag, normalizeSyncTag } from "./sync";
import { buildForgeBoard, classifyToken, composeSwipe, decomposeWord, detectIntendedWords, indexVocabForForge } from "./wordForge";
import { scoreMaskOverlap } from "./glyphMatch";

const cur = buildCurriculum(KANNADA_PACK);
const ix = indexPack(KANNADA_PACK);

describe("Kannada content pack", () => {
  it("is valid", () => {
    const r = validatePack(KANNADA_PACK);
    expect(r.errors).toEqual([]);
    expect(r.stats.vocab).toBeGreaterThan(700);
  });
  it("has no duplicate scripts in vocab", () => {
    const scripts = KANNADA_PACK.vocab.map((v) => v.script);
    expect(new Set(scripts).size).toBe(scripts.length);
  });
  it("only contains Kannada script in vocab entries", () => {
    for (const v of KANNADA_PACK.vocab) expect(v.script).toMatch(/^(?:[ಀ-೿\s/]|‌|‍)+$/);
  });
});

describe("Tamil content pack", () => {
  it("is valid with no warnings", () => {
    const r = validatePack(TAMIL_PACK);
    expect(r.errors).toEqual([]);
    expect(r.warnings).toEqual([]);
    expect(r.stats.vocab).toBeGreaterThanOrEqual(200);
    expect(r.stats.levels).toBe(12);
  });
  it("has no duplicate scripts in vocab", () => {
    const scripts = TAMIL_PACK.vocab.map((v) => v.script);
    expect(new Set(scripts).size).toBe(scripts.length);
  });
  it("only contains Tamil script in vocab entries", () => {
    for (const v of TAMIL_PACK.vocab) expect(v.script).toMatch(/^(?:[\u0B80-\u0BFF\s/]|‌|‍)+$/);
  });
  it("builds and materialises the entire 12-level curriculum", () => {
    const ta = buildCurriculum(TAMIL_PACK);
    expect(ta.levels).toHaveLength(12);
    const taIx = indexPack(TAMIL_PACK);
    const rng = seeded(7);
    const failures: string[] = [];
    for (const l of ta.levels)
      for (const s of l.sublevels)
        s.plan.forEach((p, i) => {
          if (!materialize(taIx, p, `${s.id}.${i}`, rng)) failures.push(`${s.id}#${i}:${p.type}`);
        });
    expect(failures).toEqual([]);
    expect(TAMIL_PACK.mascot?.scenarios).toHaveLength(2);
  });
  it("keeps Kannada as the sole built-in default and Tamil as downloadable", () => {
    expect(Object.keys(BUILTIN_PACKS)).toEqual(["kn"]);
    expect(DOWNLOADABLE_PACKS.map((p) => p.id)).toContain("ta");
    const taMeta = DOWNLOADABLE_PACKS.find((p) => p.id === "ta")!;
    expect(taMeta.storagePath).toBe("packs/ta.json");
    const res = importPack(exportPack(TAMIL_PACK));
    expect(res.ok).toBe(true);
    expect(res.id).toBe("ta");
    expect("ta" in listPacks()).toBe(true);
    const loaded = getPack("ta");
    expect(typeof loaded.phonetics).toBe("function");
    expect(typeof loaded.romanize).toBe("function");
    expect(loaded.romanize?.("வணக்கம்")).toBeTruthy();
    removePack("ta");
    expect("ta" in listPacks()).toBe(false);
  });
});

describe("curriculum", () => {
  it("has 20 levels, ≥10 sublevels each and exactly 10 exercises per sublevel", () => {
    expect(cur.levels).toHaveLength(20);
    for (const l of cur.levels) {
      expect(l.sublevels.filter((s) => s.required)).toHaveLength(REQUIRED_SUBLEVELS);
      for (const s of l.sublevels) expect(s.plan).toHaveLength(EXERCISES_PER_SUBLEVEL);
    }
    expect(cur.totals.requiredExercises).toBe(2000);
  });
  it("materialises every one of the exercises", () => {
    const rng = seeded(1);
    const failures: string[] = [];
    for (const l of cur.levels)
      for (const s of l.sublevels)
        s.plan.forEach((p, i) => { if (!materialize(ix, p, `${s.id}.${i}`, rng)) failures.push(`${s.id}#${i}:${p.type}`); });
    expect(failures).toEqual([]);
  });
  it("teaches mostly new words in each vocabulary level", () => {
    const seen = new Set<string>();
    let fresh = 0, total = 0;
    for (const l of cur.levels.filter((x) => x.mode !== "letters" && x.mode !== "writing" && x.mode !== "review")) {
      for (const id of l.vocabIds) { total++; if (!seen.has(id)) fresh++; seen.add(id); }
    }
    expect(fresh / total).toBeGreaterThan(0.75);
  });
  it("weaves prior-level revision into later levels", () => {
    const prior = new Set<string>(cur.levels.slice(0, 4).flatMap((l) => l.vocabIds));
    const l5Plans = cur.levels[4].sublevels.flatMap((s) => s.plan);
    const revisits = l5Plans.filter((p) => (p.vocabIds ?? []).some((id) => prior.has(id)));
    expect(revisits.length).toBeGreaterThanOrEqual(8);
  });
  it("builds for another language without code changes", () => {
    const hi = buildCurriculum(HINDI_PACK);
    expect(hi.levels).toHaveLength(3);
    const hix = indexPack(HINDI_PACK);
    const ex = hi.levels.flatMap((l) => l.sublevels.flatMap((s) => materializeAll(hix, s.plan, s.id, seeded(2))));
    expect(ex.length).toBeGreaterThan(250);
  });
});

describe("exercises", () => {
  it("multiple-choice has exactly one correct answer and unique labels", () => {
    const rng = seeded(3);
    for (const v of KANNADA_PACK.vocab.slice(0, 200)) {
      const e = materialize(ix, { type: "meaning_pick", vocabIds: [v.id] }, "k", rng)!;
      expect(e.choices!.filter((c) => c.correct)).toHaveLength(1);
      expect(new Set(e.choices!.map((c) => c.label.toLowerCase())).size).toBe(e.choices!.length);
    }
  });
  it("sentence tiles are scrambled and checked by order", () => {
    const s = KANNADA_PACK.sentences[0];
    const e = materialize(ix, { type: "sentence_build", sentenceId: s.id }, "k", seeded(4))!;
    expect(e.tiles!.map((t) => t.text).join(" ")).not.toBe(s.tokens.join(" "));
    expect(checkSentence(s, s.tokens)).toBe(true);
    expect(checkSentence(s, [...s.tokens].reverse())).toBe(false);
  });
  it("sentence fill-in-the-blank picks a valid blank with unique choices", () => {
    const rng = seeded(5);
    for (const s of KANNADA_PACK.sentences.slice(0, 20)) {
      const e = materialize(ix, { type: "sentence_fill", sentenceId: s.id }, `f.${s.id}`, rng)!;
      expect(e.blankIndex).toBeGreaterThanOrEqual(0);
      expect(e.blankIndex).toBeLessThan(s.tokens.length);
      expect(e.choices!.length).toBeGreaterThanOrEqual(3);
      const right = e.choices!.filter((c) => c.correct);
      expect(right).toHaveLength(1);
      expect(right[0].label).toBe(s.tokens[e.blankIndex!]);
      expect(new Set(e.choices!.map((c) => c.label)).size).toBe(e.choices!.length);
    }
    const plans = sentencePracticePlans(KANNADA_PACK.sentences.map((s) => s.id), "fill", 6);
    expect(plans).toHaveLength(6);
    expect(plans.every((p) => p.type === "sentence_fill")).toBe(true);
  });
  it("word swipe builds akshara wheel with distractors and combo trace covers consonant+vowel", () => {
    const rng = seeded(7);
    const swipePlans = wordSwipePlans(KANNADA_PACK.vocab.map((v) => v.id), ix, 6);
    expect(swipePlans).toHaveLength(6);
    for (const p of swipePlans) {
      const e = materialize(ix, p, `sw.${p.vocabIds![0]}`, rng)!;
      expect(e.type).toBe("word_swipe");
      expect(e.swipeTarget!.length).toBeGreaterThanOrEqual(2);
      expect(e.swipeNodes!.length).toBeGreaterThan(e.swipeTarget!.length);
      expect(splitAksharas(e.vocab!.script)).toEqual(e.swipeTarget);
    }
    const combos = KANNADA_PACK.letters.filter((l) => l.kind === "combo");
    expect(combos.length).toBeGreaterThanOrEqual(20);
    const tracePlans = comboTracePlans(combos.map((l) => l.id), 6);
    expect(tracePlans).toHaveLength(6);
    expect(tracePlans.every((p) => p.type === "letter_trace")).toBe(true);
  });
});

describe("progress", () => {
  const now = new Date(2026, 10, 24, 10).getTime();
  it("awards a stamp per sublevel and a postcard on level completion", () => {
    let s = initialState("kn");
    const l1 = cur.levels[0];
    const events: string[] = [];
    for (const sub of l1.sublevels.filter((x) => x.required)) {
      const r = applySessionComplete(s, cur, { kind: "sublevel", sublevelId: sub.id, total: 10, mistakes: 0, xpEarned: 0, durationMs: 60000 }, now);
      s = r.state;
      events.push(...r.events.map((e) => e.type));
    }
    expect(events.filter((e) => e === "stamp")).toHaveLength(10);
    expect(events).toContain("postcard");
    expect(events).toContain("level_unlocked");
    expect(packOf(s).postcards[l1.postcardId]).toBe(now);
    expect(nextSublevel(cur, packOf(s))?.levelNumber).toBe(2);
  });
  it("locks sublevels until the previous one is done", () => {
    const p = packOf(initialState("kn"));
    const l1 = cur.levels[0];
    expect(sublevelState(cur, p, l1, l1.sublevels[0])).toBe("current");
    expect(sublevelState(cur, p, l1, l1.sublevels[1])).toBe("locked");
    expect(sublevelState(cur, p, cur.levels[1], cur.levels[1].sublevels[0])).toBe("locked");
  });
  it("wrong answers cost a life, practice and teaching do not, and lives regenerate", () => {
    let s = initialState("kn");
    s = applyAnswer(s, { correct: false, skill: "vocab" }, now).state;
    expect(s.lives.count).toBe(4);
    s = applyAnswer(s, { correct: false, skill: "vocab", practice: true }, now).state;
    s = applyAnswer(s, { correct: false, skill: "vocab", teaching: true }, now).state;
    expect(s.lives.count).toBe(4);
    s = regenLives(s, now + LIFE_REGEN_MS + 1);
    expect(s.lives.count).toBe(5);
    expect(s.lives.regenFrom).toBeNull();
  });
  it("streak counts calendar days and lapses after a gap", () => {
    let s = initialState("kn");
    s = applyAnswer(s, { correct: true, skill: "vocab" }, now).state;
    s = applyAnswer(s, { correct: true, skill: "vocab" }, now + 86400000).state;
    expect(s.streak.count).toBe(2);
    expect(liveStreak(s, now + 86400000 * 5)).toBe(0);
    expect(s.days[dayKey(now)].xp).toBe(10);
  });
});

describe("srs + safety", () => {
  it("promotes on correct and demotes on wrong", () => {
    let c = review(undefined, true, 0);
    c = review(c, true, 0); c = review(c, true, 0); c = review(c, true, 0);
    expect(mastery(c)).toBe("mastered");
    c = review(c, false, 0);
    expect(c.box).toBe(2);
  });
  it("strips raw SVG from imported packs and only allows raster data URLs", () => {
    const bad = { ...HINDI_PACK, art: { x: "<svg onload=alert(1)>" }, vocab: HINDI_PACK.vocab.map((v) => ({ ...v, art: "x" })) };
    const clean = sanitizeImportedPack(bad);
    expect(clean.art).toEqual({});
    expect(clean.vocab.every((v) => !v.art)).toBe(true);
    expect(isSafeImageSrc("data:image/svg+xml;base64,PHN2Zz4=")).toBe(false);
    expect(isSafeImageSrc("data:image/png;base64,iVBORw0KGgo=")).toBe(true);
  });

  it("generates and normalises name#1234 Firebase sync keys", () => {
    const tag = generateSyncTag("Asha Rao!");
    expect(tag).toMatch(/^asha-rao#\d{4}$/);
    expect(generateSyncTag("   ")).toMatch(/^traveller#\d{4}$/);
    expect(normalizeSyncTag("Asha #4829")).toEqual({ tag: "asha#4829", docId: "asha-4829" });
    expect(normalizeSyncTag("asha-4829")).toEqual({ tag: "asha#4829", docId: "asha-4829" });
    expect(normalizeSyncTag("badkey")).toBeNull();
    expect(normalizeSyncTag("asha#12")).toBeNull();
  });
});

describe("word forge (letter & vowel swipe detector)", () => {
  it("classifies consonants and vowels across Kannada, Tamil, and Hindi", () => {
    expect(classifyToken("ನ")).toBe("consonant");
    expect(classifyToken("ಈ")).toBe("vowel");
    expect(classifyToken("ம")).toBe("consonant");
    expect(classifyToken("ஆ")).toBe("vowel");
    expect(classifyToken("प")).toBe("consonant");
    expect(classifyToken("आ")).toBe("vowel");
  });

  it("decomposes and re-composes consonant + vowel syllables into exact words", () => {
    const atoms = decomposeWord("ನೀರು");
    expect(atoms.map((a) => [a.text, a.kind])).toEqual([
      ["ನ", "consonant"],
      ["ಈ", "vowel"],
      ["ರ", "consonant"],
      ["ಉ", "vowel"],
    ]);

    const composed = composeSwipe(atoms);
    expect(composed.text).toBe("ನೀರು");
    expect(composed.consonantCount).toBe(2);
    expect(composed.vowelCount).toBe(2);
    expect(composed.segments).toHaveLength(2);
    expect(composed.segments[0].fused).toBe(true);
    expect(composed.segments[0].result).toBe("ನೀ");
    expect(composed.segments[1].result).toBe("ರು");
  });

  it("detects exact words, prefixes, conjuncts, and vowel-length near-misses", () => {
    const indexed = indexVocabForForge(KANNADA_PACK.vocab);

    // Exact match: ನೀರು (water)
    const exact = detectIntendedWords(composeSwipe(decomposeWord("ನೀರು")), indexed);
    expect(exact.exact?.script).toBe("ನೀರು");

    // Prefix match: swiping ನೀ predicts ನೀರು / ನೀನು etc.
    const partial = detectIntendedWords(
      composeSwipe([{ text: "ನ", kind: "consonant" }, { text: "ಈ", kind: "vowel" }]),
      indexed,
    );
    expect(partial.suggestions.some((s) => s.kind === "prefix" && s.vocab.script.startsWith("ನೀ"))).toBe(true);

    // Vowel-length near-miss: ನಿರು (short ಇ) suggests ನೀರು (long ಈ) with a vowel hint
    const nearVowel = detectIntendedWords(
      composeSwipe([
        { text: "ನ", kind: "consonant" },
        { text: "ಇ", kind: "vowel" },
        { text: "ರ", kind: "consonant" },
        { text: "ಉ", kind: "vowel" },
      ]),
      indexed,
    );
    expect(nearVowel.suggestions.some((s) => s.vocab.script === "ನೀರು" && s.kind === "vowel_hint")).toBe(true);

    // Conjunct detection: ಅ + ಮ + ಮ detects ಅಮ್ಮ
    const conj = detectIntendedWords(
      composeSwipe([
        { text: "ಅ", kind: "vowel" },
        { text: "ಮ", kind: "consonant" },
        { text: "ಮ", kind: "consonant" },
      ]),
      indexed,
    );
    expect(conj.conjunct?.script).toBe("ಅಮ್ಮ");
  });

  it("generates playable 12-tile letter & vowel boards with buildable targets", () => {
    for (const pack of [KANNADA_PACK, TAMIL_PACK, HINDI_PACK]) {
      const board = buildForgeBoard(pack, pack.vocab, seeded(42), 12);
      expect(board.tiles.length).toBeGreaterThanOrEqual(8);
      expect(board.tiles.some((t) => t.kind === "consonant")).toBe(true);
      expect(board.tiles.some((t) => t.kind === "vowel")).toBe(true);
      expect(board.targets.length).toBeGreaterThanOrEqual(2);
    }
  });

  it("scores binary glyph masks accurately for trace recognition", () => {
    const a = new Uint8Array(64 * 64);
    const b = new Uint8Array(64 * 64);
    const far = new Uint8Array(64 * 64);
    for (let x = 20; x < 40; x++) {
      a[30 * 64 + x] = 1;
      b[31 * 64 + x] = 1; // shifted 1px — high overlap
      far[5 * 64 + x] = 1; // far away — zero overlap
    }
    expect(scoreMaskOverlap(a, b, 2)).toBeGreaterThan(0.9);
    expect(scoreMaskOverlap(a, far, 2)).toBe(0);
  });
});
