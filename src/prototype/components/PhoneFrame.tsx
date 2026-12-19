import type { ReactNode } from "react";
import { motion } from "framer-motion";
import { useStore } from "../store";
import { timeLabel } from "../logic";

/**
 * En el teléfono la app ocupa toda la pantalla.
 * En una pantalla grande (sm+) se dibuja dentro de un marco de teléfono.
 */
export function PhoneFrame({ children }: { children: ReactNode }) {
  const { themeId, prefs } = useStore();
  return (
    <div
      data-theme={themeId}
      className="min-h-[100dvh] w-full flex items-center justify-center sm:px-4 sm:py-10 transition-colors duration-700"
      style={{
        background:
          "radial-gradient(1200px 700px at 50% -10%, var(--frame-bg-1) 0%, var(--frame-bg-2) 55%, var(--frame-bg-3) 100%)",
      }}
    >
      <motion.div
        initial={{ opacity: 0, y: 20, scale: 0.98 }}
        animate={{ opacity: 1, y: 0, scale: 1 }}
        transition={{ duration: 0.4, ease: [0.16, 1, 0.3, 1] }}
        className="relative"
      >
        <div className="hidden sm:block absolute -inset-3 rounded-[64px] bg-gradient-to-b from-[#2b2b34] to-[#0a0a10] shadow-[0_60px_120px_-30px_rgba(0,0,0,0.9),0_0_0_1px_rgba(255,255,255,0.04)_inset]" />
        <div className="hidden sm:block absolute -inset-[6px] rounded-[60px] bg-black" />
        <div
          data-theme={themeId}
          className={`relative overflow-hidden text-ink prototype-root transition-colors duration-700 ${prefs.reduceMotion ? "reduce-motion" : ""}
            w-[100vw] h-[100dvh] rounded-none
            sm:w-[390px] sm:h-[844px] sm:rounded-[54px]
            sm:shadow-[inset_0_0_0_2px_rgba(255,255,255,0.06)]`}
          style={{ background: "var(--graphite)" }}
        >
          <div className="hidden sm:flex absolute top-2 left-1/2 -translate-x-1/2 z-50 h-[34px] w-[126px] rounded-full bg-black items-center justify-center">
            <div className="h-2 w-2 rounded-full bg-[#1a1a20]" />
          </div>
          {children}
        </div>
      </motion.div>
    </div>
  );
}

/** Barra de estado de adorno: solo en el marco de escritorio (el teléfono ya tiene la suya). */
export function StatusBar({ dark = false }: { dark?: boolean }) {
  const { now } = useStore();
  const color = dark ? "#0B0B10" : "var(--ink)";
  return (
    <div
      className="pointer-events-none absolute inset-x-0 top-0 z-40 hidden items-center justify-between px-8 pt-3 pb-1 text-[14px] font-semibold sm:flex"
      style={{ color }}
    >
      <span>{timeLabel(now)}</span>
      <span className="w-[126px]" />
      <span className="flex items-center gap-1">
        <svg width="18" height="10" viewBox="0 0 18 10" fill="none">
          <path
            d="M1 5c2-3 5-4 8-4s6 1 8 4"
            stroke="currentColor"
            strokeWidth="1.4"
            strokeLinecap="round"
          />
          <circle cx="9" cy="8" r="1.2" fill="currentColor" />
        </svg>
        <svg width="16" height="10" viewBox="0 0 16 10" fill="none">
          <rect
            x="0.5"
            y="0.5"
            width="13"
            height="9"
            rx="2.2"
            stroke="currentColor"
            opacity="0.7"
          />
          <rect x="2" y="2" width="10" height="6" rx="1" fill="currentColor" />
          <rect x="14" y="3.5" width="1.5" height="3" rx="0.6" fill="currentColor" opacity="0.7" />
        </svg>
      </span>
    </div>
  );
}
