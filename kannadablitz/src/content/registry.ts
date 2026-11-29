import type { LanguagePack } from "./schema";
import { KANNADA_PACK } from "./packs/kn";
import { taPhonetic } from "./packs/ta/phonetics";
import { hasTamil, taToRoman } from "./packs/ta/romanize";
import { sanitizeImportedPack, validatePack, type ValidationReport } from "./validate";

const CUSTOM_KEY = "lj.packs.v1";

/** Only Kannada is bundled as the default built-in language pack. */
export const BUILTIN_PACKS: Record<string, LanguagePack> = {
  [KANNADA_PACK.config.id]: KANNADA_PACK,
};

export const DEFAULT_PACK_ID = KANNADA_PACK.config.id;

export interface DownloadablePackMeta {
  id: string;
  name: string;
  nativeName: string;
  brand: string;
  region: string;
  scriptName: string;
  fontFamily: string;
  version: string;
  levels: number;
  words: number;
  phrases: number;
  readings: number;
  /** Path inside Firebase Storage (e.g. "packs/ta.json"). */
  storagePath: string;
}

/** Language packs hosted in Firebase Storage and downloaded on demand. */
export const DOWNLOADABLE_PACKS: DownloadablePackMeta[] = [
  {
    id: "ta",
    name: "Tamil",
    nativeName: "தமிழ்",
    brand: "Namma Tamil",
    region: "Tamil Nadu",
    scriptName: "Tamil script (தமிழ் எழுத்து)",
    fontFamily: '"Baloo Thambi 2", "Noto Sans Tamil", "Latha", system-ui, sans-serif',
    version: "1.2.0",
    levels: 12,
    words: 634,
    phrases: 68,
    readings: 11,
    storagePath: "packs/ta.json",
  },
];

/**
 * Re-attach lightweight runtime helpers (phonetics, romanisation, speech fallback)
 * for packs loaded from JSON (Firebase Storage or local import).
 */
function attachPackHelpers(pack: LanguagePack): LanguagePack {
  if (pack.config.id === "ta") {
    return {
      ...pack,
      phonetics: taPhonetic,
      romanize: (script) => (hasTamil(script) ? taToRoman(script) : ""),
      sayScript: (script) => (hasTamil(script) ? taToRoman(script) : ""),
    };
  }
  return pack;
}

function readCustom(): Record<string, LanguagePack> {
  try {
    const raw = localStorage.getItem(CUSTOM_KEY);
    if (!raw) return {};
    const parsed = JSON.parse(raw) as Record<string, unknown>;
    const out: Record<string, LanguagePack> = {};
    for (const [id, pkg] of Object.entries(parsed)) {
      if (validatePack(pkg).ok) out[id] = attachPackHelpers(sanitizeImportedPack(pkg as LanguagePack));
    }
    return out;
  } catch {
    return {};
  }
}

export function listPacks(): Record<string, LanguagePack> {
  return { ...BUILTIN_PACKS, ...readCustom() };
}

export function getPack(id: string): LanguagePack {
  return listPacks()[id] ?? BUILTIN_PACKS[DEFAULT_PACK_ID];
}

export function isBuiltin(id: string): boolean {
  return id in BUILTIN_PACKS;
}

export function isDownloadableId(id: string): boolean {
  return DOWNLOADABLE_PACKS.some((p) => p.id === id);
}

/** Validate + persist an imported or downloaded pack. Built-in ids cannot be overwritten. */
export function importPack(json: string): ValidationReport & { id?: string } {
  let parsed: unknown;
  try {
    parsed = JSON.parse(json);
  } catch {
    return { ok: false, errors: ["That file is not valid JSON."], warnings: [], stats: {} };
  }
  const report = validatePack(parsed);
  if (!report.ok) return report;
  const pack = sanitizeImportedPack(parsed as LanguagePack);
  if (isBuiltin(pack.config.id)) {
    return { ...report, ok: false, errors: [`"${pack.config.id}" is a built-in pack id. Choose another id.`] };
  }
  try {
    const raw = localStorage.getItem(CUSTOM_KEY);
    const all = raw ? (JSON.parse(raw) as Record<string, LanguagePack>) : {};
    all[pack.config.id] = pack;
    localStorage.setItem(CUSTOM_KEY, JSON.stringify(all));
  } catch {
    return { ...report, ok: false, errors: ["Could not save the pack (storage full or blocked)."] };
  }
  return { ...report, id: pack.config.id };
}

export function removePack(id: string): void {
  if (isBuiltin(id)) return;
  try {
    const raw = localStorage.getItem(CUSTOM_KEY);
    if (!raw) return;
    const all = JSON.parse(raw) as Record<string, LanguagePack>;
    delete all[id];
    localStorage.setItem(CUSTOM_KEY, JSON.stringify(all));
  } catch {
    /* ignore */
  }
}

/** Export a pack as JSON (art stripped for portability). */
export function exportPack(pack: LanguagePack): string {
  return JSON.stringify({ ...pack, art: {}, postcardArt: {} }, null, 2);
}
