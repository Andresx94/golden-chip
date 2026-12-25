// Diseños y colores que se eligen en Ajustes.
export const DESIGNS = [
  { id: "face", name: "Cara" },
  { id: "glass", name: "Vaso" },
  { id: "chips", name: "Fichas" },
  { id: "device", name: "Aparato" },
  { id: "sign", name: "Letrero" },
] as const;

export type DesignId = (typeof DESIGNS)[number]["id"];

/** Cómo se ve que las fichas se van quemando. */
export const BURNS = [
  { id: "clock", name: "Reloj" },
  { id: "sand", name: "Arena" },
  { id: "curve", name: "Curva" },
] as const;

export type BurnId = (typeof BURNS)[number]["id"];

export type Palette = {
  id: string;
  name: string;
  /** Fondo y texto. */
  bg: string;
  ink: string;
  /** Color del nivel. */
  main: string;
  /** Botón principal y su texto. */
  act: string;
  onact: string;
  /** Fondo y luz del letrero y del contador. */
  night: string;
  glow: string;
  water: string;
};

const palette = (id: string, name: string, colors: string): Palette => {
  const [bg, ink, main, act, onact, night, glow, water] = colors.split(" ").map((c) => `#${c}`);
  return { id, name, bg, ink, main, act, onact, night, glow, water };
};

// fondo, texto, nivel, botón, texto del botón, noche, luz, agua (contraste revisado: 4,5 o más)
export const PALETTES: Palette[] = [
  palette("medianoche", "Medianoche", "1b1a4b fff4e0 4b3be0 ffc83d 1b1a4b 100f33 ffc83d 9adcff"),
  palette("casino", "Casino", "0e4d3a fff8e7 17795b f2b632 1d1400 07291f f2b632 8fd3ff"),
  palette("paloma", "Paloma", "ffe3dc 3a0d1f ff8576 b80f2e ffffff 3a0d1f ff9a8c 8fd3ff"),
  palette("aperol", "Aperol", "fff0e0 17244d ff8a3d 17244d ffffff 17244d ff9a55 a8e0ff"),
  palette("disco", "Disco", "2b0b3f ffffff 7a1fa2 ff7ab8 2b0b3f 1b0529 ff7ab8 8fe3ff"),
  palette("piscina", "Piscina", "dff7f4 063b46 4fd1c5 ff6a55 2a0500 063b46 5fe0d3 ffffff"),
  palette("tequila", "Tequila", "ffd166 3d0c2b ff8060 3d0c2b ffd166 3d0c2b ffb84d a8e0ff"),
  palette("michelada", "Michelada", "6e1212 fff1d6 b3261e d7e84a 2a0800 3a0808 d7e84a 9adcff"),
  palette("lila", "Lila", "ede7ff 24124d bba4ff ff8a3d 24124d 24124d c9b6ff a8e0ff"),
  palette("mono", "Blanco y negro", "ffffff 111111 cfcfcf 111111 ffffff 000000 ffffff 8fd3ff"),
  palette("cerveza", "Cerveza", "ffe9a8 2b1600 f5a400 2b1600 ffe9a8 1c1204 ffb627 8fd3ff"),
  palette("vino", "Vino", "2a0614 ffffff a3123f ffffff 2a0614 1e0510 ff6c93 8fd3ff"),
  palette("chuflay", "Chuflay", "e6f5c9 16260a a6d834 16260a e6f5c9 0a1a0e b7f34a 8fd3ff"),
  palette("curazao", "Curazao", "cfebff 04213a 38a9f0 04213a cfebff 041226 4cc3ff ffffff"),
];

/** Color de fondo de la pantalla, para pintar también la barra del teléfono. */
export function surfaceOf(design: DesignId, p: Palette, counting: boolean) {
  if (design === "sign") return counting ? p.glow : p.night;
  if (counting) return p.night;
  return design === "device" ? p.main : p.bg;
}

/** El que sigue en la lista (o el anterior, con `dir` -1); al final vuelve a empezar. */
export function nextId<T extends string>(list: readonly { id: T }[], id: T, dir = 1) {
  const i = list.findIndex((x) => x.id === id);
  return list[(i + dir + list.length) % list.length].id;
}

/** Los dos colores que representan a una paleta. */
export const swatch = (p: Palette) => `linear-gradient(90deg, ${p.main} 50%, ${p.act} 50%)`;

export const paletteOf = (id: string) => PALETTES.find((p) => p.id === id) ?? PALETTES[0];
