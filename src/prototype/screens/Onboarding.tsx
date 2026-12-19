import { AnimatePresence, motion } from "framer-motion";
import { useEffect, useState } from "react";
import { useStore } from "../store";
import { BUDGET_LABELS, BUDGET_OPTIONS, GUIDE } from "../data";
import { GoldenChip } from "../components/GoldenChip";

export function SplashScreen() {
  const { resetTo } = useStore();
  useEffect(() => {
    const t = setTimeout(() => resetTo("welcome"), 2800);
    return () => clearTimeout(t);
  }, [resetTo]);

  return (
    <div className="absolute inset-0 flex flex-col items-center justify-center">
      <motion.div
        initial={{ scale: 0.6, rotate: -140, opacity: 0 }}
        animate={{ scale: 1, rotate: 0, opacity: 1 }}
        transition={{ duration: 1.2, ease: [0.16, 1, 0.3, 1] }}
        className="relative z-10"
      >
        <GoldenChip size={120} label="GC" idle={false} />
      </motion.div>
      <motion.div
        initial={{ opacity: 0, y: 12 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.8, duration: 0.9 }}
        className="relative z-10 mt-8 font-display text-[34px] leading-none"
      >
        Golden Chip
      </motion.div>
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 0.7 }}
        transition={{ delay: 1.4, duration: 0.8 }}
        className="relative z-10 mt-3 text-[13px] tracking-[0.28em] uppercase text-ink-mute"
      >
        La noche comienza
      </motion.div>
    </div>
  );
}

export function WelcomeScreen() {
  const { resetTo, setOnboarded } = useStore();
  const start = () => {
    setOnboarded();
    resetTo("guide");
  };
  const lines = ["Juega tus fichas.", "Cuida el ritmo."];
  return (
    <div className="absolute inset-0 flex flex-col">
      <div className="relative z-10 flex flex-1 flex-col justify-end px-8 pb-14">
        <div className="mb-3 text-[12px] uppercase tracking-[0.32em] text-ink-mute">
          Una promesa serena
        </div>
        <h1 className="font-display text-[44px] leading-[1.05] text-ink">
          {lines.map((l, i) => (
            <motion.span
              key={i}
              initial={{ opacity: 0, y: 14 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.2 + i * 0.35, duration: 0.9, ease: [0.16, 1, 0.3, 1] }}
              className="block"
            >
              {l}
            </motion.span>
          ))}
        </h1>
        <motion.p
          initial={{ opacity: 0 }}
          animate={{ opacity: 0.75 }}
          transition={{ delay: 1.1, duration: 0.9 }}
          className="mt-5 max-w-[300px] text-[15px] leading-relaxed text-ink-dim"
        >
          Cada trago cuesta fichas, tu cuerpo las va gastando con el tiempo y la app te dice cómo
          vas. Con humor y sin juicios.
        </motion.p>
        <motion.button
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 1.5, duration: 0.6 }}
          onClick={start}
          className="btn-primary mt-10 rounded-full py-4 text-center text-[15px] font-semibold"
          whileTap={{ scale: 0.97 }}
        >
          Comenzar la noche
        </motion.button>
      </div>
    </div>
  );
}

/** "Cómo se juega": cuatro tarjetas. Sale después de la bienvenida y con el botón "?". */
export function GuideScreen() {
  const { resetTo, back, night } = useStore();
  const [i, setI] = useState(0);
  const card = GUIDE[i];
  const last = i === GUIDE.length - 1;
  const finish = () => (night ? back() : resetTo("choose"));

  return (
    <div className="absolute inset-0 flex flex-col">
      <div className="relative z-10 flex flex-1 flex-col px-7 pt-8 pb-10">
        <div className="flex h-10 items-center justify-between">
          {i > 0 ? (
            <button onClick={() => setI(i - 1)} className="text-[13px] text-ink-mute">
              ‹ Anterior
            </button>
          ) : night ? (
            <button onClick={back} className="text-[13px] text-ink-mute">
              ‹ Atrás
            </button>
          ) : (
            <span />
          )}
          <button onClick={finish} className="text-[13px] text-ink-mute">
            Saltar
          </button>
        </div>
        <div className="text-[12px] uppercase tracking-[0.32em] text-ink-mute">Cómo se juega</div>

        <div className="flex flex-1 items-center">
          <AnimatePresence mode="wait">
            <motion.div
              key={i}
              initial={{ opacity: 0, x: 24 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: -24 }}
              transition={{ duration: 0.2 }}
            >
              {card.emoji === "chip" ? (
                <GoldenChip size={72} idle={false} />
              ) : (
                <div className="text-[72px] leading-none">{card.emoji}</div>
              )}
              <h2 className="mt-5 font-display text-[36px] leading-[1.05]">{card.title}</h2>
              <p className="mt-4 text-[16px] leading-relaxed text-ink-dim">{card.text}</p>
            </motion.div>
          </AnimatePresence>
        </div>

        <div className="mb-6 flex justify-center gap-2">
          {GUIDE.map((g, k) => (
            <button
              key={g.title}
              onClick={() => setI(k)}
              aria-label={`Tarjeta ${k + 1}`}
              className="h-2 rounded-full transition-all"
              style={{
                width: k === i ? 22 : 8,
                background: k === i ? "var(--accent)" : "rgba(255,255,255,0.2)",
              }}
            />
          ))}
        </div>
        <motion.button
          onClick={() => (last ? finish() : setI(i + 1))}
          whileTap={{ scale: 0.97 }}
          className="btn-primary rounded-full py-4 text-center text-[15px] font-semibold"
        >
          {last ? (night ? "Entendido" : "Elegir mis fichas") : "Siguiente"}
        </motion.button>
      </div>
    </div>
  );
}

export function ChooseNightScreen() {
  const { resetTo, back, chipBudget, setBudget, startNight, night } = useStore();
  const options = BUDGET_OPTIONS;
  const labels = BUDGET_LABELS;
  const confirm = () => {
    startNight();
    resetTo("dashboard");
  };
  return (
    <div className="absolute inset-0 flex flex-col">
      <div className="relative z-10 flex flex-1 flex-col px-7 pt-10 pb-10">
        <div className="h-14">
          {night && (
            <button onClick={back} className="text-[13px] text-ink-mute">
              ‹ Atrás
            </button>
          )}
        </div>
        <div className="text-[12px] uppercase tracking-[0.32em] text-ink-mute">Elige tu noche</div>
        <h2 className="mt-2 font-display text-[36px] leading-tight">¿Cuántas fichas hoy?</h2>
        <p className="mt-3 max-w-[300px] text-[14px] leading-relaxed text-ink-dim">
          Es tu plan para la noche. 1 ficha ≈ 1 cerveza, 1 copa de vino o 1 shot. Puedes cambiarlo
          cuando quieras.
        </p>

        <div className="mt-8 grid grid-cols-2 gap-3">
          {options.map((n, i) => {
            const active = n === chipBudget;
            return (
              <motion.button
                key={n}
                initial={{ opacity: 0, y: 12 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: i * 0.06, duration: 0.5 }}
                onClick={() => setBudget(n)}
                whileTap={{ scale: 0.97 }}
                className="relative overflow-hidden rounded-[24px] p-5 text-left"
                style={{
                  background: active
                    ? "linear-gradient(180deg, var(--accent-bg-strong), var(--accent-bg-soft))"
                    : "linear-gradient(180deg, rgba(255,255,255,0.06), rgba(255,255,255,0.02))",
                  border: `1px solid ${active ? "var(--accent-border)" : "rgba(255,255,255,0.08)"}`,
                }}
              >
                <div className="flex items-center gap-1">
                  {Array.from({ length: Math.min(n, 5) }).map((_, k) => (
                    <div key={k} style={{ marginLeft: k === 0 ? 0 : -10 }}>
                      <GoldenChip size={22} idle={false} />
                    </div>
                  ))}
                </div>
                <div className="mt-4 font-display text-[26px]">{n} fichas</div>
                <div className="text-[12px] text-ink-mute">{labels[n]}</div>
              </motion.button>
            );
          })}
        </div>

        <div className="flex-1" />

        <motion.button
          onClick={confirm}
          whileTap={{ scale: 0.97 }}
          className="btn-primary rounded-full py-4 text-center text-[15px] font-semibold"
        >
          {night ? "Guardar y volver" : "Empezar la noche"}
        </motion.button>
      </div>
    </div>
  );
}
