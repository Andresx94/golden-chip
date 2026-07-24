import type { DrinkKind, TimelineEvent } from "./types";

export const DRINKS: {
  kind: DrinkKind;
  label: string;
  emoji: string;
  chips: number;
  hue: string;
}[] = [
  { kind: "beer", label: "Cerveza", emoji: "🍺", chips: 1, hue: "#E8C36A" },
  { kind: "wine", label: "Vino", emoji: "🍷", chips: 1, hue: "#B94A5E" },
  { kind: "cocktail", label: "Coctel", emoji: "🍸", chips: 2, hue: "#E1A05B" },
  { kind: "whisky", label: "Whisky", emoji: "🥃", chips: 2, hue: "#C58B3D" },
  { kind: "champagne", label: "Champagne", emoji: "🥂", chips: 1, hue: "#F1D68C" },
];

export const SIZES = [
  { id: "small", label: "Pequeño", detail: "250 ml", mult: 0.8 },
  { id: "regular", label: "Regular", detail: "355 ml", mult: 1 },
  { id: "large", label: "Grande", detail: "500 ml", mult: 1.4 },
];

export const INITIAL_TIMELINE: TimelineEvent[] = [
  { id: "t1", kind: "mood", label: "Comienza la noche", emoji: "✨", time: "20:40" },
  { id: "t2", kind: "drink", label: "Cerveza · Regular", detail: "La primera siempre entra suave.", emoji: "🍺", time: "20:52", chipsUsed: 1 },
  { id: "t3", kind: "water", label: "Agua", detail: "Buen ritmo.", emoji: "💧", time: "21:14" },
  { id: "t4", kind: "food", label: "Tacos", detail: "Un poco de calor para el camino.", emoji: "🌮", time: "21:35" },
  { id: "t5", kind: "drink", label: "Coctel · Regular", detail: "Sintiendo la melodía.", emoji: "🍸", time: "22:08", chipsUsed: 2 },
];

export const NUDGES = [
  { id: "n1", emoji: "💧", tone: "soft" as const, text: "Un poco de agua nunca está de más." },
  { id: "n2", emoji: "🍔", tone: "soft" as const, text: "Hace rato que no comes algo." },
  { id: "n3", emoji: "🌮", tone: "soft" as const, text: "Un taco sonaría legendario ahora." },
  { id: "n4", emoji: "😎", tone: "soft" as const, text: "Estás llevando un gran ritmo." },
  { id: "n5", emoji: "🍺", tone: "amber" as const, text: "Esa última cerveza aún está contigo." },
  { id: "n6", emoji: "✨", tone: "soft" as const, text: "La noche todavía es joven." },
  { id: "n7", emoji: "🕒", tone: "soft" as const, text: "Sin prisa. Disfruta el momento." },
  { id: "n8", emoji: "😂", tone: "soft" as const, text: "No empieces a negociar con el DJ todavía." },
  { id: "n9", emoji: "🚕", tone: "amber" as const, text: "Tu próximo mejor amigo podría ser un taxi." },
];

export const MOODS = [
  { threshold: 0, label: "La noche todavía es joven", tag: "Fresco", emoji: "✨" },
  { threshold: 1, label: "Sintiendo la melodía", tag: "En sintonía", emoji: "🎶" },
  { threshold: 3, label: "Llevando un gran ritmo", tag: "En sintonía", emoji: "😎" },
  { threshold: 5, label: "La última todavía anda por ahí", tag: "Bajando", emoji: "🌙" },
  { threshold: 7, label: "La pista te llama en cámara lenta", tag: "Con calma", emoji: "🫧" },
  { threshold: 9, label: "Tu próximo mejor amigo podría ser un taxi", tag: "Cuídate", emoji: "🚕" },
];

export function moodFor(chipsSpent: number) {
  let m = MOODS[0];
  for (const step of MOODS) if (chipsSpent >= step.threshold) m = step;
  return m;
}

export const HISTORY = [
  { id: "h1", title: "Terraza con Nora", date: "Vie, 14 nov", phase: "sunset", chips: 5, verdict: "En gran ritmo." },
  { id: "h2", title: "Jazz en el sótano", date: "Sáb, 8 nov", phase: "lateNight", chips: 7, verdict: "Bellamente pausada." },
  { id: "h3", title: "Cumpleaños de Marco", date: "Sáb, 1 nov", phase: "night", chips: 9, verdict: "Terminó con tacos. Sabio." },
  { id: "h4", title: "Jueves tranquilo", date: "Jue, 30 oct", phase: "blueHour", chips: 3, verdict: "Ligero y sencillo." },
];
