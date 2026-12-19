export type ScreenId =
  | "splash"
  | "welcome"
  | "guide"
  | "choose"
  | "dashboard"
  | "addDrink"
  | "food"
  | "chipAnim"
  | "timeline"
  | "mood"
  | "summary"
  | "history"
  | "settings"
  | "themes";

export type DrinkKind =
  "beer" | "wine" | "shot" | "mixed" | "champagne" | "cocktail" | "double" | "submarine";

/** Un registro de la noche. `at` es la hora real (ms desde 1970). */
export type TimelineEvent = {
  id: string;
  kind: "drink" | "water" | "food" | "mood";
  label: string;
  detail?: string;
  emoji: string;
  at: number;
  chipsUsed?: number;
};

export type SkyPhase = "goldenHour" | "sunset" | "blueHour" | "night" | "lateNight" | "moonlight";

/** La noche en curso. Se guarda en el teléfono (localStorage). */
export type Night = {
  startedAt: number;
  budget: number;
  events: TimelineEvent[];
};

/** Una noche ya cerrada, para la pantalla de historia. */
export type SavedNight = {
  id: string;
  startedAt: number;
  endedAt: number;
  budget: number;
  chips: number;
  water: number;
  food: number;
  verdict: string;
};

export type Prefs = {
  haptics: boolean;
  reduceMotion: boolean;
  quiet: boolean;
  /** Cada cuántas fichas toca un vaso de agua. */
  waterEvery: number;
};
