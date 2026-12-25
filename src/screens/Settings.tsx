import { useState } from "react";
import { Meter } from "../components/Meter";
import { Page } from "../components/ui";
import { DESIGNS, PALETTES, paletteOf } from "../lib/looks";
import { usePwaInstall } from "../pwa";
import type { Game } from "../useGame";

type Props = { game: Game; onBack: () => void; onHistory: () => void };

export function Settings({ game, onBack, onHistory }: Props) {
  return (
    <Page title="Ajustes" onBack={onBack}>
      <div className="peek" aria-hidden="true">
        <Meter design={game.design} level={4.2} unit="fichas encima" />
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

      <h2>Color: {paletteOf(game.palette).name}</h2>
      <div className="swatches">
        {PALETTES.map((p) => (
          <button
            key={p.id}
            aria-label={p.name}
            aria-pressed={p.id === game.palette}
            onClick={() => game.patch({ palette: p.id })}
          >
            <i style={{ background: `linear-gradient(90deg, ${p.main} 50%, ${p.act} 50%)` }} />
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
