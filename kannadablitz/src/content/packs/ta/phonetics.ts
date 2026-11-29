// Tamil phonetics helper following T. V. Adikesavalu's "Common Spoken Tamil Made Easy"
// (Vellore / Northern Tamil Nadu spoken scheme):
//   - Macrons indicate long vowels (ā, ē, ī, ō, ū)
//   - Underdots indicate retroflexes (ḷ, ṇ) and ṛ/zh for ழ

export function taPhonetic(roman: string): string {
  return roman
    .replace(/ṛ/g, "zh")
    .trim();
}
