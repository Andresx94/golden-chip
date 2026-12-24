// Estado de la app: lo guardado, el reloj y las acciones.
import { useEffect, useState } from "react";
import { closeNight, type EventKind, type Mode } from "./lib/night";
import { DEFAULTS, forgetOld, load, save, type Saved } from "./lib/storage";

const TICK = 15_000;
const KINDS_BY_MODE: Record<Mode, EventKind[]> = { meter: ["d", "w"], count: ["s", "b", "w"] };

/** La hora actual; se pone al día sola y al volver a la app. */
function useNow() {
  const [now, setNow] = useState(() => Date.now());
  useEffect(() => {
    const tick = () => setNow(Date.now());
    const id = setInterval(tick, TICK);
    document.addEventListener("visibilitychange", tick);
    return () => {
      clearInterval(id);
      document.removeEventListener("visibilitychange", tick);
    };
  }, []);
  /** Pone el reloj al día y devuelve esa hora: así un registro nunca queda en el futuro. */
  const refresh = () => {
    const t = Date.now();
    setNow(t);
    return t;
  };
  return [now, refresh] as const;
}

export function useGame() {
  const [state, setState] = useState<Saved>(load);
  const [now, refresh] = useNow();

  useEffect(() => save(state), [state]);

  const patch = (p: Partial<Saved>) => setState((s) => ({ ...s, ...p }));

  return {
    ...state,
    now,
    patch,
    start() {
      const t = refresh();
      setState((s) => ({
        ...s,
        night: { start: t, plan: s.plan, mode: "meter", ev: [] },
      }));
    },
    add(k: EventKind) {
      if (state.vibrate) navigator.vibrate?.(k === "w" ? [12, 40, 12] : 18);
      const t = refresh();
      setState((s) =>
        s.night ? { ...s, night: { ...s.night, ev: [...s.night.ev, { k, t }] } } : s,
      );
    },
    /** Quita lo último que se marcó en este modo. */
    undo() {
      setState((s) => {
        if (!s.night) return s;
        const i = s.night.ev.findLastIndex((e) => KINDS_BY_MODE[s.night!.mode].includes(e.k));
        return { ...s, night: { ...s.night, ev: s.night.ev.filter((_, j) => j !== i) } };
      });
    },
    canUndo: Boolean(state.night?.ev.some((e) => KINDS_BY_MODE[state.night!.mode].includes(e.k))),
    setMode(mode: Mode) {
      setState((s) => (s.night ? { ...s, night: { ...s.night, mode } } : s));
    },
    /** Guarda la noche en el historial (si se marcó algo) y deja lista la siguiente. */
    finish() {
      setState((s) => {
        if (!s.night) return s;
        const history = s.night.ev.length
          ? [closeNight(s.night), ...s.history.filter((h) => h.start !== s.night!.start)]
          : s.history;
        return { ...s, night: null, history };
      });
    },
    removeNight(id: string) {
      setState((s) => ({ ...s, history: s.history.filter((h) => h.id !== id) }));
    },
    eraseAll() {
      forgetOld();
      setState(DEFAULTS);
    },
  };
}

export type Game = ReturnType<typeof useGame>;
