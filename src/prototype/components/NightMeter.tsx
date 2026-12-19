import { motion } from "framer-motion";
import { LEVELS } from "../data";
import { FULL_GLASS_CHIPS } from "../logic";

/**
 * Barra de "cómo vas": de Fresco a Torcido según las fichas encima.
 * Cada tramo tiene el color de su nivel; el punto marca dónde estás.
 */
export function NightMeter({ active, className = "" }: { active: number; className?: string }) {
  const max = FULL_GLASS_CHIPS;
  const pos = Math.min(1, active / max);
  return (
    <div className={className}>
      <div className="relative h-3">
        <div className="absolute inset-0 flex gap-[3px] overflow-hidden rounded-full">
          {LEVELS.map((l, i) => {
            const end = LEVELS[i + 1]?.min ?? max;
            return (
              <div
                key={l.tag}
                className="h-full"
                style={{
                  flexGrow: Math.max(0.3, Math.min(end, max) - l.min),
                  background: l.color,
                  opacity: active >= l.min ? 0.95 : 0.22,
                }}
              />
            );
          })}
        </div>
        <motion.div
          initial={false}
          animate={{ left: `${pos * 100}%` }}
          transition={{ type: "spring", stiffness: 120, damping: 18 }}
          className="absolute top-1/2 h-5 w-5 -translate-x-1/2 -translate-y-1/2 rounded-full"
          style={{
            background: "#fff",
            boxShadow: "0 0 0 3px rgba(0,0,0,0.35), 0 4px 10px rgba(0,0,0,0.4)",
          }}
        />
      </div>
      <div className="mt-1.5 flex justify-between text-[10px] text-ink-mute">
        <span>🥬 Fresco</span>
        <span>🎤 Prendido</span>
        <span>🌪️ Torcido</span>
      </div>
    </div>
  );
}
