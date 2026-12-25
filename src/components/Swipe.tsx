// Tarjeta que se desliza hacia los lados para elegir de una lista, con el dedo, el mouse o las
// flechas. No lleva marcas: se sabe que se desliza porque se asoma sola, y también si la tocan.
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
  /** Si se asoma sola al aparecer, y cuántos ms espera. */
  peek: boolean;
  delay: number;
  onChange: (id: T) => void;
  children: ReactNode;
};

export function Swipe<T extends string>({
  name,
  className,
  list,
  id,
  peek,
  delay,
  onChange,
  children,
}: Props<T>) {
  const card = useRef<HTMLDivElement>(null);
  const from = useRef<{ x: number; dx: number } | null>(null);

  /** Se corre un poco y vuelve, como una tarjeta que tiene otra al lado. */
  const nudge = (wait = 0) => {
    if (calm()) return;
    card.current?.animate(
      { transform: ["none", "translateX(-36px)", "translateX(6px)", "none"] },
      { duration: 620, delay: wait, easing: "ease-in-out" },
    );
  };

  const first = useRef(peek);
  useEffect(() => {
    if (first.current) nudge(delay);
    first.current = false;
  }, [delay]);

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
    if (!dx) {
      if (e.type === "pointerup") nudge();
      return;
    }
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
    </>
  );
}
