// La fila que muestra que el cuerpo está quemando fichas: reloj, arena o curva.
import { useEffect, useState } from "react";
import type { BurnId } from "../lib/looks";
import { formatTime, HOUR, lastOf, levelAt, levelPath, type Night } from "../lib/night";

type Props = { kind: BurnId; night: Night; counting?: boolean };

/** Reloj propio de un segundo: así no se vuelve a dibujar toda la pantalla. */
function useSecond() {
  const [now, setNow] = useState(() => Date.now());
  useEffect(() => {
    const tick = () => setNow(Date.now());
    const id = setInterval(tick, 1000);
    document.addEventListener("visibilitychange", tick);
    return () => {
      clearInterval(id);
      document.removeEventListener("visibilitychange", tick);
    };
  }, []);
  return now;
}

export function Burn({ kind, night, counting }: Props) {
  const last = lastOf(night.ev, "d");
  // Un trago recién marcado puede ser más nuevo que el último segundo contado.
  const now = Math.max(useSecond(), last);
  const since = `Desde las ${formatTime(night.start)}`;
  if (counting) return <div className="burn only">{since}</div>;

  const level = levelAt(night.ev, now);
  if (kind === "curve") return <Curve night={night} now={now} level={level} />;

  /** Lo que queda de la ficha que se está quemando: de 1 a 0. */
  const left = level > 0 ? level - (Math.ceil(level) - 1) : 0;
  const idle = last ? "Todo quemado" : "Nada que quemar";

  if (kind === "sand") {
    return (
      <div className="burn sand">
        <Hourglass key={Math.ceil(level)} left={left} />
        <div>
          <b>{level > 0 ? "Quemando una ficha" : idle}</b>
          <span>{since}</span>
        </div>
      </div>
    );
  }

  const secs = Math.ceil(left * 3600);
  return (
    <div className="burn clock">
      <span>{since}</span>
      {level > 0 ? (
        <span>
          <svg className="flame" viewBox="0 0 24 24" aria-hidden="true">
            <path d="M12 2c1 4 6 6.500 6 12a6 6 0 0 1-12 0c0-2.500 1.200-4 2.500-5 .2 1.600.8 2.500 1.800 3C10 8.500 10.500 5 12 2Z" />
          </svg>
          Una menos en
          <b>
            {Math.floor(secs / 60)}:{String(secs % 60).padStart(2, "0")}
          </b>
        </span>
      ) : (
        <span>{idle}</span>
      )}
    </div>
  );
}

const BULBS = "M11 5h26v7c0 10-11 13-11 20s11 10 11 20v7H11v-7c0-10 11-13 11-20S11 22 11 12Z";

function Hourglass({ left }: { left: number }) {
  return (
    <svg className="hour" viewBox="0 0 48 64" aria-hidden="true">
      <clipPath id="bulbs">
        <path d={BULBS} />
      </clipPath>
      <g clipPath="url(#bulbs)" fill="var(--sand)">
        <rect
          x="8"
          y="8"
          width="32"
          height="24"
          style={{ transform: `translateY(${left ? (1 - left) * 24 : 30}px)` }}
        />
        <rect
          x="8"
          y="59"
          width="32"
          height="24"
          style={{ transform: `translateY(${(left - 1) * 22}px)` }}
        />
        {left > 0 && <path className="fall" d="M24 31V60" />}
      </g>
      <path
        d={`${BULBS}M8 5h32M8 59h32`}
        fill="none"
        stroke="currentColor"
        strokeWidth="3.5"
        strokeLinecap="round"
      />
    </svg>
  );
}

const W = 340;
const H = 46;

function Curve({ night, now, level }: { night: Night; now: number; level: number }) {
  const zero = now + level * HOUR;
  const end = Math.max(zero, night.start + HOUR);
  const points = levelPath(night, now);
  const top = Math.max(2, ...points.map((p) => p[1]));
  const at = (t: number, l: number) => {
    const x = 5 + ((t - night.start) / (end - night.start)) * (W - 10);
    const y = H - 3 - (l / top) * (H - 10);
    return `${x.toFixed(1)} ${y.toFixed(1)}`;
  };
  const [x, y] = at(now, level).split(" ");
  return (
    <div className="burn curve">
      <svg viewBox={`0 0 ${W} ${H}`} aria-hidden="true">
        <path className="base" d={`M5 ${H - 3}H${W - 5}`} />
        <path className="next" d={`M${at(now, level)}L${at(zero, 0)}`} />
        <path d={"M" + points.map((p) => at(...p)).join("L")} />
        <circle className="beat" cx={x} cy={y} r="10" />
        <circle cx={x} cy={y} r="5" />
      </svg>
      <div>
        <span>Desde las {formatTime(night.start)}</span>
        <span>{level > 0 ? `En cero cerca de las ${formatTime(zero)}` : "En cero"}</span>
      </div>
    </div>
  );
}
