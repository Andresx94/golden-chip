import { motion, AnimatePresence } from "framer-motion";
import { useEffect } from "react";
import { useStore } from "../store";
import { LivingSky } from "../components/LivingSky";
import { GoldenChip } from "../components/GoldenChip";
import { ActiveGlass } from "../components/ActiveGlass";
import { MoodPill } from "../components/MoodPill";
import { moodFor } from "../data";

export function Dashboard() {
  const s = useStore();
  const remaining = Math.max(0, s.chipBudget - s.chipsSpent);
  const mood = moodFor(s.chipsSpent);

  useEffect(() => {
    const id = setInterval(() => s.cycleNudge(), 6000);
    return () => clearInterval(id);
  }, [s]);

  return (
    <div className="absolute inset-0 flex flex-col">
      <LivingSky phase={s.skyPhase} />
      <div className="relative z-10 flex flex-1 flex-col px-6 pt-6 pb-24">
        <div className="flex items-center justify-between">
          <div>
            <div className="text-[11px] uppercase tracking-[0.32em] text-ink-mute">Esta noche</div>
            <div className="font-display text-[22px] leading-tight">Mantén el ritmo.</div>
          </div>
          <button
            onClick={() => s.goto("settings")}
            className="glass-panel h-10 w-10 rounded-full flex items-center justify-center"
            aria-label="Ajustes"
            style={{ color: "var(--accent)" }}
          >
            <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
              <circle cx="12" cy="12" r="3" />
              <path d="M19.4 15a1.7 1.7 0 0 0 .3 1.8l.1.1a2 2 0 1 1-2.8 2.8l-.1-.1a1.7 1.7 0 0 0-1.8-.3 1.7 1.7 0 0 0-1 1.5V21a2 2 0 1 1-4 0v-.1a1.7 1.7 0 0 0-1.1-1.5 1.7 1.7 0 0 0-1.8.3l-.1.1a2 2 0 1 1-2.8-2.8l.1-.1a1.7 1.7 0 0 0 .3-1.8 1.7 1.7 0 0 0-1.5-1H3a2 2 0 1 1 0-4h.1a1.7 1.7 0 0 0 1.5-1.1 1.7 1.7 0 0 0-.3-1.8l-.1-.1a2 2 0 1 1 2.8-2.8l.1.1a1.7 1.7 0 0 0 1.8.3H9a1.7 1.7 0 0 0 1-1.5V3a2 2 0 1 1 4 0v.1a1.7 1.7 0 0 0 1 1.5 1.7 1.7 0 0 0 1.8-.3l.1-.1a2 2 0 1 1 2.8 2.8l-.1.1a1.7 1.7 0 0 0-.3 1.8V9a1.7 1.7 0 0 0 1.5 1H21a2 2 0 1 1 0 4h-.1a1.7 1.7 0 0 0-1.5 1z" />
            </svg>
          </button>
        </div>

        <div className="mt-6 flex items-end justify-between">
          <div>
            <div className="text-[11px] uppercase tracking-[0.24em] text-ink-mute">Fichas</div>
            <div className="font-display text-[32px] leading-none">{remaining}<span className="text-ink-mute text-[18px]"> / {s.chipBudget}</span></div>
          </div>
          <div className="flex items-center">
            {Array.from({ length: s.chipBudget }).map((_, i) => (
              <motion.div
                key={i}
                initial={{ opacity: 0, y: -8 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: i * 0.04, type: "spring", stiffness: 220, damping: 22 }}
                style={{ marginLeft: i === 0 ? 0 : -12 }}
              >
                <GoldenChip size={28} spent={i < s.chipsSpent} />
              </motion.div>
            ))}
          </div>
        </div>

        <motion.button
          onClick={() => s.goto("mood")}
          whileTap={{ scale: 0.99 }}
          layoutId="hero-card"
          className="glass-panel mt-6 relative overflow-hidden rounded-[28px] p-6 text-left"
        >
          <div className="flex items-start justify-between gap-4">
            <div className="min-w-0">
              <div className="text-[11px] uppercase tracking-[0.24em] text-ink-mute">Alcohol activo</div>
              <div className="mt-1 font-display text-[24px] leading-tight">
                {mood.label}.
              </div>
              <div className="mt-4">
                <MoodPill emoji={mood.emoji} tag={mood.tag} />
              </div>
              <div className="mt-4 text-[12px] text-ink-mute">
                {s.waterCount} agua · {s.foodCount} bocado{s.foodCount === 1 ? "" : "s"} · {s.chipsSpent} ficha{s.chipsSpent === 1 ? "" : "s"}
              </div>
            </div>
            <motion.div
              animate={{ y: [0, -3, 0] }}
              transition={{ duration: 5, repeat: Infinity, ease: "easeInOut" }}
            >
              <ActiveGlass level={s.glassLevel} width={90} height={120} />
            </motion.div>
          </div>
        </motion.button>

        <AnimatePresence mode="wait">
          <motion.button
            key={s.currentNudge.id}
            onClick={() => s.goto("nudges")}
            initial={{ opacity: 0, y: 8 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -6 }}
            transition={{ duration: 0.5 }}
            className="mt-4 flex items-center gap-3 rounded-2xl px-4 py-3 text-left"
            style={{
              background: s.currentNudge.tone === "amber"
                ? "linear-gradient(180deg, rgba(245,166,35,0.14), rgba(245,166,35,0.04))"
                : "rgba(255,255,255,0.04)",
              border: `1px solid ${s.currentNudge.tone === "amber" ? "rgba(245,166,35,0.35)" : "rgba(255,255,255,0.06)"}`,
            }}
          >
            <span className="text-[18px]">{s.currentNudge.emoji}</span>
            <span className="text-[14px] text-ink">{s.currentNudge.text}</span>
          </motion.button>
        </AnimatePresence>

        <div className="flex-1" />

        <div className="grid grid-cols-3 gap-3">
          {[
            { label: "Trago", emoji: "🍺", go: () => s.goto("addDrink") },
            { label: "Agua", emoji: "💧", go: () => s.goto("water") },
            { label: "Comida", emoji: "🌮", go: () => s.goto("food") },
          ].map((a) => (
            <motion.button
              key={a.label}
              onClick={a.go}
              whileTap={{ scale: 0.95 }}
              className="glass-panel rounded-2xl py-4 flex flex-col items-center gap-1"
            >
              <span className="text-[22px]">{a.emoji}</span>
              <span className="text-[12px] text-ink-dim">{a.label}</span>
            </motion.button>
          ))}
        </div>
      </div>

      <TabBar />
    </div>
  );
}

export function TabBar() {
  const s = useStore();
  const items: { id: any; label: string; icon: string }[] = [
    { id: "dashboard", label: "Noche", icon: "◐" },
    { id: "timeline", label: "Línea", icon: "≡" },
    { id: "history", label: "Historia", icon: "◇" },
    { id: "settings", label: "Ajustes", icon: "⚙" },
  ];
  return (
    <div className="absolute bottom-0 left-0 right-0 z-30 px-4 pb-4 pt-2">
      <div className="glass-panel mx-auto flex items-center justify-around rounded-full px-2 py-2">
        {items.map((it) => {
          const active = s.screen === it.id;
          return (
            <button
              key={it.id}
              onClick={() => s.goto(it.id)}
              className="relative flex flex-1 flex-col items-center gap-0.5 px-2 py-1.5"
            >
              {active && (
                <motion.div
                  layoutId="tab-pill"
                  className="absolute inset-1 rounded-full"
                  style={{ background: "var(--accent-bg-strong)", border: "1px solid var(--accent-border)" }}
                  transition={{ type: "spring", stiffness: 320, damping: 30 }}
                />
              )}
              <span className={`relative text-[15px]`} style={{ color: active ? "var(--accent)" : "var(--ink-dim)" }}>{it.icon}</span>
              <span className={`relative text-[10px]`} style={{ color: active ? "var(--accent)" : "var(--ink-mute)" }}>{it.label}</span>
            </button>
          );
        })}
      </div>
    </div>
  );
}
