// Reglas de la noche, sin React. 1 trago = 1 ficha y el cuerpo baja cerca de 1 por hora.
// Es un estimado para jugar, no una medida médica.

/** d = trago, w = agua, s = seco, b = sorbo. `t` es la hora real en ms. */
export type EventKind = "d" | "w" | "s" | "b";
export type NightEvent = { k: EventKind; t: number };
export type Mode = "meter" | "count";

export type Night = {
  start: number;
  plan: number;
  mode: Mode;
  ev: NightEvent[];
};

export type SavedNight = {
  id: string;
  start: number;
  end: number;
  plan: number;
  drinks: number;
  water: number;
  /** Lo más alto que llegó el medidor. `null` en noches guardadas por la versión vieja. */
  peak: number | null;
  ev: NightEvent[];
};

export const HOUR = 3_600_000;
/** Fichas con las que el medidor se ve lleno. */
export const FULL = 8;
export const MAX_PLAN = 20;
/** Cuántos secos o sorbos cuentan como un trago para el agua. */
const SIPS_PER_DRINK = 2;
/** Sin tocar nada en este tiempo, la noche ya terminó: se muestra el cierre. */
const STALE = 8 * HOUR;

export const countOf = (ev: NightEvent[], k: EventKind) => ev.filter((e) => e.k === k).length;

/** Fichas encima a la hora `at`: cada trago suma 1 y el tiempo resta. */
export function levelAt(ev: NightEvent[], at: number) {
  let level = 0;
  let last = 0;
  for (const e of ev) {
    if (e.k !== "d" || e.t > at) continue;
    level = Math.max(0, level - (e.t - last) / HOUR) + 1;
    last = e.t;
  }
  return Math.max(0, level - (at - last) / HOUR);
}

/** Puntos [hora, nivel] para dibujar la noche desde el inicio hasta `at`. */
export function levelPath(night: Night, at: number) {
  const points: [number, number][] = [[night.start, 0]];
  let level = 0;
  let last = night.start;
  const fallTo = (t: number) => {
    const zero = last + level * HOUR;
    if (level > 0 && zero < t) points.push([zero, 0]);
    level = Math.max(0, level - (t - last) / HOUR);
    last = t;
    points.push([t, level]);
  };
  for (const e of night.ev) {
    if (e.k !== "d") continue;
    fallTo(e.t);
    level += 1;
    points.push([e.t, level]);
  }
  fallTo(at);
  return points;
}

export function peakOf(ev: NightEvent[]) {
  return ev.reduce((max, e) => (e.k === "d" ? Math.max(max, levelAt(ev, e.t)) : max), 0);
}

/** Vasos de agua pendientes, con decimales: 0,5 es "a mitad de camino" y 1 es "ya toca". */
export function thirst(ev: NightEvent[], every: number) {
  const sips = countOf(ev, "s") + countOf(ev, "b");
  return (countOf(ev, "d") + sips / SIPS_PER_DRINK) / every - countOf(ev, "w");
}

export const lastOf = (ev: NightEvent[], k: EventKind) =>
  ev.reduce((t, e) => (e.k === k ? Math.max(t, e.t) : t), 0);

export function isStale(night: Night, now: number) {
  return now - (night.ev.at(-1)?.t ?? night.start) > STALE;
}

export function closeNight(night: Night): SavedNight {
  return {
    id: `n${night.start}`,
    start: night.start,
    end: night.ev.at(-1)?.t ?? night.start,
    plan: night.plan,
    drinks: countOf(night.ev, "d"),
    water: countOf(night.ev, "w"),
    peak: peakOf(night.ev),
    ev: night.ev,
  };
}

/** "3,5" con coma y un decimal como máximo. */
export const formatChips = (n: number) => String(Math.round(n * 10) / 10).replace(".", ",");

export const formatTime = (t: number) =>
  new Date(t).toLocaleTimeString("es", { hour: "2-digit", minute: "2-digit", hour12: false });

export function formatDate(t: number) {
  const s = new Date(t).toLocaleDateString("es", {
    weekday: "long",
    day: "numeric",
    month: "long",
  });
  return s.charAt(0).toUpperCase() + s.slice(1);
}

export const plural = (n: number, one: string, many: string) => `${n} ${n === 1 ? one : many}`;
