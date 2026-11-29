import type { LanguagePack } from "../../schema";
import { TA_LETTERS } from "./letters";
import { TA_VOCAB } from "./vocab";
import { TA_PHRASES } from "./phrases";
import { TA_SENTENCES } from "./sentences";
import { TA_READINGS } from "./readings";
import { TA_LEVELS } from "./levels";
import { TA_POSTCARDS } from "./postcards";
import { TA_HERITAGE, TA_NEWS_FEEDS } from "./heritage";
import { TA_MASCOT } from "./mascot";
import { taPhonetic } from "./phonetics";
import { hasTamil, taToRoman } from "./romanize";

export const TAMIL_PACK: LanguagePack = {
  config: {
    id: "ta",
    name: "Tamil",
    brand: "Namma Tamil",
    region: "Tamil Nadu",
    nativeName: "தமிழ்",
    scriptName: "Tamil script (தமிழ் எழுத்து)",
    fontFamily: '"Baloo Thambi 2", "Noto Sans Tamil", "Latha", system-ui, sans-serif',
    webFont: "Baloo Thambi 2",
    direction: "ltr",
    speechLang: "ta-IN",
    writingTip:
      "Tamil letters are built from smooth clockwise loops and crisp horizontal/vertical strokes. Practice the base consonant first, then attach vowel signs (உயிர்மெய்).",
    romanisation: "Adi's Spoken Tamil scheme: macrons (ā, ē, ī, ō, ū) are long vowels; ḷ, ṇ are retroflex; ṛ/zh is ழ",
    version: "1.2.0",
    sources: [
      "T. V. Adikesavalu, Common Spoken Tamil Made Easy (3rd ed., Digital Version 2007), Christian Medical College, Vellore",
      "Jeyapandian Kottalam, Learning Tamil by Yourself: Classical to Contemporary, Literary and Colloquial (2021)",
      "R. E. Asher & E. Annamalai, Colloquial Tamil: The Complete Course for Beginners (Routledge, 2002)",
    ],
  },
  letters: TA_LETTERS,
  vocab: TA_VOCAB,
  phrases: TA_PHRASES,
  sentences: TA_SENTENCES,
  readings: TA_READINGS,
  levels: TA_LEVELS,
  postcards: TA_POSTCARDS,
  heritage: TA_HERITAGE,
  newsFeeds: TA_NEWS_FEEDS,
  mascot: TA_MASCOT,
  art: {},
  postcardArt: {},
  phonetics: taPhonetic,
  romanize: (script) => (hasTamil(script) ? taToRoman(script) : ""),
  sayScript: (script) => (hasTamil(script) ? taToRoman(script) : ""),
};
