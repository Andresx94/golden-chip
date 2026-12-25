import { IconButton, Safe, ShareButton } from "../components/ui";
import { MAX_PLAN } from "../lib/night";
import { usePwaInstall } from "../pwa";
import type { Game } from "../useGame";

type Props = {
  game: Game;
  onShare: (message: string) => void;
  onHistory: () => void;
  onSettings: () => void;
};

export function Start({ game, onShare, onHistory, onSettings }: Props) {
  const pwa = usePwaInstall();
  return (
    <div className="scr">
      <div className="top">
        <ShareButton onClick={() => onShare("Hoy contamos fichas. ¿Te sumas?")} />
        <span />
        <IconButton icon="history" label="Historial" onClick={onHistory} />
        <IconButton icon="settings" label="Ajustes" onClick={onSettings} />
      </div>
      <div className="mid">
        <h1>¿Cuántas fichas hoy?</h1>
        <div className="step">
          <button
            aria-label="Una menos"
            disabled={game.plan <= 1}
            onClick={() => game.patch({ plan: game.plan - 1 })}
          >
            −
          </button>
          <div className="num" aria-live="polite">
            {game.plan}
          </div>
          <button
            aria-label="Una más"
            disabled={game.plan >= MAX_PLAN}
            onClick={() => game.patch({ plan: game.plan + 1 })}
          >
            +
          </button>
        </div>
        <p className="lead">
          1 ficha es una cerveza o un shot. Tu cuerpo baja cerca de 1 por hora.
        </p>
      </div>
      {pwa.canPrompt && (
        <button className="plain" onClick={pwa.install}>
          Instalar en el teléfono
        </button>
      )}
      <button className="wide" onClick={game.start}>
        Empezar la noche
      </button>
      <Safe />
    </div>
  );
}
