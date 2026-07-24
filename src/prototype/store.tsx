import { createContext, useCallback, useContext, useMemo, useState } from "react";
import type { ReactNode } from "react";
import type { DrinkKind, ScreenId, SkyPhase, TimelineEvent } from "./types";
import { DRINKS, INITIAL_TIMELINE, NUDGES } from "./data";
import { THEMES, type ThemeId, type Theme } from "./themes";

type PendingDrink = { kind: DrinkKind; sizeId: string; chips: number };

type Store = {
  screen: ScreenId;
  goto: (s: ScreenId) => void;
  back: () => void;

  chipBudget: number;
  chipsSpent: number;
  setBudget: (n: number) => void;

  waterCount: number;
  foodCount: number;
  addWater: () => void;
  addFood: () => void;

  timeline: TimelineEvent[];
  logDrink: (t: TimelineEvent) => void;

  pending: PendingDrink | null;
  setPending: (p: PendingDrink | null) => void;

  skyPhase: SkyPhase;
  setSkyPhase: (p: SkyPhase) => void;

  currentNudge: typeof NUDGES[number];
  cycleNudge: () => void;

  glassLevel: number;
  addGlassFill: (amount: number) => void;
  settleGlass: () => void;

  themeId: ThemeId;
  theme: Theme;
  setTheme: (id: ThemeId) => void;
};

const StoreCtx = createContext<Store | null>(null);
const SKY_ORDER: SkyPhase[] = ["goldenHour", "sunset", "blueHour", "night", "lateNight", "moonlight"];

export function StoreProvider({ children }: { children: ReactNode }) {
  const [screen, setScreen] = useState<ScreenId>("splash");
  const [history, setHistory] = useState<ScreenId[]>([]);
  const [chipBudget, setChipBudget] = useState(6);
  const [timeline, setTimeline] = useState<TimelineEvent[]>(INITIAL_TIMELINE);
  const [pending, setPending] = useState<PendingDrink | null>(null);
  const [skyPhase, setSkyPhase] = useState<SkyPhase>("sunset");
  const [nudgeIdx, setNudgeIdx] = useState(0);
  const [glassLevel, setGlassLevel] = useState(0.42);
  const [waterCount, setWaterCount] = useState(1);
  const [foodCount, setFoodCount] = useState(1);
  const [themeId, setThemeId] = useState<ThemeId>("goldenHour");

  const chipsSpent = timeline.reduce((s, e) => s + (e.chipsUsed ?? 0), 0);

  const goto = useCallback((s: ScreenId) => {
    setHistory((h) => [...h, screen]);
    setScreen(s);
  }, [screen]);

  const back = useCallback(() => {
    setHistory((h) => {
      if (h.length === 0) return h;
      const prev = h[h.length - 1];
      setScreen(prev);
      return h.slice(0, -1);
    });
  }, []);

  const logDrink = useCallback((t: TimelineEvent) => {
    setTimeline((cur) => [...cur, t]);
    setSkyPhase((p) => {
      const i = SKY_ORDER.indexOf(p);
      return SKY_ORDER[Math.min(SKY_ORDER.length - 1, i + 1)];
    });
  }, []);

  const addGlassFill = useCallback((amount: number) => {
    setGlassLevel((l) => Math.min(1, l + amount));
  }, []);
  const settleGlass = useCallback(() => setGlassLevel((l) => Math.max(0, l - 0.06)), []);

  const addWater = useCallback(() => {
    setWaterCount((c) => c + 1);
    setGlassLevel((l) => Math.max(0, l - 0.1));
    setTimeline((cur) => [
      ...cur,
      { id: `w${Date.now()}`, kind: "water", label: "Agua", detail: "Ritmo ajustado.", emoji: "💧", time: nowLabel() },
    ]);
  }, []);

  const addFood = useCallback(() => {
    setFoodCount((c) => c + 1);
    setTimeline((cur) => [
      ...cur,
      { id: `f${Date.now()}`, kind: "food", label: "Algo pequeño", detail: "Calor para el camino.", emoji: "🌮", time: nowLabel() },
    ]);
  }, []);

  const cycleNudge = useCallback(() => setNudgeIdx((i) => (i + 1) % NUDGES.length), []);

  const theme = THEMES[themeId];

  const value = useMemo<Store>(() => ({
    screen, goto, back,
    chipBudget, chipsSpent, setBudget: setChipBudget,
    waterCount, foodCount, addWater, addFood,
    timeline, logDrink,
    pending, setPending,
    skyPhase, setSkyPhase,
    currentNudge: NUDGES[nudgeIdx],
    cycleNudge,
    glassLevel, addGlassFill, settleGlass,
    themeId, theme, setTheme: setThemeId,
  }), [screen, goto, back, chipBudget, chipsSpent, waterCount, foodCount, addWater, addFood, timeline, logDrink, pending, skyPhase, nudgeIdx, cycleNudge, glassLevel, addGlassFill, settleGlass, themeId, theme]);

  return <StoreCtx.Provider value={value}>{children}</StoreCtx.Provider>;
}

export function useStore() {
  const ctx = useContext(StoreCtx);
  if (!ctx) throw new Error("useStore outside provider");
  return ctx;
}

export function chipsForDrink(kind: DrinkKind, mult: number) {
  const d = DRINKS.find((x) => x.kind === kind)!;
  return Math.max(1, Math.round(d.chips * mult));
}

function nowLabel() {
  const d = new Date();
  return `${String(d.getHours()).padStart(2, "0")}:${String(d.getMinutes()).padStart(2, "0")}`;
}
