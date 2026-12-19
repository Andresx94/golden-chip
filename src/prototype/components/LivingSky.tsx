import { motion } from "framer-motion";
import { useMemo } from "react";
import type { SkyPhase } from "../types";
import { useStore } from "../store";

export function LivingSky({ phase }: { phase: SkyPhase }) {
  const { theme } = useStore();
  const stops = theme.skyStops[phase];
  const density = theme.ambient.density;
  const speed = theme.ambient.speed;

  const particles = useMemo(
    () =>
      Array.from({ length: density }).map((_, i) => ({
        id: i,
        x: Math.random() * 100,
        y: Math.random() * 75,
        r: Math.random() * 1.2 + 0.3,
        d: (Math.random() * 4 + 2) / speed,
        delay: Math.random() * 6,
        hue: Math.random(),
      })),
    [density, speed, theme.id],
  );

  const showParticles =
    phase === "night" ||
    phase === "lateNight" ||
    phase === "moonlight" ||
    phase === "blueHour" ||
    theme.id === "neonNight" ||
    theme.id === "lounge";

  return (
    <div className="absolute inset-0 overflow-hidden pointer-events-none">
      <motion.div
        key={theme.id + phase + "-bg"}
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 1.4, ease: "easeInOut" }}
        className="absolute inset-0"
        style={{
          background: `linear-gradient(180deg, ${stops[0]} 0%, ${stops[1]} 35%, ${stops[2]} 68%, ${stops[3]} 100%)`,
        }}
      />

      {/* soft drifting glow */}
      <motion.div
        className="absolute -top-24 left-1/2 h-[380px] w-[380px] -translate-x-1/2 rounded-full blur-3xl"
        style={{ background: `radial-gradient(circle, ${stops[0]}66 0%, transparent 70%)` }}
        animate={{ x: ["-55%", "-45%", "-55%"], scale: [1, 1.08, 1] }}
        transition={{ duration: 18 / speed, repeat: Infinity, ease: "easeInOut" }}
      />

      {/* neon horizon glow */}
      {theme.id === "neonNight" && (
        <motion.div
          className="absolute inset-x-0 bottom-1/3 h-40 blur-2xl"
          style={{
            background:
              "radial-gradient(ellipse at 50% 100%, rgba(124,92,255,0.55), transparent 70%)",
          }}
          animate={{ opacity: [0.55, 0.85, 0.55] }}
          transition={{ duration: 6, repeat: Infinity, ease: "easeInOut" }}
        />
      )}

      {/* lounge warm interior lamp */}
      {theme.id === "lounge" && (
        <motion.div
          className="absolute -bottom-16 right-6 h-64 w-64 rounded-full blur-3xl"
          style={{ background: "radial-gradient(circle, rgba(214,177,94,0.42), transparent 70%)" }}
          animate={{ opacity: [0.55, 0.75, 0.55] }}
          transition={{ duration: 8, repeat: Infinity, ease: "easeInOut" }}
        />
      )}

      {/* moon */}
      {theme.moon.show &&
        (phase === "night" ||
          phase === "lateNight" ||
          phase === "moonlight" ||
          (theme.id === "moonlight" && phase !== "goldenHour")) && (
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 0.95, y: 0 }}
            transition={{ duration: 2 }}
            className="absolute top-16 right-10 h-16 w-16 rounded-full"
            style={{ background: theme.moon.fill, boxShadow: theme.moon.glow }}
          />
        )}

      {/* light fog for moonlight theme */}
      {theme.id === "moonlight" && (
        <motion.div
          className="absolute inset-x-0 bottom-0 h-40"
          style={{ background: "linear-gradient(0deg, rgba(200,215,240,0.18), transparent)" }}
          animate={{ opacity: [0.5, 0.75, 0.5] }}
          transition={{ duration: 12, repeat: Infinity, ease: "easeInOut" }}
        />
      )}

      {/* city silhouette */}
      {theme.city?.show && (
        <div className="absolute inset-x-0 bottom-24 h-16 opacity-70">
          <svg viewBox="0 0 400 60" preserveAspectRatio="none" className="h-full w-full">
            <path
              d="M0 60 L0 40 L20 40 L20 25 L35 25 L35 42 L55 42 L55 18 L70 18 L70 34 L90 34 L90 22 L110 22 L110 44 L130 44 L130 30 L150 30 L150 12 L170 12 L170 38 L195 38 L195 24 L215 24 L215 46 L240 46 L240 20 L260 20 L260 34 L285 34 L285 42 L310 42 L310 26 L335 26 L335 40 L360 40 L360 32 L385 32 L385 44 L400 44 L400 60 Z"
              fill="rgba(0,0,0,0.85)"
            />
            {/* windows */}
            {theme.id === "neonNight" &&
              Array.from({ length: 30 }).map((_, i) => (
                <rect
                  key={i}
                  x={10 + i * 13}
                  y={30 + (i % 5) * 4}
                  width="1.5"
                  height="2"
                  fill={theme.city!.color}
                  opacity={0.6 + (i % 3) * 0.15}
                />
              ))}
            {theme.id === "lounge" &&
              Array.from({ length: 20 }).map((_, i) => (
                <rect
                  key={i}
                  x={15 + i * 19}
                  y={32 + (i % 4) * 3}
                  width="2"
                  height="2.5"
                  fill={theme.city!.color}
                  opacity={0.55}
                />
              ))}
            {theme.id === "goldenHour" &&
              Array.from({ length: 22 }).map((_, i) => (
                <rect
                  key={i}
                  x={12 + i * 17}
                  y={30 + (i % 4) * 4}
                  width="1.5"
                  height="2"
                  fill={theme.city!.color}
                  opacity={0.6}
                />
              ))}
          </svg>
        </div>
      )}

      {/* particles */}
      {showParticles && (
        <div className="absolute inset-0">
          {particles.map((s) => {
            const isNeon = theme.ambient.kind === "neonMotes";
            const isEmber = theme.ambient.kind === "embers";
            const isWarm = theme.ambient.kind === "warmSpecks";
            const color = isNeon
              ? s.hue > 0.5
                ? "#22D3EE"
                : "#B5A3FF"
              : isEmber
                ? "#f6b352"
                : isWarm
                  ? "#f6d98a"
                  : "#ffffff";
            return (
              <motion.div
                key={s.id}
                className="absolute rounded-full"
                style={{
                  left: `${s.x}%`,
                  top: `${s.y}%`,
                  width: s.r * 2,
                  height: s.r * 2,
                  background: color,
                  boxShadow: isNeon ? `0 0 6px ${color}` : isEmber ? `0 0 4px ${color}` : "none",
                }}
                initial={{ opacity: 0 }}
                animate={
                  isEmber
                    ? { opacity: [0, 0.9, 0], y: [0, -30] }
                    : isNeon
                      ? { opacity: [0.2, 1, 0.2], scale: [1, 1.3, 1] }
                      : { opacity: [0, 0.9, 0.4, 0.9] }
                }
                transition={{ duration: s.d, delay: s.delay, repeat: Infinity, ease: "easeInOut" }}
              />
            );
          })}
        </div>
      )}

      {/* shooting star only for moonlight/goldenHour */}
      {(theme.id === "moonlight" || theme.id === "goldenHour") && showParticles && (
        <motion.div
          key={"shoot-" + theme.id + phase}
          className="absolute h-[2px] w-24 rounded-full"
          style={{
            top: "18%",
            left: "10%",
            background: "linear-gradient(90deg, rgba(255,255,255,0), rgba(255,255,255,0.95))",
            filter: "blur(0.4px)",
          }}
          initial={{ x: -80, y: -20, opacity: 0, rotate: 18 }}
          animate={{ x: [-80, 320], y: [-20, 80], opacity: [0, 1, 0] }}
          transition={{
            duration: 1.6,
            delay: 6,
            repeat: Infinity,
            repeatDelay: 22,
            ease: "easeOut",
          }}
        />
      )}

      {/* vignette */}
      <div className="absolute inset-0" style={{ background: theme.vignette }} />
    </div>
  );
}
