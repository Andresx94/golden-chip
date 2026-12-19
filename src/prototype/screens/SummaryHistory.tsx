import { motion } from "framer-motion";
import type { ReactNode } from "react";
import { useStore } from "../store";
import { LivingSky } from "../components/LivingSky";
import type { SkyPhase } from "../types";
import { TabBar } from "./Dashboard";
import {
  dateLabel,
  durationLabel,
  rhythmLabel,
  rhythmScore,
  skyPhaseFor,
  timeLabel,
  verdictFor,
} from "../logic";

const HISTORY_GRADIENTS: Record<SkyPhase, string> = {
  sunset: "linear-gradient(160deg, #e77a4a, #8a2f4f 60%, #2e1a4a)",
  lateNight: "linear-gradient(160deg, #1c274d, #0e1130 60%, #060810)",
  night: "linear-gradient(160deg, #1c274d, #131a3a 55%, #0B0B10)",
  blueHour: "linear-gradient(160deg, #3a5aa8, #25326e 55%, #1a1740)",
  goldenHour: "linear-gradient(160deg, #f6b352, #c9622f 55%, #4b1e34)",
  moonlight: "linear-gradient(160deg, #111a3a, #0d1330 55%, #050508)",
};

const INK = "#1a1108";
const INK_MUTE = "rgba(11,11,16,0.6)";

/** Resumen de la noche en curso, antes de cerrarla. */
export function SummaryScreen() {
  const s = useStore();
  const night = s.night;
  const score = night ? rhythmScore(night) : 100;
  const drinks = s.timeline.filter((e) => e.kind === "drink").length;

  const notes: string[] = [];
  if (s.foodCount > 0) notes.push("🌮 Comiste algo: eso ayudó a mantener el ritmo.");
  if (s.waterCount > 0)
    notes.push(
      `💧 ${s.waterCount} vaso${s.waterCount === 1 ? "" : "s"} de agua, silenciosamente heroico${s.waterCount === 1 ? "" : "s"}.`,
    );
  if (drinks > 0 && s.chipsSpent <= s.chipBudget) notes.push("🌙 Te quedaste dentro de tu plan.");
  if (s.chipsSpent > s.chipBudget) notes.push("🛌 Hoy toca agua, comida y buen descanso.");

  const close = () => {
    s.endNight();
    s.resetTo("choose");
  };

  return (
    <div className="absolute inset-0 flex flex-col">
      <LivingSky phase="goldenHour" />
      <div className="relative z-10 flex flex-1 flex-col overflow-y-auto no-scrollbar px-6 pt-6 pb-10">
        <button
          onClick={() => s.back()}
          className="self-start text-[13px]"
          style={{ color: "rgba(11,11,16,0.7)" }}
        >
          ‹ Seguir la noche
        </button>

        <div className="mt-4 text-[11px] uppercase tracking-[0.32em]" style={{ color: INK_MUTE }}>
          {night
            ? `Desde ${timeLabel(night.startedAt)} · ${durationLabel(s.now - night.startedAt)}`
            : "Tu noche"}
        </div>
        <h2 className="mt-1 font-display text-[40px] leading-[1.05]" style={{ color: INK }}>
          {verdictFor(s.chipsSpent, s.chipBudget)}
        </h2>

        <div className="mt-6 grid grid-cols-3 gap-3">
          {[
            { label: "Fichas", value: `${s.chipsSpent}/${s.chipBudget}` },
            { label: "Agua", value: `${s.waterCount}` },
            { label: "Bocados", value: `${s.foodCount}` },
          ].map((k, i) => (
            <motion.div
              key={k.label}
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: i * 0.08 }}
              className="rounded-2xl px-4 py-4"
              style={{ background: "rgba(255,255,255,0.35)", backdropFilter: "blur(20px)" }}
            >
              <div className="text-[11px]" style={{ color: INK_MUTE }}>
                {k.label}
              </div>
              <div className="font-display text-[28px]" style={{ color: INK }}>
                {k.value}
              </div>
            </motion.div>
          ))}
        </div>

        <div
          className="mt-6 rounded-[24px] p-5"
          style={{ background: "rgba(255,255,255,0.4)", backdropFilter: "blur(20px)" }}
        >
          <div className="text-[11px] uppercase tracking-[0.24em]" style={{ color: INK_MUTE }}>
            Ritmo
          </div>
          <div
            className="mt-3 h-2 w-full overflow-hidden rounded-full"
            style={{ background: "rgba(11,11,16,0.15)" }}
          >
            <motion.div
              initial={{ width: 0 }}
              animate={{ width: `${score}%` }}
              transition={{ duration: 1.4, ease: "easeOut" }}
              className="h-full rounded-full"
              style={{ background: "linear-gradient(90deg, #b8862f, #f6d98a)" }}
            />
          </div>
          <div className="mt-2 text-[12px]" style={{ color: "rgba(11,11,16,0.65)" }}>
            {score} · {rhythmLabel(score)}
          </div>
        </div>

        <div className="mt-5 space-y-2">
          {notes.map((n) => (
            <SoftRow key={n}>{n}</SoftRow>
          ))}
        </div>

        <div className="min-h-6 flex-1" />
        <motion.button
          whileTap={{ scale: 0.97 }}
          onClick={close}
          className="rounded-full py-4 text-center text-[15px] font-semibold"
          style={{ background: INK, color: "#f6d98a" }}
        >
          Cerrar la noche y guardarla
        </motion.button>
      </div>
    </div>
  );
}

function SoftRow({ children }: { children: ReactNode }) {
  return (
    <div
      className="rounded-2xl px-4 py-3 text-[13px]"
      style={{ background: "rgba(255,255,255,0.35)", color: INK }}
    >
      {children}
    </div>
  );
}

export function HistoryScreen() {
  const s = useStore();
  return (
    <div className="absolute inset-0 flex flex-col">
      <LivingSky phase={s.skyPhase} />
      <div className="relative z-10 flex flex-1 flex-col px-6 pt-6 pb-24">
        <div className="text-[11px] uppercase tracking-[0.32em] text-ink-mute">Memoria</div>
        <h2 className="font-display text-[32px] leading-tight">Noches como postales.</h2>

        <div className="mt-5 flex-1 space-y-4 overflow-auto no-scrollbar">
          {s.history.length === 0 && (
            <div className="glass-panel rounded-2xl px-4 py-4 text-[13px] text-ink-dim">
              Aquí aparecen las noches que cierres. Todo queda solo en este teléfono.
            </div>
          )}

          {s.history.map((h, i) => (
            <motion.div
              key={h.id}
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: Math.min(i, 8) * 0.05 }}
              className="relative flex w-full items-center gap-4 overflow-hidden rounded-[24px] p-4 text-left"
            >
              <div
                className="h-16 w-16 shrink-0 rounded-2xl"
                style={{ background: HISTORY_GRADIENTS[skyPhaseFor(new Date(h.startedAt))] }}
              />
              <div className="min-w-0">
                <div className="text-[11px] uppercase tracking-[0.24em] text-ink-mute">
                  {dateLabel(h.startedAt)} · {timeLabel(h.startedAt)}–{timeLabel(h.endedAt)}
                </div>
                <div className="truncate font-display text-[20px]">{h.verdict}</div>
                <div className="text-[12px] text-ink-mute">
                  {h.chips}/{h.budget} fichas · {h.water} agua · {h.food} bocado
                  {h.food === 1 ? "" : "s"}
                </div>
              </div>
            </motion.div>
          ))}

          {s.history.length > 0 && (
            <button
              onClick={() => {
                if (window.confirm("¿Borrar todas las noches guardadas? No se puede deshacer."))
                  s.clearHistory();
              }}
              className="w-full rounded-full py-3 text-center text-[12px] text-ink-mute"
              style={{ background: "rgba(255,255,255,0.04)" }}
            >
              Borrar historia
            </button>
          )}
        </div>
      </div>
      <TabBar />
    </div>
  );
}
