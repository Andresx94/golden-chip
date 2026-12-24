import { Meter } from "../components/Meter";
import { Icon, IconButton, Safe, ShareButton } from "../components/ui";
import { countOf, formatChips, levelAt, plural, thirst, type Night } from "../lib/night";
import { phraseFor, waterPhrase } from "../lib/phrases";
import { share } from "../lib/share";
import type { Game } from "../useGame";

type Props = { game: Game; night: Night; onEnd: () => void; onSettings: () => void };

export function NightScreen({ game, night, onEnd, onSettings }: Props) {
  const { ev } = night;
  const counting = night.mode === "count";
  const level = levelAt(ev, game.now);
  const secos = countOf(ev, "s");
  const sorbos = countOf(ev, "b");
  const sips = `${plural(secos, "seco", "secos")} y ${plural(sorbos, "sorbo", "sorbos")}`;
  const joke = phraseFor(night, level, game.now);

  const one = formatChips(level) === "1";
  const unit = `${one ? "ficha" : "fichas"} ${secos + sorbos ? "o más" : "encima"}`;

  const shareNight = () => {
    if (counting) return share(`Voy ${sips}. ¿Y tú?`);
    const end = /[.?!…]$/.test(joke) ? "" : ".";
    return share(`${joke}${end} Llevo ${formatChips(level)} ${unit}, ¿y tú?`);
  };

  return (
    <div className="scr">
      <div className="top">
        <ShareButton onClick={shareNight} />
        <span />
        <IconButton icon="settings" label="Ajustes" onClick={onSettings} />
        <button onClick={onEnd}>Cerrar noche</button>
      </div>

      {counting ? (
        <div className="face">
          <div className="num">{secos + sorbos}</div>
          <div className="unit">{sips}</div>
        </div>
      ) : (
        <Meter design={game.design} level={level} unit={unit} joke={joke} />
      )}

      <button
        className="lever"
        role="switch"
        aria-checked={counting}
        aria-label="Modo contador"
        onClick={() => game.setMode(counting ? "meter" : "count")}
      >
        <span>Medidor</span>
        <b />
        <span>Contador</span>
      </button>

      <Actions game={game} night={night} counting={counting} />
      <Safe />
    </div>
  );
}

function Actions({ game, night, counting }: { game: Game; night: Night; counting: boolean }) {
  const pending = thirst(night.ev, game.waterEvery);
  const owed = Math.max(0, Math.floor(pending));
  const progress = Math.min(1, Math.max(0, pending));
  return (
    <>
      <div className={owed ? "bub" : "bub off"} role="status">
        {owed > 0 && waterPhrase(night, owed)}
      </div>
      <div className="acts">
        <button className={owed ? "side wat due" : "side wat"} onClick={() => game.add("w")}>
          <svg className="prog" viewBox="0 0 66 66" aria-hidden="true">
            <circle className="r" cx="33" cy="33" r="30" />
            <circle
              className="p"
              cx="33"
              cy="33"
              r="30"
              pathLength="100"
              strokeDasharray="100 100"
              strokeDashoffset={100 - 100 * progress}
            />
          </svg>
          <Icon name="drop" />
          Agua
        </button>
        {counting ? (
          <>
            <button className="go" onClick={() => game.add("s")}>
              Seco
            </button>
            <button className="go sip" onClick={() => game.add("b")}>
              Sorbo
            </button>
          </>
        ) : (
          <button className="go" onClick={() => game.add("d")}>
            Trago
          </button>
        )}
        <button className="side" disabled={!game.canUndo} onClick={game.undo}>
          <Icon name="undo" />
          Quitar
        </button>
      </div>
    </>
  );
}
