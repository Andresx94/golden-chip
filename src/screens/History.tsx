import { NightFacts } from "../components/NightFacts";
import { Page } from "../components/ui";
import { formatDate, formatTime, type EventKind, type SavedNight } from "../lib/night";
import type { Game } from "../useGame";

const LABELS: Record<EventKind, string> = { d: "Trago", w: "Agua", s: "Seco", b: "Sorbo" };

export function History({ game, onBack }: { game: Game; onBack: () => void }) {
  return (
    <Page title="Historial" onBack={onBack}>
      {game.history.length === 0 && (
        <p className="lead">Todavía no hay noches. Al cerrar una, aparece aquí.</p>
      )}
      {game.history.map((night) => (
        <NightCard key={night.id} night={night} onRemove={() => game.removeNight(night.id)} />
      ))}
    </Page>
  );
}

function NightCard({ night, onRemove }: { night: SavedNight; onRemove: () => void }) {
  return (
    <details className="card">
      <summary>
        <span>{formatDate(night.start)}</span>
        <strong>
          {night.plan > 0 && `Dijiste ${night.plan}. `}Tomaste {night.drinks}.
        </strong>
      </summary>
      <NightFacts night={night} />
      {night.ev.length > 0 && (
        <ol>
          {night.ev.map((e, i) => (
            <li key={i}>
              <time>{formatTime(e.t)}</time> {LABELS[e.k]}
            </li>
          ))}
        </ol>
      )}
      <button className="plain" onClick={onRemove}>
        Borrar esta noche
      </button>
    </details>
  );
}
