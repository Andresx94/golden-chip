import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useRef,
  useState,
} from "react";
import type { ReactNode } from "react";
import type {
  DrinkKind,
  Night,
  Prefs,
  SavedNight,
  ScreenId,
  SkyPhase,
  TimelineEvent,
} from "./types";
import { DRINKS, SIZES, type Nudge } from "./data";
import { THEMES, type ThemeId, type Theme } from "./themes";
import {
  activeChips,
  chipsSpent as sumChips,
  countOf,
  glassLevelFor,
  newId,
  nudgesFor,
  skyPhaseFor,
  verdictFor,
} from "./logic";
import {
  STORAGE_KEY,
  clearSaved,
  loadSaved,
  writeSaved,
  DEFAULT_SAVED,
  type Saved,
} from "./storage";

export { chipsForDrink } from "./logic";

type PendingDrink = { kind: DrinkKind; sizeId: string; chips: number };

type Store = {
  // Navegación
  screen: ScreenId;
  /** Abre una pantalla encima de la actual (el botón atrás vuelve). */
  goto: (s: ScreenId) => void;
  /** Vuelve a la pantalla anterior. */
  back: () => void;
  /** Va a una pantalla principal y olvida el camino recorrido. */
  resetTo: (s: ScreenId) => void;

  // Reloj: cambia cada 30 s y al volver a la app
  now: number;

  // Noche en curso
  night: Night | null;
  chipBudget: number;
  chipsSpent: number;
  activeChips: number;
  glassLevel: number;
  waterCount: number;
  foodCount: number;
  timeline: TimelineEvent[];
  setBudget: (n: number) => void;
  startNight: () => void;
  addDrink: (p: PendingDrink) => void;
  addWater: () => void;
  addFood: (label: string, emoji: string) => void;
  removeEvent: (id: string) => void;
  /** Cierra la noche, la guarda en la historia y deja todo listo para otra. */
  endNight: () => void;

  pending: PendingDrink | null;
  setPending: (p: PendingDrink | null) => void;

  // Cielo
  skyPhase: SkyPhase;
  skyOverride: SkyPhase | null;
  setSkyOverride: (p: SkyPhase | null) => void;

  // Avisos
  currentNudge: Nudge;
  cycleNudge: () => void;

  // Tema y preferencias
  themeId: ThemeId;
  theme: Theme;
  setTheme: (id: ThemeId) => void;
  prefs: Prefs;
  setPref: (k: keyof Prefs, v: boolean) => void;
  vibrate: (pattern: number | number[]) => void;

  // Historia
  history: SavedNight[];
  clearHistory: () => void;
  onboarded: boolean;
  setOnboarded: () => void;
  /** Borra todo lo guardado en este teléfono. */
  resetAll: () => void;
};

const StoreCtx = createContext<Store | null>(null);

/** Pantallas de la barra de abajo. */
export const TAB_SCREENS: ScreenId[] = ["dashboard", "timeline", "history", "settings"];

function initialScreen(saved: Saved): ScreenId {
  if (saved.night) return "dashboard";
  if (saved.onboarded) return "choose";
  return "splash";
}

export function StoreProvider({ children }: { children: ReactNode }) {
  const [saved, setSaved] = useState<Saved>(loadSaved);
  const [screen, setScreen] = useState<ScreenId>(() => initialScreen(saved));
  const [pending, setPending] = useState<PendingDrink | null>(null);
  const [nudgeIdx, setNudgeIdx] = useState(0);
  const [now, setNow] = useState(() => Date.now());

  // --- Guardar en el teléfono cada vez que algo cambia ---
  const firstWrite = useRef(true);
  useEffect(() => {
    if (firstWrite.current) {
      firstWrite.current = false;
      return;
    }
    writeSaved(saved);
  }, [saved]);

  // Si la app está abierta en otra pestaña y guarda algo, traerlo aquí.
  useEffect(() => {
    const onStorage = (e: StorageEvent) => {
      if (e.key === STORAGE_KEY) setSaved(loadSaved());
    };
    window.addEventListener("storage", onStorage);
    return () => window.removeEventListener("storage", onStorage);
  }, []);

  // --- Reloj: el tiempo corre aunque no toques nada ---
  useEffect(() => {
    const tick = () => setNow(Date.now());
    const id = window.setInterval(tick, 30_000);
    const onVisible = () => {
      if (document.visibilityState === "visible") tick();
    };
    document.addEventListener("visibilitychange", onVisible);
    window.addEventListener("focus", tick);
    return () => {
      window.clearInterval(id);
      document.removeEventListener("visibilitychange", onVisible);
      window.removeEventListener("focus", tick);
    };
  }, []);

  // --- Navegación, enlazada con el botón atrás del teléfono ---
  const stackRef = useRef<ScreenId[]>([]);
  const screenRef = useRef(screen);
  screenRef.current = screen;
  const depthRef = useRef(0); // entradas que agregamos al historial del navegador
  const ignorePopRef = useRef(false);

  const popInternal = useCallback(() => {
    const prev = stackRef.current.pop();
    if (prev) setScreen(prev);
  }, []);

  useEffect(() => {
    const onPop = () => {
      if (ignorePopRef.current) {
        ignorePopRef.current = false;
        return;
      }
      depthRef.current = Math.max(0, depthRef.current - 1);
      popInternal();
    };
    window.addEventListener("popstate", onPop);
    return () => window.removeEventListener("popstate", onPop);
  }, [popInternal]);

  const goto = useCallback((s: ScreenId) => {
    if (s === screenRef.current) return;
    stackRef.current.push(screenRef.current);
    setScreen(s);
    window.history.pushState({ gc: true }, "");
    depthRef.current += 1;
  }, []);

  const back = useCallback(() => {
    if (depthRef.current > 0) window.history.back();
    else popInternal();
  }, [popInternal]);

  const resetTo = useCallback((s: ScreenId) => {
    // Las pestañas que no son "Noche" dejan "Noche" debajo, para que atrás vuelva ahí.
    const base: ScreenId[] = TAB_SCREENS.includes(s) && s !== "dashboard" ? ["dashboard"] : [];
    stackRef.current = base;
    setScreen(s);
    const want = base.length;
    const diff = depthRef.current - want;
    if (diff > 0) {
      ignorePopRef.current = true;
      window.history.go(-diff);
    } else {
      for (let i = 0; i < -diff; i++) window.history.pushState({ gc: true }, "");
    }
    depthRef.current = want;
  }, []);

  // --- Noche ---
  const update = useCallback((fn: (s: Saved) => Saved) => setSaved(fn), []);

  /** Aplica un cambio a la noche; si no hay una, la empieza ahora. */
  const updateNight = useCallback(
    (fn: (n: Night) => Night) =>
      update((s) => {
        const night = s.night ?? { startedAt: Date.now(), budget: s.draftBudget, events: [] };
        return { ...s, onboarded: true, night: fn(night) };
      }),
    [update],
  );

  const pushEvent = useCallback(
    (e: Omit<TimelineEvent, "id" | "at">, prefix: string) => {
      const at = Date.now();
      setNow(at);
      updateNight((n) => ({ ...n, events: [...n.events, { ...e, id: newId(prefix), at }] }));
    },
    [updateNight],
  );

  const setBudget = useCallback(
    (b: number) =>
      update((s) => ({
        ...s,
        draftBudget: b,
        night: s.night ? { ...s.night, budget: b } : s.night,
      })),
    [update],
  );

  const startNight = useCallback(() => updateNight((n) => n), [updateNight]);

  const addDrink = useCallback(
    (p: PendingDrink) => {
      const drink = DRINKS.find((d) => d.kind === p.kind) ?? DRINKS[0];
      const size = SIZES.find((sz) => sz.id === p.sizeId)?.label ?? "Regular";
      pushEvent(
        {
          kind: "drink",
          label: `${drink.label} · ${size}`,
          detail: "Ficha lanzada. Ritmo capturado.",
          emoji: drink.emoji,
          chipsUsed: p.chips,
        },
        "d",
      );
    },
    [pushEvent],
  );

  const addWater = useCallback(
    () => pushEvent({ kind: "water", label: "Agua", detail: "Ritmo ajustado.", emoji: "💧" }, "w"),
    [pushEvent],
  );

  const addFood = useCallback(
    (label: string, emoji: string) =>
      pushEvent({ kind: "food", label, detail: "Calor para el camino.", emoji }, "f"),
    [pushEvent],
  );

  const removeEvent = useCallback(
    (id: string) =>
      update((s) =>
        s.night
          ? { ...s, night: { ...s.night, events: s.night.events.filter((e) => e.id !== id) } }
          : s,
      ),
    [update],
  );

  const endNight = useCallback(
    () =>
      update((s) => {
        if (!s.night) return s;
        const { events, budget, startedAt } = s.night;
        if (events.length === 0) return { ...s, night: null };
        const spent = sumChips(events);
        const entry: SavedNight = {
          id: newId("h"),
          startedAt,
          endedAt: Date.now(),
          budget,
          chips: spent,
          water: countOf(events, "water"),
          food: countOf(events, "food"),
          verdict: verdictFor(spent, budget),
        };
        return { ...s, night: null, history: [entry, ...s.history] };
      }),
    [update],
  );

  const clearHistory = useCallback(() => update((s) => ({ ...s, history: [] })), [update]);
  const setTheme = useCallback((id: ThemeId) => update((s) => ({ ...s, themeId: id })), [update]);
  const setSkyOverride = useCallback(
    (p: SkyPhase | null) => update((s) => ({ ...s, skyOverride: p })),
    [update],
  );
  const setPref = useCallback(
    (k: keyof Prefs, v: boolean) => update((s) => ({ ...s, prefs: { ...s.prefs, [k]: v } })),
    [update],
  );
  const setOnboarded = useCallback(() => update((s) => ({ ...s, onboarded: true })), [update]);
  const resetAll = useCallback(() => {
    clearSaved();
    setSaved(DEFAULT_SAVED);
    setPending(null);
  }, []);

  const haptics = saved.prefs.haptics;
  const vibrate = useCallback(
    (pattern: number | number[]) => {
      if (haptics && "vibrate" in navigator) navigator.vibrate(pattern);
    },
    [haptics],
  );

  // --- Valores derivados ---
  const night = saved.night;
  const events = night?.events ?? [];
  const active = activeChips(events, now);
  const nudges = useMemo(() => nudgesFor(night, now), [night, now]);
  const cycleNudge = useCallback(() => setNudgeIdx((i) => i + 1), []);

  const value: Store = {
    screen,
    goto,
    back,
    resetTo,
    now,
    night,
    chipBudget: night?.budget ?? saved.draftBudget,
    chipsSpent: sumChips(events),
    activeChips: active,
    glassLevel: glassLevelFor(active),
    waterCount: countOf(events, "water"),
    foodCount: countOf(events, "food"),
    timeline: events,
    setBudget,
    startNight,
    addDrink,
    addWater,
    addFood,
    removeEvent,
    endNight,
    pending,
    setPending,
    skyPhase: saved.skyOverride ?? skyPhaseFor(new Date(now)),
    skyOverride: saved.skyOverride,
    setSkyOverride,
    currentNudge: nudges[nudgeIdx % nudges.length],
    cycleNudge,
    themeId: saved.themeId,
    theme: THEMES[saved.themeId],
    setTheme,
    prefs: saved.prefs,
    setPref,
    vibrate,
    history: saved.history,
    clearHistory,
    onboarded: saved.onboarded,
    setOnboarded,
    resetAll,
  };

  return <StoreCtx.Provider value={value}>{children}</StoreCtx.Provider>;
}

export function useStore() {
  const ctx = useContext(StoreCtx);
  if (!ctx) throw new Error("useStore outside provider");
  return ctx;
}
