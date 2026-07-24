import { motion, AnimatePresence } from "framer-motion";
import { useStore } from "../store";

export function MoodPill({ emoji, tag }: { emoji: string; tag: string }) {
  const { theme } = useStore();
  return (
    <AnimatePresence mode="wait">
      <motion.div
        key={tag + theme.id}
        initial={{ opacity: 0, y: 6, scale: 0.96 }}
        animate={{ opacity: 1, y: 0, scale: 1 }}
        exit={{ opacity: 0, y: -6, scale: 0.96 }}
        transition={{ duration: 0.35, ease: [0.16, 1, 0.3, 1] }}
        className="inline-flex items-center gap-2 rounded-full px-3.5 py-1.5 text-[13px] font-medium"
        style={{
          background: "linear-gradient(180deg, var(--accent-bg-strong), var(--accent-bg-soft))",
          border: "1px solid var(--accent-border)",
          color: "var(--accent-ink)",
        }}
      >
        <span>{emoji}</span>
        <span>{tag}</span>
      </motion.div>
    </AnimatePresence>
  );
}
