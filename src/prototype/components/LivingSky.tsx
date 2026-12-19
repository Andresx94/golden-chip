import { AnimatePresence, motion } from "framer-motion";
import { memo, useMemo } from "react";
import type { SkyPhase } from "../types";
import type { Theme } from "../themes";
import { useStore } from "../store";

/**
 * El cielo de fondo. Hay uno solo para toda la app (en Prototype.tsx), así no se vuelve
 * a crear en cada pantalla. Todo lo que se mueve usa animaciones CSS de opacidad y
 * transform, que el teléfono hace en la GPU sin ocupar JavaScript.
 */

// En el teléfono (pantalla táctil) se usan menos partículas.
const IS_TOUCH =
  typeof window !== "undefined" && window.matchMedia?.("(pointer: coarse)").matches === true;
const PARTICLE_SHARE = IS_TOUCH ? 0.4 : 0.7;

export const LivingSky = memo(function LivingSky({ phase }: { phase: SkyPhase }) {
  const { theme } = useStore();
  const stops = theme.skyStops[phase];
  const speed = theme.ambient.speed;

  const showParticles =
    phase === "night" ||
    phase === "lateNight" ||
    phase === "moonlight" ||
    phase === "blueHour" ||
    theme.id === "neonNight" ||
    theme.id === "lounge";

  const showMoon =
    theme.moon.show &&
    (phase === "night" ||
      phase === "lateNight" ||
      phase === "moonlight" ||
      (theme.id === "moonlight" && phase !== "goldenHour"));

  return (
    <div className="pointer-events-none absolute inset-0 overflow-hidden" aria-hidden>
      {/* El degradado nuevo aparece encima del anterior: sin destellos oscuros. */}
      <AnimatePresence initial={false}>
        <motion.div
          key={theme.id + phase}
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0, transition: { delay: 0.9, duration: 0.1 } }}
          transition={{ duration: 0.9, ease: "easeInOut" }}
          className="absolute inset-0"
          style={{
            background: `linear-gradient(180deg, ${stops[0]} 0%, ${stops[1]} 35%, ${stops[2]} 68%, ${stops[3]} 100%)`,
          }}
        />
      </AnimatePresence>

      {/* Brillo suave que flota (un degradado radial: no hace falta blur). */}
      <div
        className="sky-anim sky-drift absolute -top-24 left-1/2 -ml-[190px] h-[380px] w-[380px] rounded-full"
        style={{
          background: `radial-gradient(circle, ${stops[0]}55 0%, transparent 70%)`,
          animationDuration: `${18 / speed}s`,
        }}
      />

      {theme.id === "neonNight" && (
        <div
          className="sky-anim sky-breathe absolute inset-x-0 bottom-1/3 h-40"
          style={{
            background:
              "radial-gradient(ellipse at 50% 100%, rgba(124,92,255,0.5), transparent 70%)",
            animationDuration: "6s",
          }}
        />
      )}

      {theme.id === "lounge" && (
        <div
          className="sky-anim sky-breathe absolute -bottom-16 right-6 h-64 w-64 rounded-full"
          style={{
            background: "radial-gradient(circle, rgba(214,177,94,0.38), transparent 70%)",
            animationDuration: "8s",
          }}
        />
      )}

      <AnimatePresence>
        {showMoon && (
          <motion.div
            key="moon"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 0.95, y: 0 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 1.2 }}
            className="absolute right-10 top-16 h-16 w-16 rounded-full"
            style={{ background: theme.moon.fill, boxShadow: theme.moon.glow }}
          />
        )}
      </AnimatePresence>

      {theme.id === "moonlight" && (
        <div
          className="sky-anim sky-breathe absolute inset-x-0 bottom-0 h-40"
          style={{
            background: "linear-gradient(0deg, rgba(200,215,240,0.18), transparent)",
            animationDuration: "12s",
          }}
        />
      )}

      {theme.city?.show && <City theme={theme} />}

      {showParticles && <Particles theme={theme} />}

      {(theme.id === "moonlight" || theme.id === "goldenHour") && showParticles && (
        <div
          className="sky-anim sky-shoot absolute left-[10%] top-[18%] h-[2px] w-24 rounded-full"
          style={{
            background: "linear-gradient(90deg, rgba(255,255,255,0), rgba(255,255,255,0.95))",
          }}
        />
      )}

      <div className="absolute inset-0" style={{ background: theme.vignette }} />
    </div>
  );
});

const Particles = memo(function Particles({ theme }: { theme: Theme }) {
  const { kind, speed, density } = theme.ambient;
  const particles = useMemo(
    () =>
      Array.from({ length: Math.round(density * PARTICLE_SHARE) }).map((_, i) => ({
        id: i,
        x: Math.random() * 100,
        y: Math.random() * 75,
        r: Math.random() * 1.2 + 0.3,
        d: (Math.random() * 4 + 2) / speed,
        delay: Math.random() * 6,
        hue: Math.random(),
      })),
    [density, speed],
  );

  const anim = kind === "embers" ? "sky-ember" : kind === "neonMotes" ? "sky-pulse" : "sky-twinkle";

  return (
    <div className="absolute inset-0">
      {particles.map((p) => {
        const color =
          kind === "neonMotes"
            ? p.hue > 0.5
              ? "#22D3EE"
              : "#B5A3FF"
            : kind === "embers"
              ? "#f6b352"
              : kind === "warmSpecks"
                ? "#f6d98a"
                : "#ffffff";
        return (
          <div
            key={p.id}
            className={`sky-anim ${anim} absolute rounded-full`}
            style={{
              left: `${p.x}%`,
              top: `${p.y}%`,
              width: p.r * 2,
              height: p.r * 2,
              background: color,
              boxShadow:
                kind === "neonMotes"
                  ? `0 0 6px ${color}`
                  : kind === "embers"
                    ? `0 0 4px ${color}`
                    : undefined,
              animationDuration: `${p.d}s`,
              animationDelay: `${p.delay}s`,
            }}
          />
        );
      })}
    </div>
  );
});

const City = memo(function City({ theme }: { theme: Theme }) {
  const color = theme.city!.color;
  const windows =
    theme.id === "neonNight"
      ? Array.from({ length: 30 }, (_, i) => ({
          x: 10 + i * 13,
          y: 30 + (i % 5) * 4,
          w: 1.5,
          h: 2,
          o: 0.6 + (i % 3) * 0.15,
        }))
      : theme.id === "lounge"
        ? Array.from({ length: 20 }, (_, i) => ({
            x: 15 + i * 19,
            y: 32 + (i % 4) * 3,
            w: 2,
            h: 2.5,
            o: 0.55,
          }))
        : theme.id === "goldenHour"
          ? Array.from({ length: 22 }, (_, i) => ({
              x: 12 + i * 17,
              y: 30 + (i % 4) * 4,
              w: 1.5,
              h: 2,
              o: 0.6,
            }))
          : [];
  return (
    <div className="absolute inset-x-0 bottom-24 h-16 opacity-70">
      <svg viewBox="0 0 400 60" preserveAspectRatio="none" className="h-full w-full">
        <path
          d="M0 60 L0 40 L20 40 L20 25 L35 25 L35 42 L55 42 L55 18 L70 18 L70 34 L90 34 L90 22 L110 22 L110 44 L130 44 L130 30 L150 30 L150 12 L170 12 L170 38 L195 38 L195 24 L215 24 L215 46 L240 46 L240 20 L260 20 L260 34 L285 34 L285 42 L310 42 L310 26 L335 26 L335 40 L360 40 L360 32 L385 32 L385 44 L400 44 L400 60 Z"
          fill="rgba(0,0,0,0.85)"
        />
        {windows.map((w, i) => (
          <rect key={i} x={w.x} y={w.y} width={w.w} height={w.h} fill={color} opacity={w.o} />
        ))}
      </svg>
    </div>
  );
});
