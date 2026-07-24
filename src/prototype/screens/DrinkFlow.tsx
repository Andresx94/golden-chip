import { motion } from "framer-motion";
import { useEffect, useState } from "react";
import { useStore, chipsForDrink } from "../store";
import { LivingSky } from "../components/LivingSky";
import { BottomSheet } from "../components/BottomSheet";
import { DRINKS, SIZES } from "../data";
import { GoldenChip } from "../components/GoldenChip";
import { ActiveGlass } from "../components/ActiveGlass";

export function AddDrinkSheet() {
  const s = useStore();
  return (
    <BottomSheet open onClose={() => s.back()} title="¿Qué vamos a tomar?">
      <div className="px-6 pt-1 pb-2 text-[13px] text-ink-mute">Elige un trago. Mantén presionado para detalles.</div>
      <div className="grid grid-cols-3 gap-3 px-5 pt-3">
        {DRINKS.map((d, i) => (
          <motion.button
            key={d.kind}
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: i * 0.05, duration: 0.4 }}
            whileTap={{ scale: 0.96 }}
            onClick={() => {
              s.setPending({ kind: d.kind, sizeId: "regular", chips: chipsForDrink(d.kind, 1) });
              s.goto("drinkDetails");
            }}
            className="rounded-2xl p-4 flex flex-col items-center gap-2"
            style={{
              background: "rgba(255,255,255,0.05)",
              border: "1px solid rgba(255,255,255,0.06)",
            }}
          >
            <span className="text-[28px]">{d.emoji}</span>
            <span className="text-[13px] font-medium">{d.label}</span>
            <span className="text-[11px] text-ink-mute">{d.chips} ficha{d.chips > 1 ? "s" : ""}</span>
          </motion.button>
        ))}
      </div>
    </BottomSheet>
  );
}

export function DrinkDetailsScreen() {
  const s = useStore();
  const pending = s.pending;
  const drink = DRINKS.find((d) => d.kind === pending?.kind) ?? DRINKS[0];
  const [sizeId, setSizeId] = useState(pending?.sizeId ?? "regular");
  const size = SIZES.find((sz) => sz.id === sizeId)!;
  const chips = chipsForDrink(drink.kind, size.mult);

  return (
    <div className="absolute inset-0 flex flex-col">
      <LivingSky phase={s.skyPhase} />
      <div className="relative z-10 flex flex-1 flex-col px-6 pt-6 pb-8">
        <button onClick={() => s.back()} className="text-[13px] text-ink-mute">‹ Atrás</button>
        <div className="mt-6 text-[11px] uppercase tracking-[0.32em] text-ink-mute">A tu medida</div>
        <h2 className="mt-1 font-display text-[34px] leading-tight">¿Una {drink.label.toLowerCase()}, entonces?</h2>

        <div className="mt-8 flex flex-1 items-center justify-center">
          <motion.div
            key={sizeId}
            initial={{ scale: 0.9, opacity: 0.6 }}
            animate={{ scale: 1 + (size.mult - 1) * 0.1, opacity: 1 }}
            transition={{ type: "spring", stiffness: 260, damping: 20 }}
            className="text-[120px]"
          >
            {drink.emoji}
          </motion.div>
        </div>

        <div className="grid grid-cols-3 gap-2">
          {SIZES.map((sz) => {
            const active = sz.id === sizeId;
            return (
              <motion.button
                key={sz.id}
                whileTap={{ scale: 0.96 }}
                onClick={() => setSizeId(sz.id)}
                className="rounded-2xl p-3 text-center"
                style={{
                  background: active
                    ? "linear-gradient(180deg, var(--accent-bg-strong), var(--accent-bg-soft))"
                    : "rgba(255,255,255,0.04)",
                  border: `1px solid ${active ? "var(--accent-border)" : "rgba(255,255,255,0.06)"}`,
                }}
              >
                <div className="text-[14px] font-medium">{sz.label}</div>
                <div className="text-[11px] text-ink-mute">{sz.detail}</div>
              </motion.button>
            );
          })}
        </div>

        <div className="mt-6 flex items-center justify-between rounded-2xl px-4 py-3" style={{ background: "rgba(255,255,255,0.04)" }}>
          <div className="text-[13px] text-ink-dim">Cuesta</div>
          <div className="flex items-center gap-2">
            {Array.from({ length: chips }).map((_, i) => (
              <GoldenChip key={i} size={22} />
            ))}
            <span className="font-display text-[20px]">{chips}</span>
          </div>
        </div>

        <motion.button
          whileTap={{ scale: 0.97 }}
          onClick={() => {
            s.setPending({ kind: drink.kind, sizeId, chips });
            s.goto("chipAnim");
          }}
          className="btn-primary mt-5 rounded-full py-4 text-center text-[15px] font-semibold"
        >
          Lanzar la ficha
        </motion.button>
      </div>
    </div>
  );
}

export function ChipCeremonyScreen() {
  const s = useStore();
  const pending = s.pending;
  const drink = DRINKS.find((d) => d.kind === pending?.kind) ?? DRINKS[0];
  const chips = pending?.chips ?? 1;

  useEffect(() => {
    const totalDuration = 1600;
    const t = setTimeout(() => {
      s.logDrink({
        id: `d${Date.now()}`,
        kind: "drink",
        label: `${drink.label} · ${SIZES.find((sz) => sz.id === pending?.sizeId)?.label ?? "Regular"}`,
        detail: "Ficha lanzada. Ritmo capturado.",
        emoji: drink.emoji,
        time: nowLabel(),
        chipsUsed: chips,
      });
      s.addGlassFill(0.18 * chips);
      s.setPending(null);
      s.goto("dashboard");
    }, totalDuration);
    return () => clearTimeout(t);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  return (
    <div className="absolute inset-0 flex flex-col">
      <LivingSky phase={s.skyPhase} />
      <div className="relative z-10 flex flex-1 flex-col items-center justify-center gap-10">
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          className="text-[12px] uppercase tracking-[0.32em] text-ink-mute"
        >
          La ceremonia
        </motion.div>

        <div className="relative h-[280px] w-[220px]">
          <div className="absolute bottom-0 left-1/2 -translate-x-1/2">
            <ActiveGlass level={Math.min(1, s.glassLevel + 0.18 * chips)} width={160} height={200} />
          </div>

          {Array.from({ length: chips }).map((_, i) => (
            <motion.div
              key={i}
              initial={{ y: -80, x: 0, rotate: 0, opacity: 0, scale: 0.6 }}
              animate={{
                y: [-80, -30, 60, 130],
                rotate: [0, 360, 640, 720],
                opacity: [0, 1, 1, 0.5],
                scale: [0.6, 1, 0.9, 0.5],
              }}
              transition={{ duration: 1.2, delay: i * 0.25, ease: [0.4, 0, 0.2, 1] }}
              className="absolute left-1/2 top-4 -translate-x-1/2"
            >
              <GoldenChip size={56} idle={false} />
            </motion.div>
          ))}
        </div>

        <motion.div
          initial={{ opacity: 0, y: 8 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.6, duration: 0.5 }}
          className="font-display text-[26px]"
        >
          Disfruta la {drink.label.toLowerCase()}.
        </motion.div>
      </div>
    </div>
  );
}

function nowLabel() {
  const d = new Date();
  return `${String(d.getHours()).padStart(2, "0")}:${String(d.getMinutes()).padStart(2, "0")}`;
}
