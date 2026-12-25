// Piezas chicas que se repiten en las pantallas.
import type { ReactNode } from "react";

const PATHS = {
  share: "M12 15V3m0 0L7.5 7.5M12 3l4.5 4.5M5 12v7a2 2 0 0 0 2 2h10a2 2 0 0 0 2-2v-7",
  drop: "M12 3s6.5 7 6.5 11.5a6.5 6.5 0 0 1-13 0C5.5 10 12 3 12 3Z",
  undo: "M4 9h10a6 6 0 0 1 0 12h-3M4 9l5-5M4 9l5 5",
  back: "M15 5l-7 7 7 7",
  history: "M12 7v5l3.5 2M3.5 12a8.5 8.5 0 1 0 2.500-6L3.500 8.500M3.500 4v4.500H8",
  moon: "M20 14.500A8.500 8.500 0 1 1 9.500 4a7 7 0 0 0 10.500 10.500Z",
  settings: "M4 7h9M19 7h1M4 17h1M11 17h9M16 4v6M8 14v6",
};

export function Icon({ name }: { name: keyof typeof PATHS }) {
  return (
    <svg className="i" viewBox="0 0 24 24" aria-hidden="true">
      <path d={PATHS[name]} />
    </svg>
  );
}

type IconButtonProps = { icon: keyof typeof PATHS; label: string; onClick: () => void };

export function IconButton({ icon, label, onClick }: IconButtonProps) {
  return (
    <button className="icon" aria-label={label} onClick={onClick}>
      <Icon name={icon} />
    </button>
  );
}

export function ShareButton({ onClick }: { onClick: () => void }) {
  return (
    <button onClick={onClick}>
      <Icon name="share" />
      Compartir
    </button>
  );
}

/** Pantalla con título y flecha para volver (Ajustes e Historial). */
export function Page({
  title,
  onBack,
  children,
}: {
  title: string;
  onBack: () => void;
  children: ReactNode;
}) {
  return (
    <div className="scr">
      <div className="top">
        <button onClick={onBack}>
          <Icon name="back" />
          Volver
        </button>
      </div>
      <div className="page">
        <h1>{title}</h1>
        {children}
      </div>
    </div>
  );
}

export const Safe = () => (
  <p className="safe">Es un juego y un estimado. Si tomaste, no manejes.</p>
);
