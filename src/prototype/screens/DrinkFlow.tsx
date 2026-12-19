import { motion } from "framer-motion";
import { useEffect, useState } from "react";
import { useStore, chipsForDrink } from "../store";
import { BottomSheet } from "../components/BottomSheet";
import { DRINKS, FOODS, SIZES } from "../data";
import { glassLevelFor } from "../logic";
import { GoldenChip } from "../components/GoldenChip";
import { ActiveGlass } from "../components/ActiveGlass";

/** Hoja "+ Trago": eliges tamaño y tocas el trago. Se guarda en ese momento. */
export function AddDrinkSheet() {
  const s = useStore();
  const [sizeId, setSizeId] = useState("regular");
  const size = SIZES.find((sz) => sz.id === sizeId) ?? SIZES[0];
  const remaining = s.chipBudget - s.chipsSpent;

  const pick = (kind: (typeof DRINKS)[number]["kind"]) => {
    const p = { kind, sizeId, chips: chipsForDrink(kind, size.mult) };
    s.addDrink(p);
    s.setPending(p);
    s.vibrate([20, 60, 30]);
    s.goto("chipAnim");
  };

  return (
    <BottomSheet open onClose={() => s.back()} title="¿Qué vas a tomar?">
      <div className="px-6 text-[13px] text-ink-mute">
        {remaining > 0
          ? `Te quedan ${remaining} ficha${remaining === 1 ? "" : "s"} de tu plan.`
          : "Ya usaste las fichas de tu plan. Igual puedes anotarlo."}
      </div>

      {s.waterOwed > 0 && (
        <button
          onClick={() => s.addWater()}
          className="mx-5 mt-3 flex w-[calc(100%-2.5rem)] items-center gap-3 rounded-2xl px-4 py-3 text-left"
          style={{ background: "rgba(77,166,255,0.12)", border: "1px solid rgba(77,166,255,0.4)" }}
        >
          <span className="text-[20px]">💧</span>
          <span className="flex-1 text-[13px]">Te toca un agua. ¿La anotas primero?</span>
          <span className="text-[13px] font-semibold" style={{ color: "#8cc4ff" }}>
            + Agua
          </span>
        </button>
      )}

      {/* Tamaño */}
      <div className="mx-5 mt-4 grid grid-cols-3 gap-1 rounded-full bg-white/5 p-1">
        {SIZES.map((sz) => {
          const active = sz.id === sizeId;
          return (
            <button
              key={sz.id}
              onClick={() => setSizeId(sz.id)}
              className="rounded-full py-2 text-[13px]"
              style={{
                background: active ? "var(--accent-bg-strong)" : "transparent",
                color: active ? "var(--accent)" : "var(--ink-dim)",
                fontWeight: active ? 600 : 400,
              }}
            >
              {sz.label}
              {sz.mult !== 1 && <span className="text-[11px] opacity-70"> ×{sz.mult}</span>}
            </button>
          );
        })}
      </div>

      {/* Tragos: un toque y listo */}
      <div className="grid grid-cols-4 gap-2 px-5 pt-3">
        {DRINKS.map((d, i) => {
          const chips = chipsForDrink(d.kind, size.mult);
          return (
            <motion.button
              key={d.kind}
              initial={{ opacity: 0, y: 8 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: i * 0.02, duration: 0.2 }}
              whileTap={{ scale: 0.94 }}
              onClick={() => pick(d.kind)}
              className="flex flex-col items-center gap-1 rounded-2xl px-1 py-3"
              style={{
                background: "rgba(255,255,255,0.05)",
                border: "1px solid rgba(255,255,255,0.06)",
              }}
            >
              <span className="text-[26px] leading-none">{d.emoji}</span>
              <span className="text-[12px] font-medium leading-tight">{d.label}</span>
              <span className="flex items-center gap-1 text-[11px] text-ink-mute">
                <GoldenChip size={12} idle={false} />
                {chips}
              </span>
            </motion.button>
          );
        })}
      </div>
      <div className="px-6 pt-3 text-center text-[11px] text-ink-mute">
        1 ficha ≈ 1 cerveza, 1 copa de vino o 1 shot
      </div>
    </BottomSheet>
  );
}

/** Hoja "+ Comida": un toque y listo. */
export function FoodSheet() {
  const s = useStore();
  return (
    <BottomSheet open onClose={() => s.back()} title="¿Qué comiste?">
      <div className="px-6 text-[13px] text-ink-mute">
        Comer algo ayuda a que el cuerpo lleve mejor la noche.
      </div>
      <div className="grid grid-cols-4 gap-2 px-5 pt-4">
        {FOODS.map((f) => (
          <motion.button
            key={f.id}
            whileTap={{ scale: 0.94 }}
            onClick={() => {
              s.addFood(f.label, f.emoji);
              s.vibrate(15);
              s.back();
            }}
            className="flex flex-col items-center gap-1 rounded-2xl py-3"
            style={{
              background: "rgba(255,255,255,0.05)",
              border: "1px solid rgba(255,255,255,0.06)",
            }}
          >
            <span className="text-[28px]">{f.emoji}</span>
            <span className="text-[11px] text-ink-dim">{f.label}</span>
          </motion.button>
        ))}
      </div>
    </BottomSheet>
  );
}

/** La ficha cae al vaso (menos de un segundo). Tocar la pantalla la salta. */
export function ChipCeremonyScreen() {
  const s = useStore();
  const pending = s.pending;
  const drink = DRINKS.find((d) => d.kind === pending?.kind) ?? DRINKS[0];
  const chips = Math.min(3, pending?.chips ?? 1);
  const { setPending, resetTo } = s;

  const done = () => {
    setPending(null);
    resetTo("dashboard");
  };

  // El trago ya está guardado: esto es solo la animación.
  useEffect(() => {
    if (!pending) {
      resetTo("dashboard");
      return;
    }
    const t = setTimeout(() => {
      setPending(null);
      resetTo("dashboard");
    }, 1000);
    return () => clearTimeout(t);
  }, [pending, setPending, resetTo]);

  return (
    <button
      onClick={done}
      className="absolute inset-0 flex flex-col items-center justify-center gap-8"
      aria-label="Volver a la noche"
    >
      <div className="relative h-[240px] w-[200px]">
        <div className="absolute bottom-0 left-1/2 -translate-x-1/2">
          <ActiveGlass level={glassLevelFor(s.activeChips)} width={150} height={190} />
        </div>
        {Array.from({ length: chips }).map((_, i) => (
          <motion.div
            key={i}
            initial={{ y: -60, rotate: 0, opacity: 0, scale: 0.7 }}
            animate={{ y: [-60, 40, 110], rotate: [0, 300, 540], opacity: [0, 1, 0], scale: 0.9 }}
            transition={{ duration: 0.7, delay: i * 0.12, ease: [0.4, 0, 0.2, 1] }}
            className="absolute left-1/2 top-2 -ml-6"
          >
            <GoldenChip size={48} idle={false} />
          </motion.div>
        ))}
      </div>
      <motion.div
        initial={{ opacity: 0, y: 6 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.15, duration: 0.3 }}
        className="text-center"
      >
        <div className="font-display text-[28px]">
          {drink.emoji} Disfruta tu {drink.label.toLowerCase()}
        </div>
        <div className="mt-1 text-[13px] text-ink-mute">
          +{pending?.chips ?? 1} ficha{(pending?.chips ?? 1) === 1 ? "" : "s"} · toca para seguir
        </div>
      </motion.div>
    </button>
  );
}
