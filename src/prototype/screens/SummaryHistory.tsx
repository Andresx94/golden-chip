import { motion } from "framer-motion";
import { useStore } from "../store";
import { LivingSky } from "../components/LivingSky";
import { HISTORY } from "../data";
import type { SkyPhase } from "../types";
import { TabBar } from "./Dashboard";

const HISTORY_GRADIENTS: Record<string, string> = {
  sunset: "linear-gradient(160deg, #e77a4a, #8a2f4f 60%, #2e1a4a)",
  lateNight: "linear-gradient(160deg, #1c274d, #0e1130 60%, #060810)",
  night: "linear-gradient(160deg, #1c274d, #131a3a 55%, #0B0B10)",
  blueHour: "linear-gradient(160deg, #3a5aa8, #25326e 55%, #1a1740)",
  goldenHour: "linear-gradient(160deg, #f6b352, #c9622f 55%, #4b1e34)",
  moonlight: "linear-gradient(160deg, #111a3a, #0d1330 55%, #050508)",
};

export function SummaryScreen() {
  const s = useStore();
  return (
    <div className="absolute inset-0 flex flex-col">
      <LivingSky phase="goldenHour" />
      <div className="relative z-10 flex flex-1 flex-col px-6 pt-6 pb-10">
        <button onClick={() => s.goto("dashboard")} className="text-[13px]" style={{ color: "rgba(11,11,16,0.7)" }}>‹ Inicio</button>

        <div className="mt-4 text-[11px] uppercase tracking-[0.32em]" style={{ color: "rgba(11,11,16,0.6)" }}>Esta mañana</div>
        <h2 className="mt-1 font-display text-[42px] leading-[1.05]" style={{ color: "#1a1108" }}>
          Una noche <br/>bellamente pausada.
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
              <div className="text-[11px]" style={{ color: "rgba(11,11,16,0.6)" }}>{k.label}</div>
              <div className="font-display text-[28px]" style={{ color: "#1a1108" }}>{k.value}</div>
            </motion.div>
          ))}
        </div>

        <div className="mt-6 rounded-[24px] p-5" style={{ background: "rgba(255,255,255,0.4)", backdropFilter: "blur(20px)" }}>
          <div className="text-[11px] uppercase tracking-[0.24em]" style={{ color: "rgba(11,11,16,0.6)" }}>Ritmo</div>
          <div className="mt-2 font-display text-[22px] leading-tight" style={{ color: "#1a1108" }}>Supiste escuchar la noche.</div>
          <div className="mt-3 h-2 w-full overflow-hidden rounded-full" style={{ background: "rgba(11,11,16,0.15)" }}>
            <motion.div initial={{ width: 0 }} animate={{ width: "82%" }} transition={{ duration: 1.4, ease: "easeOut" }} className="h-full rounded-full" style={{ background: "linear-gradient(90deg, #b8862f, #f6d98a)" }} />
          </div>
          <div className="mt-2 text-[12px]" style={{ color: "rgba(11,11,16,0.65)" }}>82 · en sintonía</div>
        </div>

        <div className="mt-5 space-y-2">
          <SoftRow color="#1a1108">🌮 Un taco bien cronometrado mantuvo el ritmo.</SoftRow>
          <SoftRow color="#1a1108">💧 Dos vasos de agua — silenciosamente heroicos.</SoftRow>
          <SoftRow color="#1a1108">🌙 Bajaste el tempo en el momento perfecto.</SoftRow>
        </div>

        <div className="flex-1" />
        <motion.button
          whileTap={{ scale: 0.97 }}
          onClick={() => s.goto("history")}
          className="rounded-full py-4 text-center text-[15px] font-semibold"
          style={{ background: "#1a1108", color: "#f6d98a" }}
        >
          Guardar en memoria
        </motion.button>
      </div>
    </div>
  );
}

function SoftRow({ children, color }: { children: React.ReactNode; color: string }) {
  return (
    <div className="rounded-2xl px-4 py-3 text-[13px]" style={{ background: "rgba(255,255,255,0.35)", color }}>{children}</div>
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
          <motion.button
            onClick={() => s.goto("summary")}
            whileTap={{ scale: 0.98 }}
            className="relative block w-full overflow-hidden rounded-[28px] text-left"
            style={{ background: HISTORY_GRADIENTS.goldenHour, height: 180 }}
          >
            <div className="absolute inset-0" style={{ background: "radial-gradient(ellipse at 30% 20%, rgba(255,255,255,0.25), transparent 60%)" }} />
            <div className="absolute inset-0 flex flex-col justify-end p-5">
              <div className="text-[11px] uppercase tracking-[0.24em]" style={{ color: "rgba(11,11,16,0.6)" }}>Anoche</div>
              <div className="font-display text-[26px]" style={{ color: "#1a1108" }}>Una noche bellamente pausada.</div>
              <div className="mt-1 text-[12px]" style={{ color: "rgba(11,11,16,0.7)" }}>Toca para abrir el resumen</div>
            </div>
          </motion.button>

          {HISTORY.map((h, i) => (
            <motion.button
              key={h.id}
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: i * 0.06 }}
              className="relative flex w-full items-center gap-4 overflow-hidden rounded-[24px] p-4 text-left"
            >
              <div className="h-16 w-16 shrink-0 rounded-2xl" style={{ background: HISTORY_GRADIENTS[h.phase as SkyPhase] }} />
              <div className="min-w-0">
                <div className="text-[11px] uppercase tracking-[0.24em] text-ink-mute">{h.date}</div>
                <div className="truncate font-display text-[20px]">{h.title}</div>
                <div className="text-[12px] text-ink-mute">{h.chips} fichas · {h.verdict}</div>
              </div>
            </motion.button>
          ))}
        </div>
      </div>
      <TabBar />
    </div>
  );
}
