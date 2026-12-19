// Reglas de la noche, sin React: se pueden probar y cambiar en un solo lugar.
import { DRINKS, NUDGES, type Nudge } from "./data";
import type { DrinkKind, Night, SkyPhase, TimelineEvent } from "./types";

const MINUTE = 60_000;
const HOUR = 60 * MINUTE;

/** Cuántas fichas "se van" por hora. No es una medida médica: solo da forma al vaso. */
export const CHIPS_PER_HOUR = 1;
/** Fichas encima con las que el vaso y el medidor se ven llenos. */
export const FULL_GLASS_CHIPS = 8;
/** "A buen ritmo" = no llevar más de esto encima (1 trago por hora). */
export const PACE_CHIPS = 1;
export const DEFAULT_WATER_EVERY = 2;

export function chipsForDrink(kind: DrinkKind, mult: number) {
  const d = DRINKS.find((x) => x.kind === kind) ?? DRINKS[0];
  return Math.max(1, Math.round(d.chips * mult));
}

export function countOf(events: TimelineEvent[], kind: TimelineEvent["kind"]) {
  return events.filter((e) => e.kind === kind).length;
}

export function chipsSpent(events: TimelineEvent[]) {
  return events.reduce((s, e) => s + (e.chipsUsed ?? 0), 0);
}

/** Fichas que siguen "contigo" a la hora `now`: cada trago suma y el tiempo resta. */
export function activeChips(events: TimelineEvent[], now: number) {
  const drinks = events
    .filter((e) => e.kind === "drink" && e.chipsUsed && e.at <= now)
    .sort((a, b) => a.at - b.at);
  let active = 0;
  let t = drinks[0]?.at ?? now;
  for (const d of drinks) {
    active = Math.max(0, active - ((d.at - t) / HOUR) * CHIPS_PER_HOUR) + (d.chipsUsed ?? 0);
    t = d.at;
  }
  return Math.max(0, active - ((now - t) / HOUR) * CHIPS_PER_HOUR);
}

export function glassLevelFor(active: number) {
  return Math.min(1, active / FULL_GLASS_CHIPS);
}

/** Vasos de agua que te tocan y todavía no tomaste: 1 cada `every` fichas gastadas. */
export function waterOwed(events: TimelineEvent[], every: number) {
  const due = Math.floor(chipsSpent(events) / Math.max(1, every));
  return Math.max(0, due - countOf(events, "water"));
}

/** Lo más alto que llegaron las fichas encima en la noche (justo después de cada trago). */
export function peakChips(events: TimelineEvent[]) {
  let peak = 0;
  for (const e of events) if (e.kind === "drink") peak = Math.max(peak, activeChips(events, e.at));
  return peak;
}

/** Minutos hasta volver a "buen ritmo" (1 ficha encima o menos). 0 si ya estás. */
export function minutesToPace(active: number) {
  if (active <= PACE_CHIPS + 0.01) return 0;
  return Math.ceil(((active - PACE_CHIPS) / CHIPS_PER_HOUR) * 60);
}

/** "1,5" con coma y sin decimales de más. */
export function chipsLabel(n: number) {
  const r = Math.round(n * 10) / 10;
  return Number.isInteger(r) ? String(r) : r.toFixed(1).replace(".", ",");
}

export type Badge = { id: string; emoji: string; label: string; hint: string; earned: boolean };

/** Logros de la noche: se encienden mientras juegas. */
export function badgesFor(night: Night | null, waterEvery: number): Badge[] {
  const events = night?.events ?? [];
  const drinks = countOf(events, "drink");
  const water = countOf(events, "water");
  const food = countOf(events, "food");
  const spent = chipsSpent(events);
  return [
    {
      id: "water",
      emoji: "💧",
      label: "Hidratado",
      hint: `Toma el agua que te toca (1 cada ${waterEvery} ficha${waterEvery === 1 ? "" : "s"}).`,
      earned: drinks > 0 && water > 0 && waterOwed(events, waterEvery) === 0,
    },
    {
      id: "food",
      emoji: "🌮",
      label: "Con base",
      hint: "Come algo durante la noche.",
      earned: food > 0,
    },
    {
      id: "pace",
      emoji: "🐢",
      label: "Paso de tortuga",
      hint: "Toma 2 o más sin pasar de 2 fichas encima.",
      earned: drinks >= 2 && peakChips(events) <= 2 + 0.01,
    },
    {
      id: "plan",
      emoji: "🎯",
      label: "Dentro del plan",
      hint: "No gastes más fichas de las que elegiste.",
      earned: drinks > 0 && night !== null && spent <= night.budget,
    },
  ];
}

/** El cielo sigue la hora real del teléfono. */
export function skyPhaseFor(date: Date): SkyPhase {
  const h = date.getHours();
  if (h >= 17 && h < 19) return "goldenHour";
  if (h >= 19 && h < 20) return "sunset";
  if (h >= 20 && h < 22) return "blueHour";
  if (h >= 22) return "night";
  if (h < 3) return "lateNight";
  if (h < 6) return "moonlight";
  return "goldenHour";
}

export const SKY_PHASES: SkyPhase[] = [
  "goldenHour",
  "sunset",
  "blueHour",
  "night",
  "lateNight",
  "moonlight",
];

export const SKY_LABELS: Record<SkyPhase, string> = {
  goldenHour: "Hora dorada",
  sunset: "Atardecer",
  blueHour: "Hora azul",
  night: "Noche",
  lateNight: "Madrugada",
  moonlight: "Luz de luna",
};

function lastAt(events: TimelineEvent[], kind: TimelineEvent["kind"]) {
  let at = 0;
  for (const e of events) if (e.kind === kind && e.at > at) at = e.at;
  return at;
}

const nudge = (id: string) => NUDGES.find((n) => n.id === id)!;

/** Avisos que tienen sentido ahora mismo, del más importante al menos. */
export function nudgesFor(night: Night | null, now: number, waterEvery: number): Nudge[] {
  if (!night || night.events.length === 0) return [nudge("start"), nudge("calm")];
  const { events, budget, startedAt } = night;
  const drinks = countOf(events, "drink");
  const spent = chipsSpent(events);
  const active = activeChips(events, now);
  const lastDrink = lastAt(events, "drink");
  const lastFood = lastAt(events, "food") || startedAt;
  const list: Nudge[] = [];

  if (active >= 6) list.push(nudge("taxi"));
  if (waterOwed(events, waterEvery) > 0) list.push(nudge("water"));
  if (drinks > 0 && spent >= budget) list.push(nudge("plan"));
  if (lastDrink && now - lastDrink < 30 * MINUTE) list.push(nudge("recent"));
  if (drinks >= 2 && now - lastFood > 2 * HOUR) list.push(nudge("food"));
  if (drinks > 0 && spent < budget && active <= 2) list.push(nudge("pace"));
  if (list.length === 0) list.push(nudge("calm"), nudge("dj"));
  return list;
}

export function verdictFor(spent: number, budget: number) {
  if (spent === 0) return "Una noche serena.";
  if (spent <= budget * 0.6) return "Ligera y sencilla.";
  if (spent <= budget) return "Bellamente pausada.";
  return "Una noche generosa. Hoy toca descansar.";
}

/**
 * Puntaje 30–100 del ritmo: pasarse del plan, deber agua o acumular muchas fichas encima
 * resta; comer suma.
 */
export function rhythmScore(night: Night, waterEvery: number) {
  const { events, budget } = night;
  const food = countOf(events, "food");
  const over = Math.max(0, chipsSpent(events) - budget);
  const piled = Math.max(0, peakChips(events) - 2);
  const score =
    100 - over * 10 - waterOwed(events, waterEvery) * 6 - piled * 6 + Math.min(food, 2) * 3;
  return Math.max(30, Math.min(100, Math.round(score)));
}

export function rhythmLabel(score: number) {
  if (score >= 80) return "en sintonía";
  if (score >= 60) return "buen ritmo";
  return "noche intensa";
}

/** Curva de fichas activas desde que empezó la noche hasta ahora (`points` valores). */
export function nightCurve(night: Night | null, now: number, points = 12) {
  if (!night) return Array.from({ length: points }, () => 0);
  const span = Math.max(1, now - night.startedAt);
  return Array.from({ length: points }, (_, i) =>
    activeChips(night.events, night.startedAt + (span * i) / (points - 1)),
  );
}

export function timeLabel(at: number) {
  const d = new Date(at);
  return `${String(d.getHours()).padStart(2, "0")}:${String(d.getMinutes()).padStart(2, "0")}`;
}

export function durationLabel(ms: number) {
  const mins = Math.max(0, Math.floor(ms / MINUTE));
  const h = Math.floor(mins / 60);
  const m = mins % 60;
  if (h === 0) return `${m} min`;
  return `${h} h ${String(m).padStart(2, "0")} min`;
}

export function dateLabel(at: number) {
  const s = new Intl.DateTimeFormat("es", {
    weekday: "short",
    day: "numeric",
    month: "short",
  }).format(new Date(at));
  return s.charAt(0).toUpperCase() + s.slice(1);
}

export function newId(prefix: string) {
  return `${prefix}${Date.now().toString(36)}${Math.random().toString(36).slice(2, 6)}`;
}
