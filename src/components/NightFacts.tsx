import { countOf, formatChips, type SavedNight } from "../lib/night";

/** Datos de una noche: se usan al cerrarla y en el historial. */
export function NightFacts({ night }: { night: SavedNight }) {
  const secos = countOf(night.ev, "s");
  const sorbos = countOf(night.ev, "b");
  return (
    <dl>
      {night.peak !== null && (
        <>
          <dt>Punto más alto</dt>
          <dd>
            {formatChips(night.peak)} {night.peak === 1 ? "ficha" : "fichas"}
          </dd>
        </>
      )}
      <dt>Vasos de agua</dt>
      <dd>{night.water}</dd>
      {secos + sorbos > 0 && (
        <>
          <dt>Secos y sorbos</dt>
          <dd>
            {secos} y {sorbos}
          </dd>
        </>
      )}
    </dl>
  );
}
