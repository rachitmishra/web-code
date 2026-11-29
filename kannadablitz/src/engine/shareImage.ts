import { toBlob, toPng } from "html-to-image";

export interface ShareImageOptions {
  filename: string;
  title: string;
  text: string;
  url?: string;
  backgroundColor?: string;
}

const DEFAULT_SHARE_URL = "https://kannadablitz.web.app";

function resolveShareUrl(customUrl?: string): string {
  if (customUrl) return customUrl;
  if (typeof window !== "undefined" && /^https?:\/\//.test(window.location.origin) && !/localhost|127\.0\.0\.1/.test(window.location.origin)) {
    return window.location.origin;
  }
  return DEFAULT_SHARE_URL;
}

export interface ShareImageResult {
  ok: boolean;
  mode?: "shared" | "downloaded" | "cancelled";
  error?: string;
}

function dataUrlToBlob(dataUrl: string): Blob {
  const [meta, b64] = dataUrl.split(",");
  const mime = meta.match(/:(.*?);/)?.[1] ?? "image/png";
  const bin = atob(b64);
  const bytes = new Uint8Array(bin.length);
  for (let i = 0; i < bin.length; i++) bytes[i] = bin.charCodeAt(i);
  return new Blob([bytes], { type: mime });
}

function triggerDownload(blob: Blob, filename: string) {
  const url = URL.createObjectURL(blob);
  const a = document.createElement("a");
  a.href = url;
  a.download = filename;
  document.body.appendChild(a);
  a.click();
  a.remove();
  setTimeout(() => URL.revokeObjectURL(url), 1500);
}

/**
 * Render a DOM element to a crisp 2x PNG and share it via the native social
 * share sheet (Web Share API with files) when supported, falling back to an
 * immediate PNG download on desktop browsers.
 */
export async function shareElementAsImage(
  el: HTMLElement | null,
  opts: ShareImageOptions,
): Promise<ShareImageResult> {
  if (!el) return { ok: false, error: "Nothing to capture." };

  const captureOpts = {
    pixelRatio: 2,
    cacheBust: true,
    backgroundColor: opts.backgroundColor ?? "#FFFDF8",
    filter: (node: HTMLElement) => !node?.dataset?.noShare,
  };

  try {
    let blob = await toBlob(el, captureOpts);
    if (!blob) {
      const dataUrl = await toPng(el, captureOpts);
      blob = dataUrlToBlob(dataUrl);
    }

    const safeName = opts.filename.endsWith(".png") ? opts.filename : `${opts.filename}.png`;
    const file = new File([blob], safeName, { type: "image/png" });
    const shareUrl = resolveShareUrl(opts.url);
    const fullText = `${opts.text}\n${shareUrl}`;

    if (
      typeof navigator !== "undefined" &&
      typeof navigator.share === "function" &&
      typeof navigator.canShare === "function" &&
      navigator.canShare({ files: [file] })
    ) {
      try {
        await navigator.share({
          files: [file],
          title: opts.title,
          text: fullText,
          url: shareUrl,
        });
        return { ok: true, mode: "shared" };
      } catch (err) {
        if (err instanceof Error && err.name === "AbortError") {
          return { ok: true, mode: "cancelled" };
        }
        // Fall through to PNG download + clipboard copy if native file share fails
      }
    }

    triggerDownload(blob, safeName);
    try {
      await navigator.clipboard?.writeText(fullText);
    } catch {
      /* clipboard optional */
    }
    return { ok: true, mode: "downloaded" };
  } catch (err) {
    return {
      ok: false,
      error: err instanceof Error ? err.message : "Could not generate image.",
    };
  }
}
