import { mkdirSync, writeFileSync, unlinkSync } from "node:fs";
import { resolve } from "node:path";
import { pathToFileURL } from "node:url";
import { build } from "esbuild";

const outDir = resolve(process.cwd(), "dist-packs");
mkdirSync(outDir, { recursive: true });

const tmpBundle = resolve(outDir, ".ta-bundle.mjs");
await build({
  entryPoints: [resolve(process.cwd(), "src/content/packs/ta/index.ts")],
  bundle: true,
  format: "esm",
  platform: "node",
  outfile: tmpBundle,
});

try {
  const { TAMIL_PACK } = await import(pathToFileURL(tmpBundle).href);
  const serializable = {
    ...TAMIL_PACK,
    art: {},
    postcardArt: {},
  };
  const outPath = resolve(outDir, "ta.json");
  const json = JSON.stringify(serializable);
  writeFileSync(outPath, json, "utf8");
  console.log(`Exported Tamil pack v${TAMIL_PACK.config.version} -> ${outPath} (${(json.length / 1024).toFixed(1)} KB)`);
} finally {
  try { unlinkSync(tmpBundle); } catch { /* ignore */ }
}
