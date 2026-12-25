// Tarjeta que se desliza hacia los lados para elegir de una lista, con el dedo, el mouse o las
// flechas. Debajo lleva un punto por opción.
import { useEffect, useRef, type PointerEvent, type ReactNode } from "react";
import { nextId } from "../lib/looks";

const EASE = "cubic-bezier(0.23, 1, 0.32, 1)";
/** Cuánto hay que arrastrar para que cambie. */
const ENOUGH = 48;

const calm = () => matchMedia("(prefers-reduced-motion: reduce)").matches;

type Props<T extends string> = {
  /** Qué se elige: se lee en voz alta junto con la opción. */
  name: string;
  className: string;
  list: readonly { id: T; name: string }[];
  id: T;
  /** Al aparecer se asoma un poco, para que se note que se desliza. */
  peek: boolean;
  onChange: (id: T) => void;
  children: ReactNode;
};

export function Swipe<T extends string>({
  name,
  className,
  list,
  id,
  peek,
  onChange,
  children,
}: Props<T>) {
  const card = useRef<HTMLDivElement>(null);
  const from = useRef<{ x: number; dx: number } | null>(null);

  const peekOnce = useRef(peek);
  useEffect(() => {
    if (!peekOnce.current || calm()) return;
    peekOnce.current = false;
    card.current?.animate(
      { transform: ["none", "translateX(-28px)", "none"] },
      { duration: 700, delay: 500, easing: "ease-in-out" },
    );
  }, []);

  const move = (dx: number) => {
    if (card.current) card.current.style.transform = dx ? `translateX(${dx}px)` : "";
  };

  const step = (dir: 1 | -1) => {
    move(0);
    onChange(nextId(list, id, dir));
    if (calm()) return;
    card.current?.animate(
      { transform: [`translateX(${dir * 45}%)`, "none"], opacity: [0, 1] },
      { duration: 240, easing: EASE },
    );
  };

  const onDown = (e: PointerEvent) => {
    if (e.isPrimary) from.current = { x: e.clientX, dx: 0 };
  };
  const onMove = (e: PointerEvent) => {
    if (!from.current || !e.isPrimary) return;
    const dx = e.clientX - from.current.x;
    if (!from.current.dx && Math.abs(dx) < 8) return;
    if (!from.current.dx) card.current?.setPointerCapture(e.pointerId);
    from.current.dx = dx;
    move(dx);
  };
  const onRelease = (e: PointerEvent) => {
    const dx = from.current?.dx ?? 0;
    from.current = null;
    if (!dx) return;
    if (e.type === "pointerup" && Math.abs(dx) > ENOUGH) return step(dx < 0 ? 1 : -1);
    move(0);
    card.current?.animate(
      { transform: [`translateX(${dx}px)`, "none"] },
      { duration: 200, easing: EASE },
    );
  };

  return (
    <>
      <div
        ref={card}
        className={`swipe ${className}`}
        role="group"
        aria-label={`${name}: ${list.find((x) => x.id === id)?.name}. Desliza para cambiar`}
        tabIndex={0}
        onPointerDown={onDown}
        onPointerMove={onMove}
        onPointerUp={onRelease}
        onPointerCancel={onRelease}
        onKeyDown={(e) => {
          if (e.key === "ArrowRight") step(1);
          if (e.key === "ArrowLeft") step(-1);
        }}
      >
        {children}
      </div>
      <div className="dots" aria-hidden="true">
        {list.map((x) => (
          <i key={x.id} className={x.id === id ? "on" : ""} />
        ))}
      </div>
    </>
  );
}
