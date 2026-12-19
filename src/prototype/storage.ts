// Guarda todo en el teléfono (localStorage). No hay servidor ni cuentas.
import type { Night, Prefs, SavedNight, SkyPhase } from "./types";
import type { ThemeId } from "./themes";
import { THEMES } from "./themes";
import { SKY_PHASES } from "./logic";

const KEY = "golden-chip:v1";
const MAX_HISTORY = 60;

export type Saved = {
  onboarded: boolean;
  draftBudget: number;
  themeId: ThemeId;
  skyOverride: SkyPhase | null;
  prefs: Prefs;
  night: Night | null;
  history: SavedNight[];
};

export const DEFAULT_SAVED: Saved = {
  onboarded: false,
  draftBudget: 6,
  themeId: "goldenHour",
  skyOverride: null,
  prefs: { haptics: true, reduceMotion: false, quiet: false, waterEvery: 2 },
  night: null,
  history: [],
};

const isObj = (v: unknown): v is Record<string, unknown> => typeof v === "object" && v !== null;
const num = (v: unknown, fallback: number) =>
  typeof v === "number" && Number.isFinite(v) ? v : fallback;

function readNight(v: unknown): Night | null {
  if (!isObj(v) || !Array.isArray(v.events)) return null;
  const events = v.events.filter(
    (e): e is Night["events"][number] =>
      isObj(e) &&
      typeof e.id === "string" &&
      typeof e.at === "number" &&
      typeof e.kind === "string",
  );
  return {
    startedAt: num(v.startedAt, Date.now()),
    budget: Math.max(1, num(v.budget, DEFAULT_SAVED.draftBudget)),
    events,
  };
}

/** Lee lo guardado. Si falta algo o está dañado, usa los valores por defecto. */
export function loadSaved(): Saved {
  try {
    const raw = localStorage.getItem(KEY);
    if (!raw) return DEFAULT_SAVED;
    const v: unknown = JSON.parse(raw);
    if (!isObj(v)) return DEFAULT_SAVED;
    const prefs = isObj(v.prefs) ? v.prefs : {};
    return {
      onboarded: v.onboarded === true,
      draftBudget: Math.max(1, num(v.draftBudget, DEFAULT_SAVED.draftBudget)),
      themeId:
        typeof v.themeId === "string" && v.themeId in THEMES
          ? (v.themeId as ThemeId)
          : DEFAULT_SAVED.themeId,
      skyOverride: SKY_PHASES.includes(v.skyOverride as SkyPhase)
        ? (v.skyOverride as SkyPhase)
        : null,
      prefs: {
        haptics: prefs.haptics !== false,
        reduceMotion: prefs.reduceMotion === true,
        quiet: prefs.quiet === true,
        waterEvery: Math.min(4, Math.max(1, Math.round(num(prefs.waterEvery, 2)))),
      },
      night: readNight(v.night),
      history: Array.isArray(v.history)
        ? (v.history.filter((h) => isObj(h) && typeof h.id === "string") as SavedNight[]).slice(
            0,
            MAX_HISTORY,
          )
        : [],
    };
  } catch {
    return DEFAULT_SAVED;
  }
}

export function writeSaved(s: Saved) {
  try {
    localStorage.setItem(KEY, JSON.stringify({ ...s, history: s.history.slice(0, MAX_HISTORY) }));
  } catch {
    // Sin espacio o modo privado: la app sigue funcionando, solo no guarda.
  }
}

export function clearSaved() {
  try {
    localStorage.removeItem(KEY);
  } catch {
    // nada
  }
}

export const STORAGE_KEY = KEY;
