import { motion } from "framer-motion";
import { GoldenChip } from "./GoldenChip";

export function ChipRow({ total, spent }: { total: number; spent: number }) {
  return (
    <div className="flex items-center justify-center gap-[-8px]">
      {Array.from({ length: total }).map((_, i) => (
        <motion.div
          key={i}
          initial={{ y: -10, opacity: 0, rotate: -12 }}
          animate={{ y: 0, opacity: 1, rotate: 0 }}
          transition={{ delay: i * 0.06, type: "spring", stiffness: 220, damping: 22 }}
          style={{ marginLeft: i === 0 ? 0 : -14, zIndex: total - i }}
        >
          <GoldenChip size={44} spent={i < spent} />
        </motion.div>
      ))}
    </div>
  );
}
