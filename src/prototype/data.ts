import type { DrinkKind } from "./types";

/**
 * Las reglas del juego: 1 ficha = 1 trago estándar (una cerveza, una copa de vino o un
 * shot tienen más o menos el mismo alcohol). Lo que lleva más alcohol cuesta más fichas.
 */
export const DRINKS: {
  kind: DrinkKind;
  label: string;
  /** "un vino", "una cerveza": para que las frases salgan bien. */
  article: "un" | "una";
  emoji: string;
  chips: number;
}[] = [
  { kind: "beer", label: "Cerveza", article: "una", emoji: "🍺", chips: 1 },
  { kind: "wine", label: "Vino", article: "un", emoji: "🍷", chips: 1 },
  { kind: "shot", label: "Shot", article: "un", emoji: "🥃", chips: 1 },
  { kind: "mixed", label: "Trago con soda", article: "un", emoji: "🥤", chips: 1 },
  { kind: "champagne", label: "Champagne", article: "un", emoji: "🥂", chips: 1 },
  { kind: "cocktail", label: "Coctel", article: "un", emoji: "🍸", chips: 2 },
  { kind: "double", label: "Doble", article: "un", emoji: "🥃", chips: 2 },
  { kind: "submarine", label: "Submarino", article: "un", emoji: "🍻", chips: 3 },
];

/** Tamaño del trago: multiplica las fichas (se redondea, mínimo 1). */
export const SIZES = [
  { id: "regular", label: "Normal", mult: 1 },
  { id: "large", label: "Grande", mult: 1.5 },
  { id: "double", label: "Doble", mult: 2 },
];

export const FOODS = [
  { id: "burger", emoji: "🍔", label: "Hamburguesa" },
  { id: "tacos", emoji: "🌮", label: "Tacos" },
  { id: "pizza", emoji: "🍕", label: "Pizza" },
  { id: "snack", emoji: "🥨", label: "Algo pequeño" },
];

export const BUDGET_OPTIONS = [4, 6, 8, 10];
export const BUDGET_LABELS: Record<number, string> = {
  4: "Noche tranquila",
  6: "Justo en tono",
  8: "Noche generosa",
  10: "Gran celebración",
};

/** Cada cuántas fichas toca un vaso de agua (se elige en Ajustes). */
export const WATER_EVERY_OPTIONS = [1, 2, 3, 4];

export type Nudge = { id: string; emoji: string; tone: "soft" | "amber"; text: string };

export const NUDGES: Nudge[] = [
  { id: "water", emoji: "💧", tone: "amber", text: "Te toca un vaso de agua." },
  { id: "food", emoji: "🌮", tone: "soft", text: "Un bocado ahora sería legendario." },
  { id: "recent", emoji: "⏳", tone: "soft", text: "Tu cuerpo todavía va con la última." },
  { id: "pace", emoji: "😎", tone: "soft", text: "Vas a buen ritmo." },
  { id: "start", emoji: "✨", tone: "soft", text: "La noche todavía es joven." },
  { id: "calm", emoji: "🕒", tone: "soft", text: "Sin prisa. Disfruta el momento." },
  { id: "dj", emoji: "😂", tone: "soft", text: "No empieces a negociar con el DJ todavía." },
  { id: "plan", emoji: "🎯", tone: "amber", text: "Ya usaste las fichas de tu plan." },
  { id: "taxi", emoji: "🚕", tone: "amber", text: "Hoy no manejas: tu mejor amigo es un taxi." },
];

/**
 * Niveles según las fichas que llevas encima (las que el cuerpo todavía no gastó).
 * Con humor, sin juzgar. `color` es para el medidor: suaves, nada agresivo.
 */
export const LEVELS = [
  { min: 0, emoji: "🥬", label: "Fresco como lechuga", tag: "Fresco", color: "#7FD1B9" },
  { min: 0.5, emoji: "🙂", label: "Calentando motores", tag: "Suave", color: "#9AD7A0" },
  { min: 1.5, emoji: "😄", label: "Alegre y con ritmo", tag: "Alegre", color: "#E8C36A" },
  { min: 3, emoji: "🎤", label: "Nivel karaoke desbloqueado", tag: "Prendido", color: "#F0A85A" },
  { min: 4.5, emoji: "🌀", label: "Filosofando con el DJ", tag: "Mareadito", color: "#EE9070" },
  { min: 6, emoji: "🥴", label: "Hecho bolsa", tag: "Hecho bolsa", color: "#E48A9A" },
  {
    min: 7.5,
    emoji: "🌪️",
    label: "Más torcido que un sacacorchos",
    tag: "Torcido",
    color: "#C995D9",
  },
];

/** Nivel según las fichas encima. */
export function levelFor(active: number) {
  let l = LEVELS[0];
  for (const step of LEVELS) if (active >= step.min - 1e-9) l = step;
  return l;
}

/** Consejo corto según el nivel (para la tarjeta "Cómo vas"). */
export function adviceFor(active: number) {
  if (active >= 6) return "Hoy no manejas. Agua, algo de comer y a bailar lento.";
  if (active >= 4.5) return "Buen momento para un agua y una pausa.";
  if (active >= 3) return "Vas arriba: dale tiempo al cuerpo antes de la siguiente.";
  if (active > 0) return "Vas tranquilo. El cuerpo gasta 1 ficha por hora.";
  return "Nada encima todavía.";
}

/** Las tarjetas de "Cómo se juega". */
export const GUIDE = [
  {
    /** "chip" = la ficha dorada de la app (el emoji 🪙 no se ve en todos los teléfonos). */
    emoji: "chip",
    title: "Cada trago es una ficha",
    text: "Una cerveza, una copa de vino o un shot = 1 ficha. Un coctel o un doble = 2. Un submarino = 3.",
  },
  {
    emoji: "⏳",
    title: "Tu cuerpo gasta 1 ficha por hora",
    text: "Lo que tomas se suma y el tiempo lo va bajando. Si tomas más rápido de lo que el cuerpo gasta, se te acumulan fichas encima.",
  },
  {
    emoji: "💧",
    title: "Agua cada pocas fichas",
    text: "La app lleva la cuenta del agua que te toca. Tomarla suma logros y te cuida de la resaca.",
  },
  {
    emoji: "🎯",
    title: "Elige tus fichas de la noche",
    text: "Gástalas con calma, gana logros y mira qué tan torcido vas. Es un juego y un estimado: no sirve para saber si puedes manejar. Si tomaste, no manejes.",
  },
];
