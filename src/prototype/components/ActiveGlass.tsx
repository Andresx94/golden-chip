import { motion } from "framer-motion";
import { useId } from "react";
import { useStore } from "../store";

type Props = {
  level: number;
  width?: number;
  height?: number;
  hue?: "amber" | "blue" | "theme";
};

export function ActiveGlass({ level, width = 120, height = 160, hue = "theme" }: Props) {
  const { theme } = useStore();
  // ids únicos: puede haber varios vasos en pantalla a la vez
  const uid = useId().replace(/:/g, "");
  const clipId = `glassClip-${uid}`;
  const liquidId = `liquid-${uid}`;
  const glassGradId = `glassGrad-${uid}`;
  const liquidTop = (1 - Math.max(0, Math.min(1, level))) * (height - 30) + 22;

  let c1: string;
  let c2: string;
  if (hue === "blue") {
    c1 = "#4DA6FF";
    c2 = "#1E5A9E";
  } else if (hue === "amber") {
    c1 = "#F5A623";
    c2 = "#B46A0F";
  } else {
    c1 = theme.glass.c1;
    c2 = theme.glass.c2;
  }

  return (
    <div className="relative" style={{ width, height }}>
      <svg
        width={width}
        height={height}
        viewBox={`0 0 ${width} ${height}`}
        className="overflow-visible"
      >
        <defs>
          <clipPath id={clipId}>
            <path
              d={`M ${width * 0.14} 14 Q ${width * 0.5} 20 ${width * 0.86} 14 L ${width * 0.78} ${height - 12} Q ${width * 0.5} ${height - 4} ${width * 0.22} ${height - 12} Z`}
            />
          </clipPath>
          <linearGradient id={liquidId} x1="0" y1="0" x2="0" y2="1">
            <stop offset="0" stopColor={c1} stopOpacity="0.95" />
            <stop offset="1" stopColor={c2} stopOpacity="1" />
          </linearGradient>
          <linearGradient id={glassGradId} x1="0" y1="0" x2="1" y2="0">
            <stop offset="0" stopColor={theme.glass.highlight} />
            <stop offset="0.4" stopColor="rgba(255,255,255,0.05)" />
            <stop offset="1" stopColor={theme.glass.rim} />
          </linearGradient>
        </defs>
        <path
          d={`M ${width * 0.14} 14 Q ${width * 0.5} 20 ${width * 0.86} 14 L ${width * 0.78} ${height - 12} Q ${width * 0.5} ${height - 4} ${width * 0.22} ${height - 12} Z`}
          fill="rgba(255,255,255,0.04)"
          stroke={theme.glass.rim}
          strokeWidth="1.2"
        />
        <g clipPath={`url(#${clipId})`}>
          <motion.rect
            x={0}
            width={width}
            initial={false}
            animate={{ y: liquidTop, height: height - liquidTop }}
            transition={{ type: "spring", stiffness: 90, damping: 16 }}
            fill={`url(#${liquidId})`}
          />
          <motion.ellipse
            cx={width / 2}
            rx={width * 0.36}
            ry={5}
            initial={false}
            animate={{ cy: liquidTop }}
            transition={{ type: "spring", stiffness: 90, damping: 16 }}
            fill={c1}
            opacity="0.9"
          />
          <motion.ellipse
            cx={width / 2}
            rx={width * 0.32}
            ry={2}
            initial={false}
            animate={{ cy: liquidTop - 2 }}
            transition={{ type: "spring", stiffness: 90, damping: 16 }}
            fill={theme.glass.highlight}
          />
        </g>
        <path
          d={`M ${width * 0.22} 22 L ${width * 0.28} ${height - 20}`}
          stroke={`url(#${glassGradId})`}
          strokeWidth="4"
          strokeLinecap="round"
          opacity="0.7"
          fill="none"
        />
        <ellipse
          cx={width / 2}
          cy={16}
          rx={width * 0.36}
          ry={6}
          fill="none"
          stroke={theme.glass.rim}
          strokeWidth="1"
        />
      </svg>
    </div>
  );
}
