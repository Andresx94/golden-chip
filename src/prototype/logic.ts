// Reglas de la noche, sin React: se pueden probar y cambiar en un solo lugar.
import { DRINKS, NUDGES, type Nudge } from "./data";
import type { DrinkKind, Night, SkyPhase, TimelineEvent } from "./types";

const MINUTE = 60_000;
const HOUR = 60 * MINUTE;

/** Cuántas fichas "se van" por hora. No es una medida médica: solo da forma al vaso. */
export const CHIPS_PER_HOUR = 1;
/** Fichas activas con las que el vaso se ve lleno. */
export const FULL_GLASS_CHIPS = 5;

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
export function nudgesFor(night: Night | null, now: number): Nudge[] {
  if (!night || night.events.length === 0) return [nudge("n6"), nudge("n7")];
  const { events, budget, startedAt } = night;
  const drinks = countOf(events, "drink");
  const spent = chipsSpent(events);
  const lastDrink = lastAt(events, "drink");
  const lastWater = lastAt(events, "water") || startedAt;
  const lastFood = lastAt(events, "food") || startedAt;
  const list: Nudge[] = [];

  if (drinks > 0 && spent >= budget) list.push(nudge("n9"));
  if (lastDrink && now - lastDrink < 30 * MINUTE) list.push(nudge("n5"));
  if (drinks > 0 && now - lastWater > 45 * MINUTE) list.push(nudge("n1"));
  if (drinks >= 2 && now - lastFood > 2 * HOUR) list.push(nudge("n3"), nudge("n2"));
  if (drinks > 0 && spent < budget) list.push(nudge("n4"));
  if (list.length === 0) list.push(nudge("n7"), nudge("n8"));
  return list;
}

export function verdictFor(spent: number, budget: number) {
  if (spent === 0) return "Una noche serena.";
  if (spent <= budget * 0.6) return "Ligera y sencilla.";
  if (spent <= budget) return "Bellamente pausada.";
  return "Una noche generosa. Hoy toca descansar.";
}

/** Puntaje 30–100 del ritmo: agua y comida ayudan, pasarse del plan resta. */
export function rhythmScore(night: Night) {
  const { events, budget } = night;
  const drinks = countOf(events, "drink");
  const water = countOf(events, "water");
  const food = countOf(events, "food");
  const over = Math.max(0, chipsSpent(events) - budget);
  const score = 100 - over * 10 - Math.max(0, drinks - water) * 4 + Math.min(food, 2) * 3;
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
