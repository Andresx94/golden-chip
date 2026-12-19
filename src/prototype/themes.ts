import type { SkyPhase } from "./types";

export type ThemeId = "moonlight" | "goldenHour" | "neonNight" | "lounge";

export type Theme = {
  id: ThemeId;
  name: string;
  tagline: string;
  swatches: string[];
  skyStops: Record<SkyPhase, [string, string, string, string]>;
  chip: {
    activeConic: string;
    spentConic: string;
    innerActive: string;
    innerSpent: string;
    label: string;
    labelSpent: string;
    glow: string;
    notchActive: string;
    notchSpent: string;
  };
  glass: {
    c1: string;
    c2: string;
    rim: string;
    highlight: string;
  };
  moon: {
    show: boolean;
    fill: string;
    glow: string;
  };
  ambient: {
    kind: "stars" | "warmSpecks" | "neonMotes" | "embers";
    speed: number;
    density: number;
  };
  city?: {
    show: boolean;
    color: string;
  };
  vignette: string;
};

const stars = { kind: "stars" as const, speed: 1, density: 60 };
const warmSpecks = { kind: "warmSpecks" as const, speed: 1.1, density: 40 };
const neonMotes = { kind: "neonMotes" as const, speed: 1.4, density: 48 };
const embers = { kind: "embers" as const, speed: 0.7, density: 34 };

export const THEMES: Record<ThemeId, Theme> = {
  moonlight: {
    id: "moonlight",
    name: "Moonlight",
    tagline: "Una noche silenciosa y elegante.",
    swatches: ["#05080F", "#152238", "#3A5B8C", "#C9D5E8"],
    skyStops: {
      goldenHour: ["#2a3a5c", "#1a2440", "#0e1428", "#05080F"],
      sunset: ["#243352", "#182240", "#0d1428", "#05080F"],
      blueHour: ["#2c4172", "#1a2a54", "#0f183a", "#05080F"],
      night: ["#1a2748", "#111a38", "#0a1128", "#05080F"],
      lateNight: ["#0f1a35", "#0a1230", "#060B22", "#03040A"],
      moonlight: ["#0e1a38", "#0a1330", "#06091f", "#020308"],
    },
    chip: {
      activeConic: "conic-gradient(from 210deg, #6a7a95, #eef2fa, #c9d5e8, #7d8ea9, #6a7a95)",
      spentConic: "conic-gradient(from 210deg, #1c2438, #2a3350, #14192a, #0d1224, #1c2438)",
      innerActive: "radial-gradient(circle at 35% 30%, #f0f4fb, #9caac4 70%, #4a5a7a)",
      innerSpent: "radial-gradient(circle at 35% 30%, #202944, #0b0f1e)",
      label: "#1a2338",
      labelSpent: "#3d4a66",
      glow: "0 6px 18px -6px rgba(201,213,232,0.55), inset 0 1px 0 rgba(255,255,255,0.45), inset 0 -6px 12px rgba(0,0,0,0.3)",
      notchActive: "rgba(30,42,66,0.4)",
      notchSpent: "rgba(255,255,255,0.06)",
    },
    glass: {
      c1: "#8FB4E8",
      c2: "#2E4D7A",
      rim: "rgba(255,255,255,0.45)",
      highlight: "rgba(255,255,255,0.45)",
    },
    moon: {
      show: true,
      fill: "radial-gradient(circle at 32% 32%, #ffffff, #d9dfeb 60%, #7d8697 100%)",
      glow: "0 0 80px rgba(240,245,255,0.5), 0 0 30px rgba(240,245,255,0.7)",
    },
    ambient: { ...stars, density: 90 },
    vignette: "radial-gradient(ellipse at 50% 30%, transparent 45%, rgba(0,0,0,0.55) 100%)",
  },
  goldenHour: {
    id: "goldenHour",
    name: "Golden Hour",
    tagline: "El atardecer que enciende la noche.",
    swatches: ["#0B0B10", "#4b1e34", "#E8C36A", "#F5A623"],
    skyStops: {
      goldenHour: ["#f6b352", "#c9622f", "#4b1e34", "#0F1A3A"],
      sunset: ["#e77a4a", "#8a2f4f", "#2e1a4a", "#0B0B10"],
      blueHour: ["#c26a55", "#5a2a58", "#1a1740", "#0B0B10"],
      night: ["#7a3448", "#3a1e48", "#1a1230", "#0B0B10"],
      lateNight: ["#3a1e3c", "#1a1330", "#0e0e22", "#0B0B10"],
      moonlight: ["#26183a", "#141230", "#0a0c22", "#050508"],
    },
    chip: {
      activeConic: "conic-gradient(from 210deg, #8a5f1c, #f6d98a, #e8c36a, #a56f1e, #8a5f1c)",
      spentConic: "conic-gradient(from 210deg, #2a2a33, #3a3a45, #22222b, #16161c, #2a2a33)",
      innerActive: "radial-gradient(circle at 35% 30%, #f9e6ae, #cf9a3a 70%, #7a4e14)",
      innerSpent: "radial-gradient(circle at 35% 30%, #2c2c36, #14141a)",
      label: "#3a250a",
      labelSpent: "#4a4a55",
      glow: "0 6px 14px -6px rgba(232,195,106,0.55), inset 0 1px 0 rgba(255,255,255,0.35), inset 0 -6px 12px rgba(0,0,0,0.35)",
      notchActive: "rgba(0,0,0,0.35)",
      notchSpent: "rgba(255,255,255,0.08)",
    },
    glass: {
      c1: "#F5A623",
      c2: "#B46A0F",
      rim: "rgba(255,255,255,0.35)",
      highlight: "rgba(255,255,255,0.4)",
    },
    moon: {
      show: true,
      fill: "radial-gradient(circle at 35% 35%, #f5f0dc, #b7b09a 65%, #6a6455 100%)",
      glow: "0 0 60px rgba(245,240,220,0.35), 0 0 20px rgba(245,240,220,0.5)",
    },
    ambient: { ...warmSpecks },
    city: { show: true, color: "rgba(255,190,120,0.85)" },
    vignette: "radial-gradient(ellipse at 50% 30%, transparent 40%, rgba(0,0,0,0.55) 100%)",
  },
  neonNight: {
    id: "neonNight",
    name: "Neon Night",
    tagline: "Ciudad moderna. Tecnología nocturna.",
    swatches: ["#05060B", "#1a1040", "#7C5CFF", "#22D3EE"],
    skyStops: {
      goldenHour: ["#2a1a55", "#1a1040", "#0a0820", "#05060B"],
      sunset: ["#3a1a5f", "#22114a", "#0e0930", "#05060B"],
      blueHour: ["#231d5a", "#151145", "#080828", "#05060B"],
      night: ["#141450", "#0d0d3a", "#060620", "#02030A"],
      lateNight: ["#0e0e42", "#080830", "#03031c", "#010108"],
      moonlight: ["#0a0a38", "#050530", "#02021a", "#000004"],
    },
    chip: {
      activeConic: "conic-gradient(from 210deg, #4b3aa8, #b5a3ff, #22d3ee, #7c5cff, #4b3aa8)",
      spentConic: "conic-gradient(from 210deg, #14172a, #22263e, #0d1020, #06070f, #14172a)",
      innerActive: "radial-gradient(circle at 35% 30%, #d4c7ff, #7c5cff 60%, #2a1a70)",
      innerSpent: "radial-gradient(circle at 35% 30%, #1c2038, #06070f)",
      label: "#0a0525",
      labelSpent: "#3a3f5a",
      glow: "0 0 24px rgba(124,92,255,0.6), 0 0 12px rgba(34,211,238,0.4), inset 0 1px 0 rgba(255,255,255,0.4), inset 0 -6px 12px rgba(0,0,0,0.5)",
      notchActive: "rgba(10,5,30,0.55)",
      notchSpent: "rgba(255,255,255,0.08)",
    },
    glass: {
      c1: "#7C5CFF",
      c2: "#22D3EE",
      rim: "rgba(180,200,255,0.6)",
      highlight: "rgba(180,220,255,0.5)",
    },
    moon: { show: false, fill: "", glow: "" },
    ambient: { ...neonMotes, density: 60 },
    city: { show: true, color: "rgba(124,92,255,0.9)" },
    vignette: "radial-gradient(ellipse at 50% 30%, transparent 42%, rgba(0,0,0,0.6) 100%)",
  },
  lounge: {
    id: "lounge",
    name: "Midnight Lounge",
    tagline: "Un bar exclusivo. Jazz, cuero y madera.",
    swatches: ["#0C110E", "#1E2A22", "#B08A3E", "#7BAF9B"],
    skyStops: {
      goldenHour: ["#2a3a2e", "#1c2822", "#121b18", "#0C110E"],
      sunset: ["#3a2a1e", "#241a15", "#141010", "#0C110E"],
      blueHour: ["#1c2a2a", "#132220", "#0d1614", "#0C110E"],
      night: ["#182220", "#101a18", "#0a1210", "#08100E"],
      lateNight: ["#101816", "#0a100e", "#060a08", "#03050A"],
      moonlight: ["#0e1613", "#080e0b", "#050807", "#020403"],
    },
    chip: {
      activeConic: "conic-gradient(from 210deg, #6b4a15, #d6b15e, #B08A3E, #7a5218, #6b4a15)",
      spentConic: "conic-gradient(from 210deg, #1c211d, #262c22, #14181a, #0b0f10, #1c211d)",
      innerActive: "radial-gradient(circle at 35% 30%, #e6c47a, #a07a2a 65%, #4e3410)",
      innerSpent: "radial-gradient(circle at 35% 30%, #23281f, #0d1210)",
      label: "#1a1206",
      labelSpent: "#4a5045",
      glow: "0 6px 18px -6px rgba(176,138,62,0.55), inset 0 1px 0 rgba(255,225,170,0.25), inset 0 -6px 12px rgba(0,0,0,0.45)",
      notchActive: "rgba(0,0,0,0.4)",
      notchSpent: "rgba(255,235,180,0.06)",
    },
    glass: {
      c1: "#C6873B",
      c2: "#5A3812",
      rim: "rgba(255,235,180,0.4)",
      highlight: "rgba(255,225,170,0.35)",
    },
    moon: {
      show: true,
      fill: "radial-gradient(circle at 35% 35%, #f0e1b8, #b8a06c 65%, #6a5535 100%)",
      glow: "0 0 55px rgba(230,200,140,0.35), 0 0 20px rgba(230,200,140,0.4)",
    },
    ambient: { ...embers },
    city: { show: true, color: "rgba(255,190,120,0.55)" },
    vignette: "radial-gradient(ellipse at 50% 35%, transparent 38%, rgba(0,0,0,0.62) 100%)",
  },
};

export const THEME_ORDER: ThemeId[] = ["moonlight", "goldenHour", "neonNight", "lounge"];
