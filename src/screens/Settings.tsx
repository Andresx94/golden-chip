import { useState } from "react";
import { Burn } from "../components/Burn";
import { Liquid, Meter } from "../components/Meter";
import { Page } from "../components/ui";
import { BURNS, DESIGNS, PALETTES, paletteOf, swatch } from "../lib/looks";
import { HOUR, levelAt, type Night } from "../lib/night";
import { usePwaInstall } from "../pwa";
import type { Game } from "../useGame";

type Props = { game: Game; onBack: () => void; onHistory: () => void };

/** Una noche de mentira para la vista previa: seis tragos en dos horas y media. */
function sampleNight(): Night {
  const start = Date.now() - 2.5 * HOUR;
  const ev = [0, 0.5, 0.8, 1.4, 1.7, 2.1].map((h) => ({ k: "d" as const, t: start + h * HOUR }));
  return { start, plan: 5, mode: "meter", ev };
}

export function Settings({ game, onBack, onHistory }: Props) {
  const [sample] = useState(sampleNight);
  const level = levelAt(sample.ev, game.now);
  return (
    <Page title="Ajustes" onBack={onBack}>
      <div className="peek" aria-hidden="true">
        <Liquid design={game.design} level={level} />
        <Meter design={game.design} level={level} unit="fichas encima" />
        <Burn kind={game.burn} night={sample} />
      </div>

      <h2>Diseño</h2>
      <div className="opts">
        {DESIGNS.map((d) => (
          <button
            key={d.id}
            className="opt"
            aria-pressed={d.id === game.design}
            onClick={() => game.patch({ design: d.id })}
          >
            {d.name}
          </button>
        ))}
      </div>

      <h2>Cómo se queman las fichas</h2>
      <div className="opts">
        {BURNS.map((b) => (
          <button
            key={b.id}
            className="opt"
            aria-pressed={b.id === game.burn}
            onClick={() => game.patch({ burn: b.id })}
          >
            {b.name}
          </button>
        ))}
      </div>

      <h2>Color: {paletteOf(game.palette).name}</h2>
      <div className="swatches">
        {PALETTES.map((p) => (
          <button
            key={p.id}
            aria-label={p.name}
            aria-pressed={p.id === game.palette}
            onClick={() => game.patch({ palette: p.id })}
          >
            <i style={{ background: swatch(p) }} />
          </button>
        ))}
      </div>

      <h2>Cada cuántos tragos toca agua</h2>
      <div className="opts">
        {[1, 2, 3, 4].map((n) => (
          <button
            key={n}
            className="opt"
            aria-pressed={n === game.waterEvery}
            onClick={() => game.patch({ waterEvery: n })}
          >
            {n}
          </button>
        ))}
      </div>

      <button
        className="row"
        role="switch"
        aria-checked={game.vibrate}
        onClick={() => game.patch({ vibrate: !game.vibrate })}
      >
        <span>Vibrar al tocar</span>
        <span>{game.vibrate ? "Sí" : "No"}</span>
      </button>
      <button className="row" onClick={onHistory}>
        <span>Historial</span>
        <span>{game.history.length}</span>
      </button>

      <Install />
      <Erase onErase={game.eraseAll} />
    </Page>
  );
}

function Install() {
  const pwa = usePwaInstall();
  if (pwa.installed) return null;
  return (
    <>
      <h2>Instalar como app</h2>
      {pwa.canPrompt ? (
        <button className="wide" onClick={pwa.install}>
          Instalar en el teléfono
        </button>
      ) : (
        <p>
          {pwa.ios
            ? "En Safari: toca Compartir y luego «Agregar a inicio»."
            : "En Chrome: abre el menú ⋮ y toca «Instalar app»."}
        </p>
      )}
    </>
  );
}

function Erase({ onErase }: { onErase: () => void }) {
  const [asking, setAsking] = useState(false);
  if (!asking) {
    return (
      <button className="row" onClick={() => setAsking(true)}>
        Borrar todos los datos
      </button>
    );
  }
  return (
    <div className="ask">
      <p>Se borran la noche en curso, el historial y los ajustes. No se puede deshacer.</p>
      <div className="opts">
        <button className="opt" onClick={() => setAsking(false)}>
          Cancelar
        </button>
        <button
          className="opt"
          onClick={() => {
            onErase();
            setAsking(false);
          }}
        >
          Sí, borrar todo
        </button>
      </div>
    </div>
  );
}
