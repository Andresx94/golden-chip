// Los cinco diseños del medidor. Todos muestran lo mismo: fichas encima y una frase.
// El movimiento es solo transform, opacity o el trazo del arco, y dura menos de medio segundo.
import type { DesignId } from "../lib/looks";
import { formatChips, FULL } from "../lib/night";

/** Lo que llena la pantalla detrás del medidor: solo el diseño Vaso. */
export function Liquid({ design, level }: { design: DesignId; level: number }) {
  if (design !== "glass") return null;
  const fill = Math.min(1, level / FULL);
  return (
    <div className="liquid" style={{ transform: `translateY(${100 - fill * 92}%)` }}>
      <svg viewBox="0 0 400 16" preserveAspectRatio="none" aria-hidden="true">
        <path d="M0 16V8Q50-4 100 8T200 8T300 8T400 8V16Z" />
      </svg>
    </div>
  );
}

type Props = { design: DesignId; level: number; unit: string; joke?: string };

const PILE = 9;

export function Meter({ design, level, unit, joke }: Props) {
  const text = formatChips(level);
  const fill = Math.min(1, level / FULL);
  const number = (
    <>
      <div className={text.length > 3 ? "num long" : "num"}>{text}</div>
      <div className="unit">{unit}</div>
    </>
  );
  const phrase = joke && (
    <p className="joke">
      <span>{joke}</span>
    </p>
  );

  switch (design) {
    case "glass":
      return (
        <div className="face">
          {number}
          {phrase}
        </div>
      );
    case "chips":
      return (
        <div className="face">
          <div className="duo">
            <div>{number}</div>
            <Pile level={level} />
          </div>
          {phrase}
        </div>
      );
    case "device":
      return (
        <div className="face panel">
          <Dial fill={fill} />
          <div className="read">{number}</div>
          {phrase}
        </div>
      );
    case "sign":
      return (
        <>
          <div className="face">
            <Ring fill={fill} />
            {number}
          </div>
          {phrase}
        </>
      );
    default:
      return (
        <div className="face">
          <Mug level={level} />
          <div className="read">{number}</div>
          {phrase}
        </div>
      );
  }
}

function Pile({ level }: { level: number }) {
  return (
    <svg className="pile" viewBox="0 0 140 206" aria-hidden="true">
      <ellipse cx="70" cy="184" rx="62" ry="21" fill="var(--main)" />
      {Array.from({ length: PILE }, (_, i) => {
        const y = 172 - i * 17;
        const left = Math.min(1, Math.max(0, level - i));
        return (
          <g
            key={i}
            style={{
              opacity: left ? 0.3 + 0.7 * left : 0,
              transform: left ? "none" : "translateY(-16px)",
            }}
          >
            <g fill="var(--act)" stroke="var(--bg)" strokeWidth="2">
              <path d={`M10 ${y}v12a60 20 0 0 0 120 0v-12Z`} />
            </g>
            <path
              d={`M28 ${y + 14}v12M70 ${y + 20}v12M112 ${y + 14}v12`}
              stroke="var(--onact)"
              strokeWidth="12"
              opacity=".85"
            />
            <g fill="var(--act)" stroke="var(--bg)" strokeWidth="2">
              <ellipse cx="70" cy={y} rx="60" ry="20" />
            </g>
            <ellipse
              cx="70"
              cy={y}
              rx="36"
              ry="11"
              fill="none"
              stroke="var(--onact)"
              strokeWidth="3"
            />
          </g>
        );
      })}
    </svg>
  );
}

const onDial = (deg: number) => {
  const a = (deg * Math.PI) / 180;
  return `${110 + 96 * Math.sin(a)} ${112 - 96 * Math.cos(a)}`;
};

function Dial({ fill }: { fill: number }) {
  return (
    <svg className="dial" viewBox="0 0 220 122" aria-hidden="true">
      {Array.from({ length: FULL + 1 }, (_, i) => (
        <path
          key={i}
          d={`M110 16v${i % 2 ? 9 : 15}`}
          transform={`rotate(${-80 + i * 20} 110 112)`}
          stroke="var(--ink)"
          strokeWidth={i % 2 ? 2.5 : 4}
        />
      ))}
      <path
        d={`M${onDial(40)}A96 96 0 0 1 ${onDial(80)}`}
        fill="none"
        stroke="var(--act)"
        strokeWidth="10"
      />
      <g className="needle" style={{ transform: `rotate(${-80 + 160 * fill}deg)` }}>
        <path d="M107 112L110 26L113 112Z" fill="var(--ink)" />
      </g>
      <circle cx="110" cy="112" r="9" fill="var(--ink)" />
    </svg>
  );
}

function Ring({ fill }: { fill: number }) {
  return (
    <svg className="ring" viewBox="0 0 200 200" aria-hidden="true">
      <g fill="none" strokeWidth="7" strokeLinecap="round" transform="rotate(135 100 100)">
        <circle
          cx="100"
          cy="100"
          r="92"
          pathLength="100"
          stroke="#ffffff22"
          strokeDasharray="75 100"
        />
        <circle
          className="on"
          cx="100"
          cy="100"
          r="92"
          pathLength="100"
          strokeDasharray="75 100"
          strokeDashoffset={75 - 75 * fill}
          opacity={fill ? 1 : 0}
        />
      </g>
    </svg>
  );
}

/** Boca según el nivel: [hasta, trazo, abierta]. */
const MOUTHS: [number, string, boolean?][] = [
  [0.05, "M72 136Q100 148 128 136"],
  [1.05, "M66 132Q100 162 134 132"],
  [4.5, "M60 128H140Q134 170 100 170T60 128Z", true],
  [6, "M62 142Q82 126 100 142T138 140"],
  [Infinity, "M58 146Q72 128 86 144T114 144T142 138"],
];

const DARK = "#17101f";

function Mug({ level }: { level: number }) {
  const spiral = level >= 7.5;
  const crossed = level >= 4.5;
  const [, mouth, open] = MOUTHS.find((m) => level < m[0]) ?? MOUTHS[4];
  const lid = level < 1.05 ? 0 : Math.min(30, (level - 1) * 5);
  const tilt = level < 3 ? 0 : Math.min(8, level) * -4.5 + 13.5;
  return (
    <svg
      className="mug"
      viewBox="0 0 200 200"
      style={{ transform: `rotate(${tilt}deg)` }}
      aria-hidden="true"
    >
      <circle cx="100" cy="100" r="94" fill="var(--main)" />
      <g fill="#ff4d5e" opacity={Math.min(0.75, level / 7)}>
        <circle cx="42" cy="122" r="17" />
        <circle cx="158" cy="122" r="17" />
      </g>
      <clipPath id="eyes">
        <circle cx="66" cy="82" r="25" />
        <circle cx="134" cy="82" r="25" />
      </clipPath>
      <g fill="#fff">
        <circle cx="66" cy="82" r="25" />
        <circle cx="134" cy="82" r="25" />
      </g>
      {spiral ? (
        <g fill="none" stroke={DARK} strokeWidth="4" strokeLinecap="round">
          <path d="M66 82c4-5 10 1 6 6s-15 4-16-5 11-17 20-9 6 25-8 25" />
          <path d="M134 82c4-5 10 1 6 6s-15 4-16-5 11-17 20-9 6 25-8 25" />
        </g>
      ) : (
        <>
          <g fill={DARK}>
            <circle cx={crossed ? 73 : 66} cy={crossed ? 89 : 84} r="11" />
            <circle cx={crossed ? 126 : 134} cy="84" r="11" />
          </g>
          <g clipPath="url(#eyes)">
            <rect
              className="lid"
              style={{ transform: `translateY(${lid}px)` }}
              x="36"
              y="6"
              width="128"
              height="51"
              fill="var(--main)"
              stroke="var(--ink)"
              strokeWidth="4"
            />
          </g>
        </>
      )}
      <g stroke="var(--ink)" strokeWidth="7" strokeLinecap="round" strokeLinejoin="round">
        {level >= 6 && <path d="M104 146v14a11 11 0 0 0 22 0v-16Z" fill="#ff7d92" />}
        <path d={mouth} fill={open ? "#5b0d1c" : "none"} />
      </g>
    </svg>
  );
}
