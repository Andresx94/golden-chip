import { motion, AnimatePresence } from "framer-motion";
import { useEffect } from "react";
import { useStore } from "../store";
import { GoldenChip } from "../components/GoldenChip";
import { ActiveGlass } from "../components/ActiveGlass";
import { NightMeter } from "../components/NightMeter";
import { adviceFor, levelFor } from "../data";
import { chipsLabel, durationLabel, minutesToPace, timeLabel } from "../logic";
import type { ScreenId } from "../types";

export function Dashboard() {
  const s = useStore();
  const remaining = s.chipBudget - s.chipsSpent;
  const level = levelFor(s.activeChips);
  const toPace = minutesToPace(s.activeChips);
  const drinks = s.timeline.filter((e) => e.kind === "drink").length;
  const { cycleNudge } = s;

  useEffect(() => {
    const id = setInterval(cycleNudge, 8000);
    return () => clearInterval(id);
  }, [cycleNudge]);

  return (
    <div className="absolute inset-0 flex flex-col">
      <div className="relative z-10 flex flex-1 flex-col overflow-y-auto no-scrollbar px-5 pt-5 pb-[190px]">
        {/* Encabezado */}
        <div className="flex items-center justify-between gap-2">
          <div className="min-w-0">
            <div className="truncate text-[11px] uppercase tracking-[0.18em] text-ink-mute">
              {s.night
                ? `${timeLabel(s.night.startedAt)} · ${durationLabel(s.now - s.night.startedAt)}`
                : "Esta noche"}
            </div>
            <div className="font-display text-[24px] leading-tight">Cómo vas</div>
          </div>
          <div className="flex shrink-0 items-center gap-2">
            <button
              onClick={() => s.goto("guide")}
              className="glass-panel h-9 w-9 rounded-full text-[15px] text-ink-dim"
              aria-label="Cómo se juega"
            >
              ?
            </button>
            {s.night && s.timeline.length > 0 && (
              <button
                onClick={() => s.goto("summary")}
                className="glass-panel whitespace-nowrap rounded-full px-4 py-2 text-[12px]"
                style={{ color: "var(--accent)" }}
              >
                Cerrar noche
              </button>
            )}
          </div>
        </div>

        {/* Cómo vas: fichas encima, nivel y medidor */}
        <motion.button
          onClick={() => s.goto("mood")}
          whileTap={{ scale: 0.99 }}
          className="glass-panel mt-4 rounded-[26px] p-5 text-left"
        >
          <div className="flex items-start gap-4">
            <div className="glass-bob shrink-0">
              <ActiveGlass level={s.glassLevel} width={76} height={104} />
            </div>
            <div className="min-w-0 flex-1">
              <div className="flex items-baseline gap-2">
                <span className="font-display text-[44px] leading-none">
                  {chipsLabel(s.activeChips)}
                </span>
                <span className="text-[13px] text-ink-dim">
                  ficha{s.activeChips === 1 ? "" : "s"} encima
                </span>
              </div>
              <AnimatePresence mode="wait">
                <motion.div
                  key={level.tag}
                  initial={{ opacity: 0, y: 4 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -4 }}
                  transition={{ duration: 0.2 }}
                  className="mt-2 text-[17px] font-medium leading-snug"
                >
                  {level.emoji} {level.label}
                </motion.div>
              </AnimatePresence>
            </div>
          </div>
          <NightMeter active={s.activeChips} className="mt-4" />
          <div className="mt-3 flex items-center justify-between gap-3 text-[12px]">
            <span className="text-ink-dim">
              {drinks === 0
                ? "Tu cuerpo gasta 1 ficha por hora."
                : toPace === 0
                  ? "✓ A buen ritmo"
                  : `Vuelves a buen ritmo en ${durationLabel(toPace * 60_000)}`}
            </span>
            <span className="shrink-0 text-ink-mute">Ver más ›</span>
          </div>
          {s.activeChips >= 3 && (
            <div className="mt-2 text-[12px] text-ink-dim">{adviceFor(s.activeChips)}</div>
          )}
        </motion.button>

        {/* Fichas del plan y agua */}
        <div className="mt-3 grid grid-cols-2 gap-3">
          <button
            onClick={() => s.goto("choose")}
            className="glass-panel rounded-2xl p-4 text-left"
          >
            <div className="text-[11px] uppercase tracking-[0.2em] text-ink-mute">Tu plan</div>
            <div className="mt-1 text-[15px] leading-snug">
              {remaining >= 0 ? (
                <>
                  Te quedan <b className="font-display text-[22px]">{remaining}</b> de{" "}
                  {s.chipBudget}
                </>
              ) : (
                <>
                  Te pasaste <b className="font-display text-[22px]">{-remaining}</b> 🙈
                </>
              )}
            </div>
            <div className="mt-2 flex items-center">
              {Array.from({ length: Math.min(s.chipBudget, 10) }).map((_, i) => (
                <div key={i} style={{ marginLeft: i === 0 ? 0 : -9 }}>
                  <GoldenChip size={20} spent={i < s.chipsSpent} idle={false} />
                </div>
              ))}
            </div>
          </button>
          <button
            onClick={() => s.addWater()}
            className="glass-panel rounded-2xl p-4 text-left"
            style={
              s.waterOwed > 0
                ? { borderColor: "rgba(77,166,255,0.55)", background: "rgba(77,166,255,0.12)" }
                : undefined
            }
          >
            <div className="text-[11px] uppercase tracking-[0.2em] text-ink-mute">Agua</div>
            <div className="mt-1 text-[15px] leading-snug">
              {s.waterOwed > 0 ? (
                <>
                  Te toca{" "}
                  <b className="font-display text-[22px]">
                    {s.waterOwed} vaso{s.waterOwed === 1 ? "" : "s"}
                  </b>
                </>
              ) : (
                <>
                  <b className="font-display text-[22px]">{s.waterCount}</b> vaso
                  {s.waterCount === 1 ? "" : "s"} · al día
                </>
              )}
            </div>
            <div className="mt-2 text-[11px] text-ink-mute">
              1 cada {s.prefs.waterEvery} ficha{s.prefs.waterEvery === 1 ? "" : "s"} · toca para
              sumar
            </div>
          </button>
        </div>

        {/* Aviso del momento */}
        {!s.prefs.quiet && (
          <AnimatePresence mode="wait">
            <motion.div
              key={s.currentNudge.id}
              initial={{ opacity: 0, y: 6 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -4 }}
              transition={{ duration: 0.25 }}
              className="mt-3 flex items-center gap-3 rounded-2xl px-4 py-3"
              style={{
                background:
                  s.currentNudge.tone === "amber"
                    ? "linear-gradient(180deg, rgba(245,166,35,0.14), rgba(245,166,35,0.04))"
                    : "rgba(255,255,255,0.04)",
                border: `1px solid ${s.currentNudge.tone === "amber" ? "rgba(245,166,35,0.35)" : "rgba(255,255,255,0.06)"}`,
              }}
            >
              <span className="text-[18px]">{s.currentNudge.emoji}</span>
              <span className="text-[14px] text-ink">{s.currentNudge.text}</span>
            </motion.div>
          </AnimatePresence>
        )}

        {/* Logros */}
        <button
          onClick={() => s.resetTo("timeline")}
          className="mt-3 flex items-center justify-between rounded-2xl px-4 py-3"
          style={{ background: "rgba(255,255,255,0.03)" }}
          aria-label="Ver logros y registros"
        >
          <span className="text-[11px] uppercase tracking-[0.2em] text-ink-mute">Logros</span>
          <span className="flex gap-2">
            {s.badges.map((b) => (
              <span
                key={b.id}
                title={b.label}
                className="flex h-8 w-8 items-center justify-center rounded-full text-[16px]"
                style={{
                  background: b.earned ? "var(--accent-bg-strong)" : "rgba(255,255,255,0.04)",
                  border: `1px solid ${b.earned ? "var(--accent-border)" : "rgba(255,255,255,0.06)"}`,
                  filter: b.earned ? undefined : "grayscale(1)",
                  opacity: b.earned ? 1 : 0.45,
                }}
              >
                {b.emoji}
              </span>
            ))}
          </span>
        </button>
      </div>

      {/* Registrar: siempre a la vista, justo encima de las pestañas. */}
      <div
        className="absolute inset-x-0 bottom-[78px] z-20 px-5 pt-6 pb-2"
        style={{ background: "linear-gradient(0deg, rgba(0,0,0,0.45), transparent)" }}
      >
        <div className="grid grid-cols-[1.4fr_1fr_1fr] gap-2.5">
          <motion.button
            onClick={() => s.goto("addDrink")}
            whileTap={{ scale: 0.95 }}
            className="btn-primary flex flex-col items-center gap-0.5 rounded-2xl py-3.5"
          >
            <span className="text-[22px]">🍺</span>
            <span className="text-[14px] font-semibold">+ Trago</span>
          </motion.button>
          <motion.button
            onClick={() => s.addWater()}
            whileTap={{ scale: 0.95 }}
            className="glass-panel flex flex-col items-center gap-0.5 rounded-2xl py-3.5"
          >
            <span className="text-[22px]">💧</span>
            <span className="text-[13px]">+ Agua</span>
          </motion.button>
          <motion.button
            onClick={() => s.goto("food")}
            whileTap={{ scale: 0.95 }}
            className="glass-panel flex flex-col items-center gap-0.5 rounded-2xl py-3.5"
          >
            <span className="text-[22px]">🌮</span>
            <span className="text-[13px]">+ Comida</span>
          </motion.button>
        </div>
      </div>

      <TabBar />
    </div>
  );
}

const TABS: { id: ScreenId; label: string; icon: string }[] = [
  { id: "dashboard", label: "Noche", icon: "◐" },
  { id: "timeline", label: "Mi noche", icon: "≡" },
  { id: "history", label: "Historia", icon: "◇" },
  { id: "settings", label: "Ajustes", icon: "⚙" },
];

export function TabBar() {
  const s = useStore();
  return (
    <div className="absolute bottom-0 left-0 right-0 z-30 px-4 pb-4 pt-2">
      <div className="glass-panel mx-auto flex items-center justify-around rounded-full px-2 py-2">
        {TABS.map((it) => {
          const active =
            s.screen === it.id ||
            (it.id === "dashboard" && (s.screen === "addDrink" || s.screen === "food"));
          return (
            <button
              key={it.id}
              onClick={() => !active && s.resetTo(it.id)}
              className="relative flex flex-1 flex-col items-center gap-0.5 px-2 py-1.5"
            >
              {active && (
                <motion.div
                  layoutId="tab-pill"
                  className="absolute inset-1 rounded-full"
                  style={{
                    background: "var(--accent-bg-strong)",
                    border: "1px solid var(--accent-border)",
                  }}
                  transition={{ type: "spring", stiffness: 320, damping: 30 }}
                />
              )}
              <span
                className="relative text-[15px]"
                style={{ color: active ? "var(--accent)" : "var(--ink-dim)" }}
              >
                {it.icon}
              </span>
              <span
                className="relative text-[10px]"
                style={{ color: active ? "var(--accent)" : "var(--ink-mute)" }}
              >
                {it.label}
              </span>
            </button>
          );
        })}
      </div>
    </div>
  );
}
