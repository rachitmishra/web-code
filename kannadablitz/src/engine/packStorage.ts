import { getDownloadURL, getStorage, ref } from "firebase/storage";
import { DOWNLOADABLE_PACKS, importPack, type DownloadablePackMeta } from "../content/registry";
import { getFirebaseApp } from "./sync";

export interface DownloadPackResult {
  ok: boolean;
  id?: string;
  error?: string;
}

/**
 * Fetch a downloadable language pack JSON from Firebase Storage, validate it,
 * and persist it locally so it works offline thereafter.
 */
export async function downloadPackFromStorage(packId: string): Promise<DownloadPackResult> {
  const meta: DownloadablePackMeta | undefined = DOWNLOADABLE_PACKS.find((p) => p.id === packId);
  if (!meta) {
    return { ok: false, error: `Unknown downloadable language pack "${packId}".` };
  }

  try {
    const app = getFirebaseApp();
    const storage = getStorage(app);
    const packRef = ref(storage, meta.storagePath);
    const url = await getDownloadURL(packRef);

    const res = await fetch(url);
    if (!res.ok) {
      return { ok: false, error: `Download failed (HTTP ${res.status}).` };
    }
    const json = await res.text();
    const report = importPack(json);
    if (!report.ok) {
      return {
        ok: false,
        error: report.errors[0] ?? "Downloaded pack failed validation.",
      };
    }
    return { ok: true, id: report.id ?? meta.id };
  } catch (err) {
    const msg = err instanceof Error ? err.message : "Could not download language pack.";
    return { ok: false, error: msg };
  }
}
