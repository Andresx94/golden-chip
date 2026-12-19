import { motion } from "framer-motion";
import { useMemo, useRef, useState } from "react";
import { useStore } from "../store";
import { LivingSky } from "../components/LivingSky";
import { ActiveGlass } from "../components/ActiveGlass";
import { FOODS } from "../data";

export function WaterScreen() {
  const s = useStore();
  const [ripples, setRipples] = useState<number[]>([]);
  const [bubbles, setBubbles] = useState<{ id: number; x: number }[]>([]);
  const [added, setAdded] = useState(0);
  const seq = useRef(0);

  const tap = () => {
    const id = ++seq.current * 10;
    setRipples((r) => [...r, id]);
    setBubbles((b) => [
      ...b,
      { id, x: 40 + Math.random() * 20 },
      { id: id + 1, x: 55 + Math.random() * 20 },
      { id: id + 2, x: 30 + Math.random() * 20 },
    ]);
    s.addWater();
    s.vibrate(15);
    setAdded((n) => n + 1);
    setTimeout(() => setRipples((r) => r.filter((x) => x !== id)), 1400);
    setTimeout(() => setBubbles((b) => b.filter((x) => x.id < id || x.id > id + 2)), 1600);
  };

  return (
    <div className="absolute inset-0 flex flex-col">
      <LivingSky phase={s.skyPhase} />
      <div className="relative z-10 flex flex-1 flex-col px-6 pt-6 pb-10">
        <button onClick={() => s.back()} className="self-start text-[13px] text-ink-mute">
          ‹ Atrás
        </button>
        <div className="mt-4 text-[11px] uppercase tracking-[0.32em] text-ink-mute">Agua</div>
        <h2 className="mt-1 font-display text-[32px] leading-tight">
          Un poco de agua nunca sobra.
        </h2>

        <div className="relative mt-8 flex flex-1 items-center justify-center">
          <button
            onClick={tap}
            className="relative h-[260px] w-[220px]"
            aria-label="Sumar un vaso de agua"
          >
            {ripples.map((r) => (
              <motion.div
                key={r}
                initial={{ scale: 0.3, opacity: 0.6 }}
                animate={{ scale: 2.2, opacity: 0 }}
                transition={{ duration: 1.2, ease: "easeOut" }}
                className="absolute inset-0 m-auto h-40 w-40 rounded-full"
                style={{ border: "2px solid rgba(77,166,255,0.55)" }}
              />
            ))}
            <div className="absolute inset-0 flex items-center justify-center">
              <ActiveGlass level={0.7} width={150} height={200} hue="blue" />
            </div>
            {bubbles.map((b) => (
              <motion.div
                key={b.id}
                initial={{ y: 140, opacity: 0.9, scale: 0.6 }}
                animate={{ y: 20, opacity: 0, scale: 1 }}
                transition={{ duration: 1.4, ease: "easeOut" }}
                className="absolute h-2 w-2 rounded-full bg-white/70"
                style={{ left: `${b.x}%` }}
              />
            ))}
          </button>
        </div>

        <div className="mb-6 text-center text-[13px] text-ink-mute">
          {added > 0
            ? `Guardado · ${s.waterCount} vaso${s.waterCount === 1 ? "" : "s"} esta noche`
            : `Toca el vaso para sumar agua · ${s.waterCount} esta noche`}
        </div>
        <motion.button
          onClick={() => {
            if (added === 0) s.addWater();
            s.resetTo("dashboard");
          }}
          whileTap={{ scale: 0.97 }}
          className="rounded-full py-4 text-center text-[15px] font-semibold"
          style={{ background: "linear-gradient(180deg, #b6d9ff, #4DA6FF)", color: "#0B0B10" }}
        >
          {added === 0 ? "Sumar un vaso y volver" : "Volver a la noche"}
        </motion.button>
      </div>
    </div>
  );
}

export function FoodScreen() {
  const s = useStore();
  const [foodId, setFoodId] = useState(FOODS[1].id);
  const food = FOODS.find((f) => f.id === foodId) ?? FOODS[0];
  const flecks = useMemo(
    () =>
      Array.from({ length: 14 }).map((_, i) => ({
        id: i,
        x: Math.random() * 300 - 150,
        y: Math.random() * -260 - 40,
        r: Math.random() * 360,
        d: Math.random() * 0.4 + 0.6,
      })),
    [foodId],
  );

  return (
    <div className="absolute inset-0 flex flex-col">
      <LivingSky phase={s.skyPhase} />
      <div className="relative z-10 flex flex-1 flex-col px-6 pt-6 pb-10">
        <button onClick={() => s.back()} className="self-start text-[13px] text-ink-mute">
          ‹ Atrás
        </button>
        <div className="mt-4 text-[11px] uppercase tracking-[0.32em] text-ink-mute">
          Algo de comer
        </div>
        <h2 className="mt-1 font-display text-[32px] leading-tight">
          Un bocado sonaría legendario ahora.
        </h2>

        <div className="relative mt-8 flex flex-1 items-center justify-center">
          <motion.div
            key={foodId}
            initial={{ scale: 0.6, rotate: -8 }}
            animate={{ scale: 1, rotate: 0 }}
            transition={{ type: "spring", stiffness: 200, damping: 14 }}
            className="text-[140px]"
          >
            {food.emoji}
          </motion.div>
          {flecks.map((f) => (
            <motion.div
              key={`${foodId}-${f.id}`}
              initial={{ x: 0, y: 0, opacity: 0, rotate: 0 }}
              animate={{ x: f.x, y: f.y, opacity: [0, 1, 0], rotate: f.r }}
              transition={{ duration: 1.6 * f.d, ease: "easeOut", delay: 0.1 }}
              className="absolute h-2 w-2 rounded-sm"
              style={{ background: "linear-gradient(180deg, var(--btn-1), var(--btn-2))" }}
            />
          ))}
        </div>

        <div className="grid grid-cols-4 gap-2">
          {FOODS.map((f) => {
            const active = f.id === foodId;
            return (
              <button
                key={f.id}
                onClick={() => setFoodId(f.id)}
                className="rounded-2xl py-3 flex flex-col items-center gap-1"
                style={{
                  background: active
                    ? "linear-gradient(180deg, var(--accent-bg-strong), var(--accent-bg-soft))"
                    : "rgba(255,255,255,0.04)",
                  border: `1px solid ${active ? "var(--accent-border)" : "rgba(255,255,255,0.06)"}`,
                }}
              >
                <span className="text-[24px]">{f.emoji}</span>
                <span className="text-[11px] text-ink-mute">{f.label}</span>
              </button>
            );
          })}
        </div>

        <motion.button
          onClick={() => {
            s.addFood(food.label, food.emoji);
            s.vibrate(15);
            s.resetTo("dashboard");
          }}
          whileTap={{ scale: 0.97 }}
          className="btn-primary mt-5 rounded-full py-4 text-center text-[15px] font-semibold"
        >
          Registrar y mantener el ritmo
        </motion.button>
      </div>
    </div>
  );
}
