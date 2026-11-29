// Tamil script → spoken Romanization transliterator.
// Used to give phonetics to any Tamil text without a curated romanisation
// (live news feeds, titles, postcards, readings).

const TV: Record<string, string> = {
  "அ": "a", "ஆ": "aa", "இ": "i", "ஈ": "ii", "உ": "u", "ஊ": "uu",
  "எ": "e", "ஏ": "ee", "ஐ": "ai", "ஒ": "o", "ஓ": "oo", "ஔ": "au",
};

const TM: Record<string, string> = {
  "ா": "aa", "ி": "i", "ீ": "ii", "ு": "u", "ூ": "uu",
  "ெ": "e", "ே": "ee", "ை": "ai", "ொ": "o", "ோ": "oo", "ௌ": "au",
};

const TC: Record<string, string> = {
  "க": "k", "ங": "ng", "ச": "ch", "ஞ": "nj", "ட": "t", "ண": "n",
  "த": "th", "ந": "n", "ப": "p", "ம": "m", "ய": "y", "ர": "r",
  "ல": "l", "வ": "v", "ழ": "zh", "ள": "l", "ற": "r", "ன": "n",
  "ஜ": "j", "ஷ": "sh", "ஸ": "s", "ஹ": "h",
};

const DIGITS = "௦௧௨௩௪௫௬௭௮௯";

export function taToRoman(text: string): string {
  const ch = [...text.normalize("NFC").replace(/[\u200c\u200d]/g, "")];
  let out = "";
  for (let i = 0; i < ch.length; i++) {
    const c = ch[i], n = ch[i + 1] ?? "";
    if (TC[c]) {
      out += TC[c];
      if (n === "்") { i++; continue; }
      if (TM[n]) { out += TM[n]; i++; continue; }
      out += "a";
      continue;
    }
    if (TV[c]) { out += TV[c]; continue; }
    if (c === "ஃ") { out += "h"; continue; }
    const d = DIGITS.indexOf(c);
    out += d >= 0 ? String(d) : c;
  }
  return out;
}

/** True if the string contains Tamil letters. */
export const hasTamil = (s: string) => /[\u0B80-\u0BFF]/.test(s);
