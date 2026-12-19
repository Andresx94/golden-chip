import { motion, AnimatePresence } from "framer-motion";
import { useStore } from "../store";
import { NightMeter } from "../components/NightMeter";
import { adviceFor, LEVELS, levelFor } from "../data";
import {
  CHIPS_PER_HOUR,
  chipsLabel,
  durationLabel,
  minutesToPace,
  nightCurve,
  peakChips,
  rhythmLabel,
  rhythmScore,
  timeLabel,
} from "../logic";
import { TabBar } from "./Dashboard";

/** "Mi noche": puntaje, logros y todo lo registrado, lo último arriba. */
export function TimelineScreen() {
  const s = useStore();
  const score = s.night ? rhythmScore(s.night, s.prefs.waterEvery) : null;
  const list = [...s.timeline].reverse();

  return (
    <div className="absolute inset-0 flex flex-col">
      <div className="relative z-10 flex flex-1 flex-col overflow-y-auto no-scrollbar px-5 pt-5 pb-28">
        <div className="text-[11px] uppercase tracking-[0.28em] text-ink-mute">Esta noche</div>
        <h2 className="font-display text-[30px] leading-tight">Mi noche</h2>

        {/* Puntaje y logros */}
        <div className="glass-panel mt-4 rounded-[22px] p-4">
          <div className="flex items-baseline justify-between">
            <span className="text-[11px] uppercase tracking-[0.2em] text-ink-mute">Ritmo</span>
            <span className="text-[13px] text-ink-dim">
              {score === null ? "Empieza a jugar" : `${score} · ${rhythmLabel(score)}`}
            </span>
          </div>
          <div className="mt-2 h-2 overflow-hidden rounded-full bg-white/10">
            <motion.div
              initial={false}
              animate={{ width: `${score ?? 0}%` }}
              transition={{ duration: 0.6, ease: "easeOut" }}
              className="h-full rounded-full"
              style={{ background: "linear-gradient(90deg, #b8862f, #f6d98a)" }}
            />
          </div>
          <div className="mt-4 grid grid-cols-2 gap-2">
            {s.badges.map((b) => (
              <div
                key={b.id}
                className="flex items-start gap-2 rounded-2xl px-3 py-2.5"
                style={{
                  background: b.earned ? "var(--accent-bg-strong)" : "rgba(255,255,255,0.03)",
                  border: `1px solid ${b.earned ? "var(--accent-border)" : "rgba(255,255,255,0.06)"}`,
                }}
              >
                <span
                  className="text-[18px]"
                  style={{
                    filter: b.earned ? undefined : "grayscale(1)",
                    opacity: b.earned ? 1 : 0.5,
                  }}
                >
                  {b.emoji}
                </span>
                <div className="min-w-0">
                  <div className="text-[12px] font-semibold">
                    {b.earned ? "✓ " : ""}
                    {b.label}
                  </div>
                  <div className="text-[11px] leading-snug text-ink-mute">{b.hint}</div>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Registros */}
        <div className="mt-5 text-[11px] uppercase tracking-[0.2em] text-ink-mute">
          Lo que anotaste
        </div>
        <div className="mt-2 space-y-2">
          {list.length === 0 && (
            <div className="glass-panel rounded-2xl px-4 py-4 text-[13px] text-ink-dim">
              Todavía no hay nada. Usa + Trago, + Agua o + Comida en la pestaña Noche.
            </div>
          )}
          <AnimatePresence initial={false}>
            {list.map((e) => (
              <motion.div
                key={e.id}
                layout
                initial={{ opacity: 0, y: -6 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, x: -20 }}
                transition={{ duration: 0.2 }}
                className="glass-panel flex items-center gap-3 rounded-2xl py-2.5 pl-4 pr-2"
              >
                <span className="text-[20px]">{e.emoji}</span>
                <div className="min-w-0 flex-1">
                  <div className="truncate text-[14px] font-medium">{e.label}</div>
                  <div className="text-[12px] text-ink-mute">
                    {timeLabel(e.at)}
                    {e.chipsUsed
                      ? ` · +${e.chipsUsed} ficha${e.chipsUsed === 1 ? "" : "s"}`
                      : e.kind === "water"
                        ? " · agua"
                        : ""}
                  </div>
                </div>
                <button
                  onClick={() => s.removeEvent(e.id)}
                  className="shrink-0 rounded-full px-3 py-2 text-[12px] text-ink-mute"
                  style={{ background: "rgba(255,255,255,0.05)" }}
                  aria-label={`Quitar ${e.label}`}
                >
                  Quitar
                </button>
              </motion.div>
            ))}
          </AnimatePresence>
        </div>
      </div>
      <TabBar />
    </div>
  );
}

/** "Cómo vas" en detalle: la curva de la noche y qué significa cada nivel. */
export function MoodScreen() {
  const s = useStore();
  const level = levelFor(s.activeChips);
  const curve = nightCurve(s.night, s.now, 24);
  const toPace = minutesToPace(s.activeChips);
  const peak = peakChips(s.timeline);

  return (
    <div className="absolute inset-0 flex flex-col">
      <div className="relative z-10 flex flex-1 flex-col overflow-y-auto no-scrollbar px-5 pt-5 pb-10">
        <button onClick={() => s.back()} className="self-start text-[13px] text-ink-mute">
          ‹ Atrás
        </button>

        <div className="mt-3 text-[11px] uppercase tracking-[0.28em] text-ink-mute">Cómo vas</div>
        <h2 className="mt-1 font-display text-[30px] leading-tight">
          {level.emoji} {level.label}
        </h2>
        <p className="mt-2 text-[14px] text-ink-dim">
          Llevas <b>{chipsLabel(s.activeChips)}</b> ficha{s.activeChips === 1 ? "" : "s"} encima.{" "}
          {adviceFor(s.activeChips)}
        </p>

        <NightMeter active={s.activeChips} className="mt-4" />

        <div className="mt-4 grid grid-cols-3 gap-2 text-center">
          <Stat label="Gastadas" value={`${s.chipsSpent}`} />
          <Stat label="Pico" value={chipsLabel(peak)} />
          <Stat
            label="A buen ritmo"
            value={toPace === 0 ? "Ya ✓" : durationLabel(toPace * 60_000)}
          />
        </div>

        <div className="glass-panel mt-4 rounded-[22px] p-4">
          <div className="text-[11px] uppercase tracking-[0.2em] text-ink-mute">
            Fichas encima en la noche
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
              const y1 = 96 - (1 / max) * 88;
              const pts = curve
                .map((v, i) => `${(i / (curve.length - 1)) * 300},${96 - (v / max) * 88}`)
                .join(" ");
              return (
                <>
                  <line
                    x1="0"
                    x2="300"
                    y1={y1}
                    y2={y1}
                    stroke="rgba(255,255,255,0.25)"
                    strokeDasharray="4 4"
                  />
                  <polygon points={`0,100 ${pts} 300,100`} fill="url(#curve)" />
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
          <div className="mt-1 text-[11px] text-ink-mute">
            La línea punteada es 1 ficha: el ritmo de 1 trago por hora.
          </div>
        </div>

        <div className="mt-4 space-y-1.5">
          {LEVELS.map((l) => (
            <div
              key={l.tag}
              className="flex items-center gap-3 rounded-xl px-3 py-2 text-[13px]"
              style={{
                background: l.tag === level.tag ? "var(--accent-bg-strong)" : "transparent",
              }}
            >
              <span className="h-2.5 w-2.5 shrink-0 rounded-full" style={{ background: l.color }} />
              <span className="w-12 shrink-0 text-ink-mute">{chipsLabel(l.min)}+</span>
              <span>
                {l.emoji} {l.label}
              </span>
            </div>
          ))}
        </div>

        <p className="mt-4 text-[11px] leading-relaxed text-ink-mute">
          Es un estimado para jugar: cada trago suma fichas y el cuerpo gasta {CHIPS_PER_HOUR} por
          hora. No es una medida médica ni sirve para saber si puedes manejar. Si tomaste, no
          manejes.
        </p>
      </div>
    </div>
  );
}

function Stat({ label, value }: { label: string; value: string }) {
  return (
    <div className="glass-panel rounded-2xl px-2 py-3">
      <div className="font-display text-[22px] leading-none">{value}</div>
      <div className="mt-1 text-[11px] text-ink-mute">{label}</div>
    </div>
  );
}
