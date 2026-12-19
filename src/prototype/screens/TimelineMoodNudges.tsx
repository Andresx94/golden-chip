import { motion, AnimatePresence } from "framer-motion";
import { useStore } from "../store";
import { LivingSky } from "../components/LivingSky";
import { MoodPill } from "../components/MoodPill";
import { moodFor, NUDGES } from "../data";
import { nightCurve, timeLabel } from "../logic";
import { TabBar } from "./Dashboard";

export function TimelineScreen() {
  const s = useStore();
  return (
    <div className="absolute inset-0 flex flex-col">
      <LivingSky phase={s.skyPhase} />
      <div className="relative z-10 flex flex-1 flex-col px-6 pt-6 pb-24">
        <div className="text-[11px] uppercase tracking-[0.32em] text-ink-mute">Esta noche</div>
        <h2 className="font-display text-[32px] leading-tight">El ritmo hasta ahora.</h2>

        <div className="mt-6 flex-1 overflow-auto no-scrollbar">
          <div className="relative pl-8">
            <div
              className="absolute left-3 top-2 bottom-2 w-[1.5px]"
              style={{ background: "linear-gradient(180deg, var(--accent-border), transparent)" }}
            />
            {s.timeline.length === 0 && (
              <div className="glass-panel rounded-2xl px-4 py-4 text-[13px] text-ink-dim">
                Todavía no hay nada. Lo que registres aparece aquí con su hora.
              </div>
            )}
            <AnimatePresence initial={false}>
              {s.timeline.map((e, i) => (
                <motion.div
                  key={e.id}
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: i * 0.04, duration: 0.4 }}
                  className="relative mb-4"
                >
                  <div
                    className="absolute -left-[22px] top-3 h-3 w-3 rounded-full"
                    style={{
                      background:
                        e.kind === "drink"
                          ? "var(--accent)"
                          : e.kind === "water"
                            ? "var(--electric)"
                            : e.kind === "food"
                              ? "var(--amber)"
                              : "var(--ink)",
                      boxShadow: "0 0 12px var(--accent-border)",
                    }}
                  />
                  <div className="glass-panel rounded-2xl px-4 py-3">
                    <div className="flex items-center justify-between">
                      <div className="flex items-center gap-2">
                        <span className="text-[18px]">{e.emoji}</span>
                        <span className="text-[14px] font-medium">{e.label}</span>
                      </div>
                      <span className="flex items-center gap-2">
                        <span className="text-[11px] text-ink-mute">{timeLabel(e.at)}</span>
                        <button
                          onClick={() => {
                            if (window.confirm(`¿Quitar "${e.label}" de la noche?`))
                              s.removeEvent(e.id);
                          }}
                          className="-mr-1 rounded-full px-1.5 text-[14px] leading-none text-ink-mute"
                          aria-label={`Quitar ${e.label}`}
                        >
                          ×
                        </button>
                      </span>
                    </div>
                    {e.detail && <div className="mt-1 text-[12px] text-ink-mute">{e.detail}</div>}
                  </div>
                </motion.div>
              ))}
            </AnimatePresence>
          </div>
        </div>
      </div>
      <TabBar />
    </div>
  );
}

export function MoodScreen() {
  const s = useStore();
  const mood = moodFor(Math.ceil(s.activeChips));
  const curve = nightCurve(s.night, s.now);
  return (
    <div className="absolute inset-0 flex flex-col">
      <LivingSky phase={s.skyPhase} />
      <div className="relative z-10 flex flex-1 flex-col px-6 pt-6 pb-10">
        <button onClick={() => s.back()} className="text-[13px] text-ink-mute">
          ‹ Atrás
        </button>

        <div className="mt-4 text-[11px] uppercase tracking-[0.32em] text-ink-mute">Estado</div>
        <h2 className="mt-1 font-display text-[32px] leading-tight">{mood.label}.</h2>
        <div className="mt-3">
          <MoodPill emoji={mood.emoji} tag={mood.tag} />
        </div>

        <div className="glass-panel mt-6 rounded-[24px] p-5">
          <div className="text-[11px] uppercase tracking-[0.24em] text-ink-mute">
            La curva de la noche
          </div>
          <svg viewBox="0 0 300 100" className="mt-3 w-full">
            <defs>
              <linearGradient id="curve" x1="0" x2="0" y1="0" y2="1">
                <stop offset="0" stopColor="var(--accent)" stopOpacity="0.6" />
                <stop offset="1" stopColor="var(--accent)" stopOpacity="0" />
              </linearGradient>
            </defs>
            {(() => {
              const max = Math.max(4, ...curve);
              const pts = curve
                .map((v, i) => `${(i / (curve.length - 1)) * 300},${96 - (v / max) * 88}`)
                .join(" ");
              const area = `0,100 ${pts} 300,100`;
              return (
                <>
                  <polygon points={area} fill="url(#curve)" />
                  <polyline
                    points={pts}
                    fill="none"
                    stroke="var(--accent)"
                    strokeWidth="2"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  />
                </>
              );
            })()}
          </svg>
        </div>

        <div className="mt-5 space-y-2">
          <SuggestionRow emoji="💧" text="¿Qué tal un vaso de agua antes del siguiente?" />
          <SuggestionRow emoji="🌮" text="Un bocado caliente caería precioso ahora." />
          <SuggestionRow emoji="🌙" text="Baja el tempo — la noche premia la paciencia." />
        </div>
      </div>
    </div>
  );
}

function SuggestionRow({ emoji, text }: { emoji: string; text: string }) {
  return (
    <div
      className="flex items-center gap-3 rounded-2xl px-4 py-3"
      style={{ background: "rgba(255,255,255,0.04)", border: "1px solid rgba(255,255,255,0.06)" }}
    >
      <span className="text-[18px]">{emoji}</span>
      <span className="text-[13px] text-ink-dim">{text}</span>
    </div>
  );
}

export function NudgesScreen() {
  const s = useStore();
  return (
    <div className="absolute inset-0 flex flex-col">
      <LivingSky phase={s.skyPhase} />
      <div className="relative z-10 flex flex-1 flex-col px-6 pt-6 pb-10">
        <button onClick={() => s.back()} className="text-[13px] text-ink-mute">
          ‹ Atrás
        </button>
        <div className="mt-4 text-[11px] uppercase tracking-[0.32em] text-ink-mute">
          Avisos suaves
        </div>
        <h2 className="mt-1 font-display text-[32px] leading-tight">Nunca insisten.</h2>
        <p className="mt-2 text-[13px] text-ink-dim">
          Susurros conscientes del contexto — tiempo, ritmo, ánimo.
        </p>

        <div className="mt-6 space-y-3 overflow-auto no-scrollbar">
          {NUDGES.map((n, i) => (
            <motion.div
              key={n.id}
              initial={{ opacity: 0, x: -8 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: i * 0.05 }}
              className="flex items-start gap-3 rounded-2xl px-4 py-3"
              style={{
                background:
                  n.tone === "amber"
                    ? "linear-gradient(180deg, rgba(245,166,35,0.14), rgba(245,166,35,0.04))"
                    : "rgba(255,255,255,0.04)",
                border: `1px solid ${n.tone === "amber" ? "rgba(245,166,35,0.35)" : "rgba(255,255,255,0.06)"}`,
              }}
            >
              <span className="text-[20px]">{n.emoji}</span>
              <div className="min-w-0">
                <div className="text-[14px]">{n.text}</div>
                <div className="text-[11px] text-ink-mute mt-0.5">
                  {n.tone === "amber" ? "Advertencia amable" : "Susurro"}
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </div>
  );
}
