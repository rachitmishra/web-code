import { getApps, initializeApp, type FirebaseApp } from "firebase/app";
import { getAuth, signInAnonymously } from "firebase/auth";
import { addDoc, collection, doc, getFirestore, increment, setDoc } from "firebase/firestore";
import { dayKey } from "./date";

export const APP_VERSION: string = typeof __APP_VERSION__ !== "undefined" ? __APP_VERSION__ : "1.0.0";
export const BUILD_ID: string = typeof __BUILD_ID__ !== "undefined" ? __BUILD_ID__ : "dev";

const FIREBASE_CONFIG = {
  apiKey: import.meta.env.VITE_FIREBASE_API_KEY ?? "",
  authDomain: import.meta.env.VITE_FIREBASE_AUTH_DOMAIN ?? "",
  projectId: import.meta.env.VITE_FIREBASE_PROJECT_ID ?? "",
  storageBucket: import.meta.env.VITE_FIREBASE_STORAGE_BUCKET ?? "",
  messagingSenderId: import.meta.env.VITE_FIREBASE_MESSAGING_SENDER_ID ?? "",
  appId: import.meta.env.VITE_FIREBASE_APP_ID ?? "",
  measurementId: import.meta.env.VITE_FIREBASE_MEASUREMENT_ID ?? undefined,
};

/** Strictly non-PII product events. Never pass names, emails, sync keys, or user-entered text. */
export type AnalyticsEvent =
  | "screen_view"
  | "session_complete"
  | "scenario_complete"
  | "heritage_open"
  | "theme_change"
  | "pack_download"
  | "share_image"
  | "feedback_sent";

export type AnalyticsParams = Record<string, string | number | boolean>;

let analyticsEnabled = true;
let authReady: Promise<boolean> | null = null;
let gaReady: Promise<((name: string, params?: AnalyticsParams) => void) | null> | null = null;

export function setAnalyticsEnabled(enabled: boolean): void {
  analyticsEnabled = enabled;
}

function getApp(): FirebaseApp | null {
  if (!FIREBASE_CONFIG.apiKey || !FIREBASE_CONFIG.projectId) return null;
  return getApps()[0] ?? initializeApp(FIREBASE_CONFIG);
}

async function ensureAnonAuth(app: FirebaseApp): Promise<boolean> {
  if (!authReady) {
    authReady = (async () => {
      try {
        const auth = getAuth(app);
        if (!auth.currentUser) await signInAnonymously(auth);
        return true;
      } catch {
        return false;
      }
    })();
  }
  return authReady;
}

async function getGaLogger(app: FirebaseApp): Promise<((name: string, params?: AnalyticsParams) => void) | null> {
  if (!FIREBASE_CONFIG.measurementId) return null;
  if (!gaReady) {
    gaReady = (async () => {
      try {
        const mod = await import("firebase/analytics");
        if (!(await mod.isSupported())) return null;
        const ga = mod.getAnalytics(app);
        return (name: string, params?: AnalyticsParams) => mod.logEvent(ga, name, params);
      } catch {
        return null;
      }
    })();
  }
  return gaReady;
}

function safeKey(val: string): string {
  return val.toLowerCase().replace(/[^a-z0-9_]+/g, "_").slice(0, 32) || "other";
}

/**
 * Record an anonymous, zero-PII product event.
 * - No-op in tests or when the user disables analytics in Settings.
 * - Increments aggregate daily counters in Firestore (`analytics_daily/<YYYY-MM-DD>`)
 *   with zero user identifiers, and forwards to Firebase Analytics if configured.
 */
export function trackEvent(event: AnalyticsEvent, params?: AnalyticsParams): void {
  if (!analyticsEnabled || import.meta.env.MODE === "test") return;
  const app = getApp();
  if (!app) return;

  void (async () => {
    try {
      const ga = await getGaLogger(app);
      ga?.(event, params);

      const ok = await ensureAnonAuth(app);
      if (!ok) return;
      const db = getFirestore(app);
      const today = dayKey();
      const updates: Record<string, unknown> = {
        [`events.${event}`]: increment(1),
        updatedAt: Date.now(),
      };
      if (event === "screen_view" && typeof params?.screen === "string") {
        updates[`screens.${safeKey(params.screen)}`] = increment(1);
      } else if (event === "scenario_complete" && typeof params?.scenario_id === "string") {
        updates[`scenarios.${safeKey(params.scenario_id)}`] = increment(1);
      } else if (event === "heritage_open" && typeof params?.category === "string") {
        updates[`heritage.${safeKey(params.category)}`] = increment(1);
      } else if (event === "theme_change" && typeof params?.theme === "string") {
        updates[`themes.${safeKey(params.theme)}`] = increment(1);
      }
      await setDoc(doc(db, "analytics_daily", today), updates, { merge: true });
    } catch {
      // Analytics is strictly best-effort and must never interrupt the learner.
    }
  })();
}

export type FeedbackCategory = "bug" | "feature" | "content" | "other";

/** Submit anonymous product feedback to Firestore (no PII: no name, email, or sync key). */
export async function submitFeedback(input: {
  category: FeedbackCategory;
  message: string;
  theme: string;
  packId: string;
}): Promise<{ ok: boolean; error?: string }> {
  const message = input.message.trim().slice(0, 500);
  if (!message) return { ok: false, error: "Please enter a short message first." };
  if (import.meta.env.MODE === "test") return { ok: true };
  const app = getApp();
  if (!app) return { ok: false, error: "Feedback service is unavailable offline." };
  try {
    const ok = await ensureAnonAuth(app);
    if (!ok) return { ok: false, error: "Could not connect. Please try again." };
    const db = getFirestore(app);
    await addDoc(collection(db, "feedback"), {
      category: input.category,
      message,
      version: APP_VERSION,
      build: BUILD_ID,
      theme: input.theme,
      packId: input.packId,
      createdAt: Date.now(),
    });
    trackEvent("feedback_sent", { category: input.category });
    return { ok: true };
  } catch {
    return { ok: false, error: "Could not send feedback right now. Please try again later." };
  }
}
