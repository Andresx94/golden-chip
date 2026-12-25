import { Burn } from "../components/Burn";
import { Liquid, Meter } from "../components/Meter";
import { Swipe } from "../components/Swipe";
import { Icon, IconButton, Safe } from "../components/ui";
import { BURNS, DESIGNS, PALETTES, paletteOf, swatch } from "../lib/looks";
import { countOf, formatChips, levelAt, plural, thirst, type Night } from "../lib/night";
import { phraseFor, waterPhrase } from "../lib/phrases";
import type { Game } from "../useGame";

type Props = { game: Game; night: Night; onShare: (message: string) => void; onEnd: () => void };

export function NightScreen({ game, night, onShare, onEnd }: Props) {
  const { ev } = night;
  const counting = night.mode === "count";
  const level = levelAt(ev, game.now);
  const secos = countOf(ev, "s");
  const sorbos = countOf(ev, "b");
  const sips = `${plural(secos, "seco", "secos")} y ${plural(sorbos, "sorbo", "sorbos")}`;
  const joke = phraseFor(night, level, game.now);

  const one = formatChips(level) === "1";
  const unit = `${one ? "ficha" : "fichas"} ${secos + sorbos ? "o más" : "encima"}`;

  // Las tarjetas se asoman al empezar cada noche, y siempre si la persona aún no deslizó ninguna.
  const showSwipe = ev.length === 0 || !game.swiped;

  const palette = paletteOf(game.palette);
  const nextColor = PALETTES[(PALETTES.indexOf(palette) + 1) % PALETTES.length];

  const shareNight = () => {
    if (counting) return onShare(`Voy ${sips}. ¿Y tú?`);
    const end = /[.?!…]$/.test(joke) ? "" : ".";
    return onShare(`${joke}${end} Llevo ${formatChips(level)} ${unit}, ¿y tú?`);
  };

  return (
    <div className="scr">
      <div className="top">
        <IconButton icon="share" label="Compartir" onClick={shareNight} />
        <button
          className="icon hue"
          aria-label={`Color ${palette.name}. Cambiar a ${nextColor.name}`}
          onClick={() => game.patch({ palette: nextColor.id })}
        >
          <i style={{ background: swatch(palette) }} />
        </button>
        <span />
        <button className="end" onClick={onEnd}>
          <Icon name="moon" />
          Terminar noche
        </button>
      </div>

      {counting ? (
        <>
          <div className="face">
            <div className="num">{secos + sorbos}</div>
            <div className="unit">{sips}</div>
          </div>
          <Burn kind={game.burn} night={night} counting />
        </>
      ) : (
        <>
          <Liquid design={game.design} level={level} />
          <Swipe
            name="Diseño"
            className="card-face"
            list={DESIGNS}
            id={game.design}
            peek={showSwipe}
            delay={500}
            onChange={(design) => game.patch({ design, swiped: true })}
          >
            <Meter design={game.design} level={level} unit={unit} joke={joke} />
          </Swipe>
          <Swipe
            name="Temporizador"
            className="card-burn"
            list={BURNS}
            id={game.burn}
            peek={showSwipe}
            delay={850}
            onChange={(burn) => game.patch({ burn, swiped: true })}
          >
            <Burn kind={game.burn} night={night} />
          </Swipe>
        </>
      )}

      <Actions game={game} night={night} counting={counting} />
      <button
        className="lever"
        role="switch"
        aria-checked={counting}
        aria-label="Modo contador"
        onClick={() => game.setMode(counting ? "meter" : "count")}
      >
        <b />
        <span>Medidor</span>
        <span>Contador</span>
      </button>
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
