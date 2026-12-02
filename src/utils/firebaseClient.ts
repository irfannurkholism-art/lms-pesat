import { deleteApp, FirebaseApp, initializeApp } from "firebase/app";
import { Database, get, getDatabase, ref } from "firebase/database";
import { FirebaseConfigData, FirebaseStoredPreference } from "../types/cbt";

const FIREBASE_PREF_KEY = "cbt_emerald_v3_firebase_rtdb_pref";

export const DEFAULT_RTDB_URL =
  "https://asesmen-sas1-2627-default-rtdb.asia-southeast1.firebasedatabase.app";

declare global {
  interface Window {
    __CBT_FIREBASE_PREF__?: FirebaseStoredPreference;
  }
}

export enum OperationType {
  CREATE = "create",
  UPDATE = "update",
  DELETE = "delete",
  LIST = "list",
  GET = "get",
  WRITE = "write",
}

export interface RealtimeDbErrorInfo {
  error: string;
  operationType: OperationType;
  path: string | null;
  databaseURL: string | null;
}

export function normalizeDatabaseUrl(raw: string | undefined): string {
  const cleaned = (raw || "").trim().replace(/\/+$/, "");
  if (!cleaned) return "";
  if (cleaned.startsWith("https://") || cleaned.startsWith("http://")) {
    return cleaned;
  }
  return `https://${cleaned}`;
}

export function extractProjectIdFromUrl(databaseURL: string): string {
  try {
    const host = new URL(databaseURL).hostname;
    const firstPart = host.split(".")[0] || "";
    return firstPart.replace(/-default-rtdb$/i, "");
  } catch {
    return "asesmen-sas1-2627";
  }
}

export const DEFAULT_FIREBASE_CONFIG: FirebaseConfigData = {
  databaseURL: DEFAULT_RTDB_URL,
  projectId: extractProjectIdFromUrl(DEFAULT_RTDB_URL),
  apiKey: "",
  authDomain: "",
  storageBucket: "",
  messagingSenderId: "",
  appId: "",
  measurementId: "",
};

export function isFirebaseConfigValid(
  cfg: Partial<FirebaseConfigData> | null | undefined
): cfg is FirebaseConfigData {
  if (!cfg || typeof cfg.databaseURL !== "string") return false;
  const url = normalizeDatabaseUrl(cfg.databaseURL);
  return /^https:\/\/[a-zA-Z0-9.-]+(firebasedatabase\.app|firebaseio\.com)$/i.test(url);
}

export function loadFirebasePreference(): FirebaseStoredPreference {
  try {
    const raw = localStorage.getItem(FIREBASE_PREF_KEY);
    if (raw) {
      const parsed = JSON.parse(raw) as Partial<FirebaseStoredPreference>;
      const customValid = isFirebaseConfigValid(parsed.customConfig);
      return {
        enabled: parsed.enabled !== false,
        useCustomConfig: Boolean(parsed.useCustomConfig) && customValid,
        customConfig: customValid ? parsed.customConfig : undefined,
      };
    }
  } catch {
    // ignore storage errors
  }

  if (typeof window !== "undefined" && window.__CBT_FIREBASE_PREF__) {
    const embedded = window.__CBT_FIREBASE_PREF__;
    const customValid = isFirebaseConfigValid(embedded.customConfig);
    return {
      enabled: embedded.enabled !== false,
      useCustomConfig: Boolean(embedded.useCustomConfig) && customValid,
      customConfig: customValid ? embedded.customConfig : undefined,
    };
  }

  return {
    enabled: true,
    useCustomConfig: false,
  };
}

export function saveFirebasePreference(pref: FirebaseStoredPreference): void {
  try {
    localStorage.setItem(FIREBASE_PREF_KEY, JSON.stringify(pref));
  } catch (err) {
    console.error("Gagal menyimpan preferensi Firebase:", err);
  }
}

export function getActiveFirebaseConfig(
  pref?: FirebaseStoredPreference
): FirebaseConfigData | null {
  const effective = pref ?? loadFirebasePreference();
  if (!effective.enabled) return null;
  if (effective.useCustomConfig && isFirebaseConfigValid(effective.customConfig)) {
    const databaseURL = normalizeDatabaseUrl(effective.customConfig.databaseURL);
    return {
      databaseURL,
      projectId:
        (effective.customConfig.projectId || "").trim() ||
        extractProjectIdFromUrl(databaseURL),
      apiKey: (effective.customConfig.apiKey || "").trim(),
      authDomain: (effective.customConfig.authDomain || "").trim(),
      storageBucket: (effective.customConfig.storageBucket || "").trim(),
      messagingSenderId: (effective.customConfig.messagingSenderId || "").trim(),
      appId: (effective.customConfig.appId || "").trim(),
      measurementId: (effective.customConfig.measurementId || "").trim(),
    };
  }
  return DEFAULT_FIREBASE_CONFIG;
}

/**
 * Parses a bare RTDB URL, raw JSON, or JS snippet copied from Firebase Console.
 */
export function parseFirebaseConfigInput(
  rawText: string
): { ok: true; config: FirebaseConfigData } | { ok: false; error: string } {
  const trimmed = rawText.trim();
  if (!trimmed) {
    return { ok: false, error: "Teks URL atau konfigurasi Firebase kosong." };
  }

  // Case 1: Bare Realtime Database URL
  const bareUrl = normalizeDatabaseUrl(trimmed);
  if (isFirebaseConfigValid({ databaseURL: bareUrl })) {
    return {
      ok: true,
      config: {
        databaseURL: bareUrl,
        projectId: extractProjectIdFromUrl(bareUrl),
      },
    };
  }

  // Case 2: Raw JSON object
  try {
    const parsed = JSON.parse(trimmed) as Partial<FirebaseConfigData>;
    const normalizedUrl = normalizeDatabaseUrl(parsed.databaseURL);
    if (isFirebaseConfigValid({ databaseURL: normalizedUrl })) {
      return {
        ok: true,
        config: {
          databaseURL: normalizedUrl,
          projectId:
            (parsed.projectId || "").trim() || extractProjectIdFromUrl(normalizedUrl),
          apiKey: (parsed.apiKey || "").trim(),
          authDomain: (parsed.authDomain || "").trim(),
          storageBucket: (parsed.storageBucket || "").trim(),
          messagingSenderId: (parsed.messagingSenderId || "").trim(),
          appId: (parsed.appId || "").trim(),
          measurementId: (parsed.measurementId || "").trim(),
        },
      };
    }
  } catch {
    // Fall through to JS snippet extraction
  }

  // Case 3: Firebase Console JS snippet
  const extract = (key: string): string => {
    const regex = new RegExp(`["']?${key}["']?\\s*:\\s*["']([^"']+)["']`);
    const match = trimmed.match(regex);
    return match ? match[1].trim() : "";
  };

  let databaseURL = normalizeDatabaseUrl(extract("databaseURL"));
  if (!databaseURL) {
    const urlMatch = trimmed.match(
      /https:\/\/[a-zA-Z0-9.-]+(?:firebasedatabase\.app|firebaseio\.com)/i
    );
    if (urlMatch) {
      databaseURL = normalizeDatabaseUrl(urlMatch[0]);
    }
  }

  if (!isFirebaseConfigValid({ databaseURL })) {
    return {
      ok: false,
      error:
        "URL Realtime Database tidak ditemukan atau tidak valid (harus berakhiran .firebasedatabase.app atau .firebaseio.com).",
    };
  }

  return {
    ok: true,
    config: {
      databaseURL,
      projectId: extract("projectId") || extractProjectIdFromUrl(databaseURL),
      apiKey: extract("apiKey"),
      authDomain: extract("authDomain"),
      storageBucket: extract("storageBucket"),
      messagingSenderId: extract("messagingSenderId"),
      appId: extract("appId"),
      measurementId: extract("measurementId"),
    },
  };
}

export interface FirebaseRuntime {
  app: FirebaseApp;
  rtdb: Database;
  config: FirebaseConfigData;
}

let activeRuntime: FirebaseRuntime | null = null;
let runtimeCounter = 0;

export function getFirebaseRuntime(): FirebaseRuntime | null {
  const config = getActiveFirebaseConfig();
  if (!config) return null;

  if (
    activeRuntime &&
    activeRuntime.config.databaseURL === config.databaseURL &&
    (activeRuntime.config.apiKey || "") === (config.apiKey || "") &&
    (activeRuntime.config.projectId || "") === (config.projectId || "")
  ) {
    return activeRuntime;
  }

  try {
    runtimeCounter += 1;
    const appName = runtimeCounter === 1 ? "cbt-rtdb-main" : `cbt-rtdb-${runtimeCounter}`;
    const initOptions: Record<string, string> = {
      databaseURL: config.databaseURL,
    };
    if (config.projectId) initOptions.projectId = config.projectId;
    if (config.apiKey) initOptions.apiKey = config.apiKey;
    if (config.authDomain) initOptions.authDomain = config.authDomain;
    if (config.storageBucket) initOptions.storageBucket = config.storageBucket;
    if (config.messagingSenderId) initOptions.messagingSenderId = config.messagingSenderId;
    if (config.appId) initOptions.appId = config.appId;

    const app = initializeApp(initOptions, appName);
    const rtdb = getDatabase(app, config.databaseURL);

    activeRuntime = { app, rtdb, config };
    return activeRuntime;
  } catch (err) {
    console.error("Gagal menginisialisasi Firebase Realtime Database:", err);
    return null;
  }
}

export async function reinitializeFirebaseRuntime(
  pref: FirebaseStoredPreference
): Promise<FirebaseRuntime | null> {
  saveFirebasePreference(pref);
  if (activeRuntime) {
    const oldApp = activeRuntime.app;
    activeRuntime = null;
    try {
      await deleteApp(oldApp);
    } catch {
      // ignore cleanup error
    }
  }
  return getFirebaseRuntime();
}

export function handleRealtimeDbError(
  error: unknown,
  operationType: OperationType,
  path: string | null
): RealtimeDbErrorInfo {
  const errInfo: RealtimeDbErrorInfo = {
    error: error instanceof Error ? error.message : String(error),
    operationType,
    path,
    databaseURL: activeRuntime?.config.databaseURL ?? null,
  };
  console.error("Firebase RTDB Error: ", JSON.stringify(errInfo));
  return errInfo;
}

export function withTimeout<T>(promise: Promise<T>, ms = 9000, timeoutMsg = "Waktu koneksi habis (offline/timeout)."): Promise<T> {
  return new Promise<T>((resolve, reject) => {
    const timer = window.setTimeout(() => {
      reject(new Error(timeoutMsg));
    }, ms);
    promise
      .then((val) => {
        window.clearTimeout(timer);
        resolve(val);
      })
      .catch((err) => {
        window.clearTimeout(timer);
        reject(err);
      });
  });
}

export async function testRealtimeDbConnection(): Promise<{
  ok: boolean;
  offline: boolean;
  message: string;
}> {
  const runtime = getFirebaseRuntime();
  if (!runtime) {
    return {
      ok: false,
      offline: true,
      message: "Sinkronisasi Firebase Realtime Database sedang nonaktif (mode lokal).",
    };
  }

  try {
    await withTimeout(
      get(ref(runtime.rtdb, "hasil_ujian")),
      8000,
      "Tidak dapat menjangkau server Firebase Realtime Database (periksa koneksi internet)."
    );
    return {
      ok: true,
      offline: false,
      message: `Terhubung real-time ke ${runtime.config.databaseURL}`,
    };
  } catch (error) {
    const msg = error instanceof Error ? error.message : String(error);
    if (msg.toLowerCase().includes("permission_denied") || msg.toLowerCase().includes("permission denied")) {
      return {
        ok: false,
        offline: false,
        message:
          "Server Firebase terjangkau, tetapi Rules Realtime Database menolak akses pada /hasil_ujian. Periksa tab Rules di Firebase Console.",
      };
    }
    return {
      ok: false,
      offline: true,
      message: `Gagal terhubung ke Realtime Database: ${msg}`,
    };
  }
}
