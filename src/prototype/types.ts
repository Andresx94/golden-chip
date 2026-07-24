export type ScreenId =
  | "splash"
  | "welcome"
  | "choose"
  | "dashboard"
  | "addDrink"
  | "drinkDetails"
  | "chipAnim"
  | "water"
  | "food"
  | "timeline"
  | "mood"
  | "nudges"
  | "summary"
  | "history"
  | "settings"
  | "appearance"
  | "themes"
  | "designSystem";

export type DrinkKind = "beer" | "wine" | "whisky" | "cocktail" | "champagne";

export type TimelineEvent = {
  id: string;
  kind: "drink" | "water" | "food" | "mood";
  label: string;
  detail?: string;
  emoji: string;
  time: string;
  chipsUsed?: number;
};

export type SkyPhase =
  | "goldenHour"
  | "sunset"
  | "blueHour"
  | "night"
  | "lateNight"
  | "moonlight";
