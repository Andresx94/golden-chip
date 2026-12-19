import { AnimatePresence, motion } from "framer-motion";
import { useEffect } from "react";
import { useStore } from "../store";

/** Cuánto se queda el aviso en pantalla. */
const TOAST_MS = 6000;

/**
 * El aviso de abajo que confirma cada registro ("🍺 Cerveza · +1 ficha · 23:14") y deja
 * deshacerlo. Vive fuera de las pantallas, así no se corta al cambiar de una a otra.
 */
export function Toast() {
  const { toast, dismissToast, screen } = useStore();

  useEffect(() => {
    if (!toast) return;
    const t = setTimeout(dismissToast, TOAST_MS);
    return () => clearTimeout(t);
  }, [toast, dismissToast]);

  // En la ceremonia del trago, el aviso espera a que vuelvas al tablero.
  const hidden = screen === "chipAnim" || screen === "summary";
  // En el tablero va sobre los botones "+" (para poder seguir tocándolos); en las otras
  // pestañas, sobre la barra de abajo; si no hay barra, cerca del borde.
  const offset = ["dashboard", "addDrink", "food"].includes(screen)
    ? 200
    : ["timeline", "history", "settings"].includes(screen)
      ? 92
      : 20;

  return (
    <div
      className="pointer-events-none absolute inset-x-0 z-[60] flex justify-center px-4"
      style={{
        bottom: `calc(env(safe-area-inset-bottom, 0px) + ${offset}px)`,
      }}
    >
      <AnimatePresence>
        {toast && !hidden && (
          <motion.div
            key={toast.id}
            role="status"
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: 10 }}
            transition={{ duration: 0.2, ease: "easeOut" }}
            className="pointer-events-auto flex w-full max-w-[360px] items-center gap-3 rounded-2xl py-2.5 pl-4 pr-2"
            style={{
              background: "linear-gradient(180deg, #26262f, #1b1b22)",
              border: "1px solid var(--accent-border)",
              boxShadow: "0 12px 30px -10px rgba(0,0,0,0.7)",
            }}
          >
            <span className="text-[20px]">{toast.emoji}</span>
            <div className="min-w-0 flex-1">
              <div className="text-[11px] font-semibold uppercase tracking-[0.18em] text-[color:var(--accent)]">
                ✓ Listo
              </div>
              <div className="truncate text-[13px] text-ink">{toast.text}</div>
            </div>
            {toast.undo && (
              <button
                onClick={() => {
                  toast.undo?.();
                  dismissToast();
                }}
                className="shrink-0 rounded-full px-3 py-2 text-[13px] font-semibold"
                style={{ color: "var(--accent)", background: "var(--accent-bg-strong)" }}
              >
                Deshacer
              </button>
            )}
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
