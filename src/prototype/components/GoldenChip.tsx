import { motion } from "framer-motion";
import { useStore } from "../store";

type Props = {
  size?: number;
  spent?: boolean;
  idle?: boolean;
  label?: string;
};

export function GoldenChip({ size = 44, spent = false, idle = true, label }: Props) {
  const { theme } = useStore();
  const c = theme.chip;
  return (
    <motion.div
      className="relative rounded-full"
      style={{ width: size, height: size }}
      animate={idle && !spent ? { rotate: [0, 1.5, 0, -1.5, 0] } : undefined}
      transition={{ duration: 6, repeat: Infinity, ease: "easeInOut" }}
    >
      <div
        className="absolute inset-0 rounded-full"
        style={{
          background: spent ? c.spentConic : c.activeConic,
          boxShadow: spent
            ? "inset 0 1px 0 rgba(255,255,255,0.06)"
            : c.glow,
        }}
      />
      <div
        className="absolute rounded-full"
        style={{
          inset: size * 0.14,
          background: spent ? c.innerSpent : c.innerActive,
          boxShadow: "inset 0 0 0 1px rgba(0,0,0,0.35)",
        }}
      />
      {Array.from({ length: 8 }).map((_, i) => (
        <div
          key={i}
          className="absolute left-1/2 top-1/2 origin-center"
          style={{
            width: size * 0.12,
            height: 2,
            marginLeft: -size * 0.06,
            marginTop: -1,
            background: spent ? c.notchSpent : c.notchActive,
            borderRadius: 2,
            transform: `rotate(${i * 45}deg) translateY(-${size * 0.42}px)`,
          }}
        />
      ))}
      {label && (
        <div
          className="absolute inset-0 flex items-center justify-center font-display"
          style={{ fontSize: size * 0.36, color: spent ? c.labelSpent : c.label }}
        >
          {label}
        </div>
      )}
    </motion.div>
  );
}
