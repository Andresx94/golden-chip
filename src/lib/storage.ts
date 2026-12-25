// Guarda todo en el teléfono (localStorage). No hay servidor ni cuentas.
import { BURNS, DESIGNS, PALETTES, type BurnId, type DesignId } from "./looks";
import { MAX_PLAN, type EventKind, type Night, type NightEvent, type SavedNight } from "./night";

const KEY = "golden-chip:v2";
/** La versión anterior de la app. Se lee una vez para no perder el historial. */
const OLD_KEY = "golden-chip:v1";
const MAX_HISTORY = 100;

export type Saved = {
  design: DesignId;
  palette: string;
  burn: BurnId;
  waterEvery: number;
  vibrate: boolean;
  /** Ya deslizó una tarjeta alguna vez: no hace falta seguir mostrando que se puede. */
  swiped: boolean;
  plan: number;
  night: Night | null;
  history: SavedNight[];
};

export const DEFAULTS: Saved = {
  design: "face",
  palette: PALETTES[0].id,
  burn: "clock",
  waterEvery: 2,
  vibrate: true,
  swiped: false,
  plan: 5,
  night: null,
  history: [],
};

type Obj = Record<string, unknown>;
const isObj = (v: unknown): v is Obj => typeof v === "object" && v !== null;
const list = (v: unknown) => (Array.isArray(v) ? v.filter(isObj) : []);
const num = (v: unknown, fallback: number) =>
  typeof v === "number" && Number.isFinite(v) ? v : fallback;
const int = (v: unknown, fallback: number, min: number, max: number) =>
  Math.min(max, Math.max(min, Math.round(num(v, fallback))));

const KINDS: EventKind[] = ["d", "w", "s", "b"];

function readEvents(v: unknown): NightEvent[] {
  return list(v)
    .filter((e) => KINDS.includes(e.k as EventKind) && typeof e.t === "number")
    .map((e) => ({ k: e.k as EventKind, t: e.t as number }))
    .sort((a, b) => a.t - b.t);
}

function readNight(v: unknown): Night | null {
  if (!isObj(v) || typeof v.start !== "number") return null;
  return {
    start: v.start,
    plan: int(v.plan, DEFAULTS.plan, 1, MAX_PLAN),
    mode: v.mode === "count" ? "count" : "meter",
    ev: readEvents(v.ev),
  };
}

function readHistory(v: unknown): SavedNight[] {
  return list(v)
    .filter((h) => typeof h.id === "string" && typeof h.start === "number")
    .map((h) => ({
      id: h.id as string,
      start: h.start as number,
      end: num(h.end, h.start as number),
      plan: num(h.plan, 0),
      drinks: num(h.drinks, 0),
      water: num(h.water, 0),
      peak: typeof h.peak === "number" ? h.peak : null,
      ev: readEvents(h.ev),
    }));
}

function read(v: Obj): Saved {
  return {
    design: DESIGNS.find((d) => d.id === v.design)?.id ?? DEFAULTS.design,
    palette: PALETTES.find((p) => p.id === v.palette)?.id ?? DEFAULTS.palette,
    burn: BURNS.find((b) => b.id === v.burn)?.id ?? DEFAULTS.burn,
    waterEvery: int(v.waterEvery, DEFAULTS.waterEvery, 1, 4),
    vibrate: v.vibrate !== false,
    swiped: v.swiped === true,
    plan: int(v.plan, DEFAULTS.plan, 1, MAX_PLAN),
    night: readNight(v.night),
    history: readHistory(v.history),
  };
}

/** Pasa lo guardado por la versión anterior: noche en curso, historial y preferencias. */
function readOld(v: Obj): Saved {
  const prefs = isObj(v.prefs) ? v.prefs : {};
  const old = isObj(v.night) ? v.night : null;
  const ev = list(old?.events)
    .filter((e) => typeof e.at === "number")
    .flatMap((e): NightEvent[] => {
      const t = e.at as number;
      if (e.kind === "water") return [{ k: "w", t }];
      if (e.kind !== "drink") return [];
      return Array.from({ length: int(e.chipsUsed, 1, 1, 9) }, () => ({ k: "d", t }));
    })
    .sort((a, b) => a.t - b.t);
  return {
    ...DEFAULTS,
    waterEvery: int(prefs.waterEvery, DEFAULTS.waterEvery, 1, 4),
    vibrate: prefs.haptics !== false,
    plan: int(v.draftBudget, DEFAULTS.plan, 1, MAX_PLAN),
    night:
      old && ev.length > 0
        ? {
            start: num(old.startedAt, ev[0].t),
            plan: int(old.budget, DEFAULTS.plan, 1, MAX_PLAN),
            mode: "meter",
            ev,
          }
        : null,
    history: list(v.history)
      .filter((h) => typeof h.id === "string" && typeof h.startedAt === "number")
      .map((h) => ({
        id: h.id as string,
        start: h.startedAt as number,
        end: num(h.endedAt, h.startedAt as number),
        plan: num(h.budget, 0),
        drinks: num(h.chips, 0),
        water: num(h.water, 0),
        peak: null,
        ev: [],
      })),
  };
}

function parse(key: string): Obj | null {
  try {
    const v: unknown = JSON.parse(localStorage.getItem(key) ?? "null");
    return isObj(v) ? v : null;
  } catch {
    return null;
  }
}

/** Lee lo guardado. Si falta algo o está dañado, usa los valores por defecto. */
export function load(): Saved {
  const current = parse(KEY);
  if (current) return read(current);
  const old = parse(OLD_KEY);
  return old ? readOld(old) : DEFAULTS;
}

export function save(s: Saved) {
  try {
    localStorage.setItem(KEY, JSON.stringify({ ...s, history: s.history.slice(0, MAX_HISTORY) }));
  } catch {
    // Sin espacio o modo privado: la app sigue funcionando, solo no guarda.
  }
}

export function forgetOld() {
  try {
    localStorage.removeItem(OLD_KEY);
  } catch {
    // nada
  }
}
