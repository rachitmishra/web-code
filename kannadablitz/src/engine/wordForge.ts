import type { LanguagePack, VocabEntry } from "../content/schema";
import { shuffle, type Rng } from "./rng";

export type TokenKind = "consonant" | "vowel" | "modifier";

export interface ForgeTile {
  id: string;
  text: string;
  kind: TokenKind;
  /** Dependent vowel sign (matra) when this vowel attaches to a consonant */
  matra?: string;
  /** Short romanisation hint for the tile */
  roman?: string;
}

export interface DecomposedAtom {
  text: string;
  kind: TokenKind;
  matra?: string;
  /** True if preceded by virama/halant (part of a conjunct cluster) */
  conjunct?: boolean;
}

export interface ComposedSegment {
  /** Resulting syllable or letter */
  result: string;
  /** Ordered tiles that formed this segment */
  parts: { text: string; kind: TokenKind }[];
  /** True when a consonant + vowel fused into a syllable (kagunita/uyirmei/barakhadi) */
  fused: boolean;
}

export interface ComposedSwipe {
  /** Live composed native script text */
  text: string;
  /** Breakdown of how consonants & vowels combined */
  segments: ComposedSegment[];
  /** Raw sequence of tiles swiped */
  atoms: { text: string; kind: TokenKind }[];
  consonantCount: number;
  vowelCount: number;
  modifierCount: number;
  /** Normalized consonant+vowel skeleton (short/long vowels collapsed, viramas removed) */
  skeleton: string;
  /** Exact sequence of base consonants + independent vowels (viramas removed) */
  atomKey: string;
}

export type WordMatchKind = "exact" | "conjunct" | "prefix" | "vowel_hint" | "near";

export interface DetectedWord {
  vocab: VocabEntry;
  kind: WordMatchKind;
  score: number;
  /** Helpful learner feedback, e.g. "Try long vowel ..." or "2 more to complete" */
  hint?: string;
  /** Remaining atoms needed when kind === "prefix" */
  remaining?: DecomposedAtom[];
}

export interface WordDetectionResult {
  exact: VocabEntry | null;
  /** Auto-detected conjunct match when base consonants & vowels match a conjunct word */
  conjunct: VocabEntry | null;
  suggestions: DetectedWord[];
}

export interface ForgeBoard {
  tiles: ForgeTile[];
  /** Curated target words guaranteed to be buildable from this board */
  targets: VocabEntry[];
  /** All pack vocab words buildable (exact or conjunct) from this board's tile set */
  buildableIds: Set<string>;
}

interface ScriptSpec {
  id: string;
  /** Independent vowel -> dependent matra ("" for inherent 'a') */
  vowelToMatra: Record<string, string>;
  /** Dependent matra -> independent vowel */
  matraToVowel: Record<string, string>;
  /** Short/long vowel equivalence for smart fuzzy detection */
  vowelEquiv: Record<string, string>;
  virama: string;
  modifiers: Record<string, string>; // display -> combining mark
  isConsonant: (cp: number) => boolean;
  isIndependentVowel: (cp: number) => boolean;
}

function makeScriptSpec(
  id: string,
  vowelPairs: [vowel: string, matra: string, equiv: string][],
  virama: string,
  modifiers: Record<string, string>,
  isConsonant: (cp: number) => boolean,
  isIndependentVowel: (cp: number) => boolean,
): ScriptSpec {
  const vowelToMatra: Record<string, string> = {};
  const matraToVowel: Record<string, string> = {};
  const vowelEquiv: Record<string, string> = {};
  for (const [v, m, eq] of vowelPairs) {
    vowelToMatra[v] = m;
    if (m) matraToVowel[m] = v;
    vowelEquiv[v] = eq;
  }
  return { id, vowelToMatra, matraToVowel, vowelEquiv, virama, modifiers, isConsonant, isIndependentVowel };
}

const cp = (...codes: number[]) => String.fromCodePoint(...codes);

const KN_SPEC = makeScriptSpec(
  "kn",
  [
    [cp(0x0c85), "", "a"],
    [cp(0x0c86), cp(0x0cbe), "a"],
    [cp(0x0c87), cp(0x0cbf), "i"],
    [cp(0x0c88), cp(0x0cc0), "i"],
    [cp(0x0c89), cp(0x0cc1), "u"],
    [cp(0x0c8a), cp(0x0cc2), "u"],
    [cp(0x0c8b), cp(0x0cc3), "r"],
    [cp(0x0c8e), cp(0x0cc6), "e"],
    [cp(0x0c8f), cp(0x0cc7), "e"],
    [cp(0x0c90), cp(0x0cc8), "ai"],
    [cp(0x0c92), cp(0x0cca), "o"],
    [cp(0x0c93), cp(0x0ccb), "o"],
    [cp(0x0c94), cp(0x0ccc), "au"],
  ],
  cp(0x0ccd),
  {
    [cp(0x0c82)]: cp(0x0c82),
    [cp(0x0c85, 0x0c82)]: cp(0x0c82),
    [cp(0x0c83)]: cp(0x0c83),
    [cp(0x0c85, 0x0c83)]: cp(0x0c83),
  },
  (code) => (code >= 0x0c95 && code <= 0x0cb9) || code === 0x0cde,
  (code) => code >= 0x0c85 && code <= 0x0c94,
);

const HI_SPEC = makeScriptSpec(
  "hi",
  [
    [cp(0x0905), "", "a"],
    [cp(0x0906), cp(0x093e), "a"],
    [cp(0x0907), cp(0x093f), "i"],
    [cp(0x0908), cp(0x0940), "i"],
    [cp(0x0909), cp(0x0941), "u"],
    [cp(0x090a), cp(0x0942), "u"],
    [cp(0x090b), cp(0x0943), "r"],
    [cp(0x090f), cp(0x0947), "e"],
    [cp(0x0910), cp(0x0948), "ai"],
    [cp(0x0913), cp(0x094b), "o"],
    [cp(0x0914), cp(0x094c), "au"],
  ],
  cp(0x094d),
  {
    [cp(0x0902)]: cp(0x0902),
    [cp(0x0901)]: cp(0x0901),
    [cp(0x0903)]: cp(0x0903),
  },
  (code) => code >= 0x0915 && code <= 0x0939,
  (code) => code >= 0x0905 && code <= 0x0914,
);

const TA_SPEC = makeScriptSpec(
  "ta",
  [
    [cp(0x0b85), "", "a"],
    [cp(0x0b86), cp(0x0bbe), "a"],
    [cp(0x0b87), cp(0x0bbf), "i"],
    [cp(0x0b88), cp(0x0bc0), "i"],
    [cp(0x0b89), cp(0x0bc1), "u"],
    [cp(0x0b8a), cp(0x0bc2), "u"],
    [cp(0x0b8e), cp(0x0bc6), "e"],
    [cp(0x0b8f), cp(0x0bc7), "e"],
    [cp(0x0b90), cp(0x0bc8), "ai"],
    [cp(0x0b92), cp(0x0bca), "o"],
    [cp(0x0b93), cp(0x0bcb), "o"],
    [cp(0x0b94), cp(0x0bcc), "au"],
  ],
  cp(0x0bcd),
  { [cp(0x0b83)]: cp(0x0b83) },
  (code) => code >= 0x0b95 && code <= 0x0bb9,
  (code) => code >= 0x0b85 && code <= 0x0b94,
);

const ALL_SPECS = [KN_SPEC, HI_SPEC, TA_SPEC];

function specForText(text: string): ScriptSpec | null {
  for (const ch of Array.from(text)) {
    const cp = ch.codePointAt(0) ?? 0;
    if (cp >= 0x0c80 && cp <= 0x0cff) return KN_SPEC;
    if (cp >= 0x0900 && cp <= 0x097f) return HI_SPEC;
    if (cp >= 0x0b80 && cp <= 0x0bff) return TA_SPEC;
  }
  return null;
}

function specForPack(pack: LanguagePack): ScriptSpec {
  if (pack.config.id === "ta") return TA_SPEC;
  if (pack.config.id === "hi") return HI_SPEC;
  if (pack.config.id === "kn") return KN_SPEC;
  const sample = pack.letters[0]?.script ?? pack.vocab[0]?.script ?? "";
  return specForText(sample) ?? KN_SPEC;
}

/** Detect whether a single letter/tile is a consonant, vowel, or modifier. */
export function classifyToken(text: string): TokenKind {
  const trimmed = text.trim();
  if (!trimmed) return "consonant";
  const spec = specForText(trimmed);
  if (spec) {
    if (trimmed in spec.modifiers || trimmed === spec.virama) return "modifier";
    if (trimmed in spec.vowelToMatra || trimmed in spec.matraToVowel) return "vowel";
    const cp = trimmed.codePointAt(0) ?? 0;
    if (spec.isIndependentVowel(cp)) return "vowel";
    if (spec.isConsonant(cp)) return "consonant";
  }
  // Latin fallback
  if (/^[aeiouāīūēō]/i.test(trimmed)) return "vowel";
  return "consonant";
}

/**
 * Decompose a native-script word into an ordered sequence of base consonants,
 * independent vowels (extracted from vowel signs/matras), and modifiers.
 */
export function decomposeWord(script: string): DecomposedAtom[] {
  const trimmed = script.trim();
  if (!trimmed) return [];
  const spec = specForText(trimmed);
  const chars = Array.from(trimmed);
  if (!spec) {
    return chars
      .filter((c) => !/\s/.test(c))
      .map((c) => ({ text: c, kind: classifyToken(c) }));
  }

  const atoms: DecomposedAtom[] = [];
  let nextConjunct = false;

  for (let i = 0; i < chars.length; i++) {
    const ch = chars[i];
    if (/\s/.test(ch) || ch === "\u200c" || ch === "\u200d") continue;
    if (ch === spec.virama) {
      nextConjunct = true;
      continue;
    }
    if (ch in spec.matraToVowel) {
      const vowel = spec.matraToVowel[ch];
      atoms.push({ text: vowel, kind: "vowel", matra: ch });
      nextConjunct = false;
      continue;
    }
    if (ch in spec.modifiers) {
      atoms.push({ text: spec.modifiers[ch], kind: "modifier" });
      nextConjunct = false;
      continue;
    }
    const cp = ch.codePointAt(0) ?? 0;
    if (spec.isIndependentVowel(cp)) {
      atoms.push({ text: ch, kind: "vowel", matra: spec.vowelToMatra[ch] });
      nextConjunct = false;
    } else if (spec.isConsonant(cp)) {
      atoms.push({ text: ch, kind: "consonant", conjunct: nextConjunct || undefined });
      nextConjunct = false;
    } else {
      atoms.push({ text: ch, kind: classifyToken(ch) });
      nextConjunct = false;
    }
  }
  return atoms;
}

function skeletonOfAtoms(atoms: { text: string; kind: TokenKind }[], spec: ScriptSpec | null): string {
  return atoms
    .filter((a) => a.kind !== "modifier")
    .map((a) => {
      if (a.kind === "vowel" && spec && a.text in spec.vowelEquiv) {
        return spec.vowelEquiv[a.text];
      }
      return a.text;
    })
    .join("");
}

function consonantSkeleton(atoms: { text: string; kind: TokenKind }[]): string {
  return atoms.filter((a) => a.kind === "consonant").map((a) => a.text).join("");
}

function atomKeyOf(atoms: { text: string; kind: TokenKind }[]): string {
  return atoms.map((a) => a.text).join("|");
}

/**
 * Compose an ordered sequence of swiped consonant/vowel/modifier tiles into
 * native script while tracking every detected letter & vowel fusion.
 */
export function composeSwipe(tiles: Pick<ForgeTile, "text" | "kind" | "matra">[]): ComposedSwipe {
  const segments: ComposedSegment[] = [];
  const atoms: { text: string; kind: TokenKind }[] = [];
  let consonantCount = 0;
  let vowelCount = 0;
  let modifierCount = 0;

  const firstText = tiles.map((t) => t.text).join("");
  const spec = specForText(firstText);

  for (const tile of tiles) {
    const kind = tile.kind ?? classifyToken(tile.text);
    atoms.push({ text: tile.text, kind });
    if (kind === "consonant") consonantCount++;
    else if (kind === "vowel") vowelCount++;
    else modifierCount++;

    const prev = segments[segments.length - 1];

    // If a vowel follows an un-voweled consonant, fuse them via matra!
    if (kind === "vowel" && prev && prev.parts.length === 1 && prev.parts[0].kind === "consonant") {
      const matra = tile.matra ?? (spec ? spec.vowelToMatra[tile.text] : undefined);
      if (matra !== undefined) {
        prev.result = prev.result + matra;
        prev.parts.push({ text: tile.text, kind: "vowel" });
        prev.fused = true;
        continue;
      }
    }

    // If a modifier (such as anusvara) follows any segment, attach it to that segment
    if (kind === "modifier" && prev) {
      const mark = spec?.modifiers[tile.text] ?? tile.text;
      prev.result = prev.result + mark;
      prev.parts.push({ text: tile.text, kind: "modifier" });
      prev.fused = true;
      continue;
    }

    segments.push({
      result: tile.text,
      parts: [{ text: tile.text, kind }],
      fused: false,
    });
  }

  const text = segments.map((s) => s.result).join("");
  const effectiveAtoms = decomposeWord(text);
  const skeleton = skeletonOfAtoms(effectiveAtoms.length ? effectiveAtoms : atoms, spec);
  const atomKey = atomKeyOf(effectiveAtoms.length ? effectiveAtoms : atoms);

  return {
    text,
    segments,
    atoms,
    consonantCount,
    vowelCount,
    modifierCount,
    skeleton,
    atomKey,
  };
}

export interface IndexedVocabEntry {
  vocab: VocabEntry;
  atoms: DecomposedAtom[];
  atomKey: string;
  skeleton: string;
  consonants: string;
  hasConjunct: boolean;
}

export function indexVocabForForge(vocab: VocabEntry[]): IndexedVocabEntry[] {
  const seen = new Set<string>();
  const out: IndexedVocabEntry[] = [];
  for (const v of vocab) {
    const script = v.script.trim();
    if (!script || script.includes(" ") || script.includes("/") || seen.has(script)) continue;
    seen.add(script);
    const atoms = decomposeWord(script);
    if (atoms.length < 2) continue;
    const spec = specForText(script);
    out.push({
      vocab: v,
      atoms,
      atomKey: atomKeyOf(atoms),
      skeleton: skeletonOfAtoms(atoms, spec),
      consonants: consonantSkeleton(atoms),
      hasConjunct: atoms.some((a) => a.conjunct),
    });
  }
  return out;
}

function editDistance(a: string[], b: string[]): number {
  const m = a.length;
  const n = b.length;
  if (Math.abs(m - n) > 2) return 3;
  const dp: number[] = Array.from({ length: n + 1 }, (_, j) => j);
  for (let i = 1; i <= m; i++) {
    let prev = dp[0];
    dp[0] = i;
    for (let j = 1; j <= n; j++) {
      const tmp = dp[j];
      const cost = a[i - 1] === b[j - 1] ? 0 : 1;
      dp[j] = Math.min(dp[j] + 1, dp[j - 1] + 1, prev + cost);
      prev = tmp;
    }
  }
  return dp[n];
}

function vowelDiffHint(inputAtoms: DecomposedAtom[], targetAtoms: DecomposedAtom[]): string | undefined {
  const inputVowels = inputAtoms.filter((a) => a.kind === "vowel").map((a) => a.text);
  const targetVowels = targetAtoms.filter((a) => a.kind === "vowel").map((a) => a.text);
  for (let i = 0; i < Math.max(inputVowels.length, targetVowels.length); i++) {
    if (inputVowels[i] !== targetVowels[i]) {
      if (targetVowels[i] && inputVowels[i]) {
        return `Try vowel ${targetVowels[i]} instead of ${inputVowels[i]}`;
      }
      if (targetVowels[i]) {
        return `Add vowel ${targetVowels[i]}`;
      }
    }
  }
  return "Check the vowel length";
}

/**
 * Real-time detector: identifies exact words, conjunct words, prefix completions,
 * vowel-length near-misses, and fuzzy intended words as the user swipes.
 */
export function detectIntendedWords(
  composed: ComposedSwipe,
  indexed: IndexedVocabEntry[],
  preferredIds?: Set<string>,
  limit = 4,
): WordDetectionResult {
  if (!composed.text) return { exact: null, conjunct: null, suggestions: [] };

  let exact: VocabEntry | null = null;
  let conjunct: VocabEntry | null = null;
  const suggestions: DetectedWord[] = [];
  const inputAtoms = decomposeWord(composed.text);
  const inputAtomTexts = inputAtoms.map((a) => a.text);
  const inputConsonants = consonantSkeleton(inputAtoms);

  for (const entry of indexed) {
    const boost = preferredIds?.has(entry.vocab.id) ? 18 : 0;

    // 1. Exact script match
    if (entry.vocab.script === composed.text) {
      exact = entry.vocab;
      suggestions.push({ vocab: entry.vocab, kind: "exact", score: 1000 + boost, hint: "Exact word match!" });
      continue;
    }

    // 2. Conjunct match: user swiped the exact base consonants & vowels of a conjunct word
    if (entry.hasConjunct && entry.atomKey === composed.atomKey) {
      if (!conjunct || boost > 0) conjunct = entry.vocab;
      suggestions.push({
        vocab: entry.vocab,
        kind: "conjunct",
        score: 920 + boost,
        hint: "Conjunct word detected",
      });
      continue;
    }

    // 3. Prefix match: user is partway through writing this word
    if (
      entry.atoms.length > inputAtoms.length &&
      inputAtoms.length >= 1 &&
      entry.atoms.slice(0, inputAtoms.length).every((a, idx) => a.text === inputAtoms[idx].text)
    ) {
      const remaining = entry.atoms.slice(inputAtoms.length);
      const closeness = Math.max(0, 60 - remaining.length * 12);
      suggestions.push({
        vocab: entry.vocab,
        kind: "prefix",
        score: 700 + closeness + boost,
        remaining,
        hint: `${remaining.length} more ${remaining.length === 1 ? "tile" : "tiles"}`,
      });
      continue;
    }

    // 4. Vowel-length / vowel-choice near-miss: same consonant+vowel skeleton!
    if (
      inputAtoms.length >= 2 &&
      entry.skeleton === composed.skeleton &&
      entry.consonants === inputConsonants
    ) {
      suggestions.push({
        vocab: entry.vocab,
        kind: "vowel_hint",
        score: 640 + boost,
        hint: vowelDiffHint(inputAtoms, entry.atoms),
      });
      continue;
    }

    // 5. Same consonants with missing/extra vowel (e.g. swiped base consonants without a vowel)
    if (
      inputAtoms.length >= 2 &&
      inputConsonants.length >= 2 &&
      entry.consonants === inputConsonants
    ) {
      suggestions.push({
        vocab: entry.vocab,
        kind: "vowel_hint",
        score: 560 + boost,
        hint: vowelDiffHint(inputAtoms, entry.atoms),
      });
      continue;
    }

    // 6. Fuzzy 1-edit distance on atom sequence for words of length >= 3
    if (inputAtoms.length >= 3 && Math.abs(entry.atoms.length - inputAtoms.length) <= 1) {
      const dist = editDistance(inputAtomTexts, entry.atoms.map((a) => a.text));
      if (dist === 1) {
        suggestions.push({
          vocab: entry.vocab,
          kind: "near",
          score: 480 + boost,
          hint: "Close spelling",
        });
      }
    }
  }

  suggestions.sort((a, b) => b.score - a.score || a.vocab.script.length - b.vocab.script.length);
  return {
    exact,
    conjunct,
    suggestions: suggestions.slice(0, limit),
  };
}

/** Check if every atom of an entry can be swiped using the available board tiles. */
function canBuildFromTiles(entry: IndexedVocabEntry, tileTexts: Set<string>): boolean {
  return entry.atoms.every((a) => tileTexts.has(a.text));
}

function romanForTile(text: string, pack: LanguagePack): string | undefined {
  const direct = pack.letters.find((l) => l.script === text);
  if (direct) return direct.roman;
  return pack.romanize?.(text);
}

/**
 * Build a rich 12-tile Letter & Vowel Swipe Board (7-8 consonants + 4-5 vowels)
 * guaranteed to support multiple real words from the active language pack.
 */
export function buildForgeBoard(
  pack: LanguagePack,
  pool: VocabEntry[],
  rng: Rng,
  tileLimit = 12,
): ForgeBoard {
  const spec = specForPack(pack);
  const indexedAll = indexVocabForForge(pack.vocab);
  const poolSet = new Set(pool.map((v) => v.id));

  // Candidate seed words: 2-6 atoms, no modifiers (or only simple ones), preferably from learner pool
  const candidates = indexedAll.filter((e) => {
    const uniqueConsonants = new Set(e.atoms.filter((a) => a.kind === "consonant").map((a) => a.text));
    const uniqueVowels = new Set(e.atoms.filter((a) => a.kind === "vowel").map((a) => a.text));
    return (
      e.atoms.length >= 2 &&
      e.atoms.length <= 6 &&
      e.atoms.every((a) => a.kind !== "modifier") &&
      uniqueConsonants.size <= 4 &&
      uniqueVowels.size <= 3
    );
  });

  const preferred = candidates.filter((e) => poolSet.has(e.vocab.id));
  const seedList = shuffle(preferred.length >= 12 ? preferred : candidates, rng);

  // Pick a seed word and greedily add compatible words that share letters/vowels
  // until we fill up to ~7-8 consonants and 4-5 vowels (12 tiles total).
  let bestTileTexts: Set<string> = new Set();
  let bestMatches: IndexedVocabEntry[] = [];

  const attempts = Math.min(14, seedList.length);
  for (let a = 0; a < attempts; a++) {
    const consonants = new Set<string>();
    const vowels = new Set<string>();
    const seed = seedList[a];
    for (const atom of seed.atoms) {
      if (atom.kind === "consonant") consonants.add(atom.text);
      else if (atom.kind === "vowel") vowels.add(atom.text);
    }

    // Greedily merge words that fit within our 7-consonant / 5-vowel budget
    const maxConsonants = Math.max(6, tileLimit - 5);
    const maxVowels = tileLimit - maxConsonants;

    for (const cand of shuffle(candidates, rng)) {
      const addC: string[] = [];
      const addV: string[] = [];
      let overlap = 0;
      for (const atom of cand.atoms) {
        if (atom.kind === "consonant") {
          if (consonants.has(atom.text)) overlap++;
          else if (!addC.includes(atom.text)) addC.push(atom.text);
        } else if (atom.kind === "vowel") {
          if (vowels.has(atom.text)) overlap++;
          else if (!addV.includes(atom.text)) addV.push(atom.text);
        }
      }
      if (
        overlap > 0 &&
        consonants.size + addC.length <= maxConsonants &&
        vowels.size + addV.length <= maxVowels
      ) {
        addC.forEach((c) => consonants.add(c));
        addV.forEach((v) => vowels.add(v));
      }
      if (consonants.size >= maxConsonants && vowels.size >= maxVowels) break;
    }

    // Top up remaining slots with common consonants/vowels from the pack
    const packConsonants = shuffle(
      pack.letters.filter((l) => l.kind === "consonant").map((l) => l.script),
      rng,
    );
    const packVowels = shuffle(
      pack.letters.filter((l) => l.kind === "vowel").map((l) => l.script),
      rng,
    );
    for (const c of packConsonants) {
      if (consonants.size >= maxConsonants) break;
      consonants.add(c);
    }
    for (const v of packVowels) {
      if (vowels.size >= maxVowels) break;
      vowels.add(v);
    }

    const tileTexts = new Set([...consonants, ...vowels]);
    const matches = indexedAll.filter((e) => canBuildFromTiles(e, tileTexts));
    if (matches.length > bestMatches.length) {
      bestMatches = matches;
      bestTileTexts = tileTexts;
      if (matches.length >= 12) break;
    }
  }

  // Separate consonants & vowels, sort cleanly so vowels sit in a recognizable band or interleaved nicely
  const consonantTiles: ForgeTile[] = [];
  const vowelTiles: ForgeTile[] = [];
  let idx = 0;
  for (const text of bestTileTexts) {
    const kind = classifyToken(text);
    const tile: ForgeTile = {
      id: `ft.${idx++}.${text}`,
      text,
      kind,
      matra: kind === "vowel" ? spec.vowelToMatra[text] : undefined,
      roman: romanForTile(text, pack),
    };
    if (kind === "vowel") vowelTiles.push(tile);
    else consonantTiles.push(tile);
  }

  // Arrange: 2 rows of consonants + 1 row of vowels (or interleaved on 4x3 grid)
  // Keeping consonants in top rows and vowels in the bottom row makes swiping consonant -> vowel intuitive!
  const orderedTiles = [...shuffle(consonantTiles, rng), ...shuffle(vowelTiles, rng)].slice(0, tileLimit);

  // Pick up to 6 curated target words (preferring non-conjunct first, varied lengths)
  const sortedMatches = [...bestMatches].sort((a, b) => {
    const aPref = poolSet.has(a.vocab.id) ? 1 : 0;
    const bPref = poolSet.has(b.vocab.id) ? 1 : 0;
    if (aPref !== bPref) return bPref - aPref;
    if (a.hasConjunct !== b.hasConjunct) return a.hasConjunct ? 1 : -1;
    return a.atoms.length - b.atoms.length;
  });

  const targets = sortedMatches.slice(0, 6).map((m) => m.vocab);
  const buildableIds = new Set(bestMatches.map((m) => m.vocab.id));

  return { tiles: orderedTiles, targets, buildableIds };
}

/** Helper to check if all specs are valid (used in tests). */
export function supportedScripts(): string[] {
  return ALL_SPECS.map((s) => s.id);
}
