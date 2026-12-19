import type { DrinkKind } from "./types";

export const DRINKS: {
  kind: DrinkKind;
  label: string;
  /** "un vino", "una cerveza": para que las frases salgan bien. */
  article: "un" | "una";
  emoji: string;
  chips: number;
  hue: string;
}[] = [
  { kind: "beer", label: "Cerveza", article: "una", emoji: "🍺", chips: 1, hue: "#E8C36A" },
  { kind: "wine", label: "Vino", article: "un", emoji: "🍷", chips: 1, hue: "#B94A5E" },
  { kind: "cocktail", label: "Coctel", article: "un", emoji: "🍸", chips: 2, hue: "#E1A05B" },
  { kind: "whisky", label: "Whisky", article: "un", emoji: "🥃", chips: 2, hue: "#C58B3D" },
  { kind: "champagne", label: "Champagne", article: "un", emoji: "🥂", chips: 1, hue: "#F1D68C" },
];

export const SIZES = [
  { id: "small", label: "Pequeño", detail: "250 ml", mult: 0.8 },
  { id: "regular", label: "Regular", detail: "355 ml", mult: 1 },
  { id: "large", label: "Grande", detail: "500 ml", mult: 1.4 },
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

export type Nudge = { id: string; emoji: string; tone: "soft" | "amber"; text: string };

export const NUDGES: Nudge[] = [
  { id: "n1", emoji: "💧", tone: "soft", text: "Un poco de agua nunca está de más." },
  { id: "n2", emoji: "🍔", tone: "soft", text: "Hace rato que no comes algo." },
  { id: "n3", emoji: "🌮", tone: "soft", text: "Un taco sonaría legendario ahora." },
  { id: "n4", emoji: "😎", tone: "soft", text: "Estás llevando un gran ritmo." },
  { id: "n5", emoji: "🍺", tone: "amber", text: "La última todavía está contigo." },
  { id: "n6", emoji: "✨", tone: "soft", text: "La noche todavía es joven." },
  { id: "n7", emoji: "🕒", tone: "soft", text: "Sin prisa. Disfruta el momento." },
  { id: "n8", emoji: "😂", tone: "soft", text: "No empieces a negociar con el DJ todavía." },
  { id: "n9", emoji: "🚕", tone: "amber", text: "Tu próximo mejor amigo podría ser un taxi." },
];

export const MOODS = [
  { threshold: 0, label: "La noche todavía es joven", tag: "Fresco", emoji: "✨" },
  { threshold: 1, label: "Sintiendo la melodía", tag: "En sintonía", emoji: "🎶" },
  { threshold: 3, label: "Llevando un gran ritmo", tag: "En sintonía", emoji: "😎" },
  { threshold: 5, label: "La última todavía anda por ahí", tag: "Bajando", emoji: "🌙" },
  { threshold: 7, label: "La pista te llama en cámara lenta", tag: "Con calma", emoji: "🫧" },
  { threshold: 9, label: "Tu próximo mejor amigo podría ser un taxi", tag: "Cuídate", emoji: "🚕" },
];

/** Ánimo según las fichas que siguen "activas" (ver `activeChips`). */
export function moodFor(chips: number) {
  let m = MOODS[0];
  for (const step of MOODS) if (chips >= step.threshold) m = step;
  return m;
}
