import { NightFacts } from "../components/NightFacts";
import { ShareButton } from "../components/ui";
import { closeNight, countOf, type Night } from "../lib/night";
import { endPhrase } from "../lib/phrases";

type Props = {
  night: Night;
  onShare: (message: string) => void;
  onSave: () => void;
  onBack: () => void;
};

/** Cierre: lo que dijiste contra lo que tomaste. Es el único lugar donde aparece el plan. */
export function End({ night, onShare, onSave, onBack }: Props) {
  const summary = closeNight(night);
  const { drinks, plan } = summary;
  const sips = countOf(night.ev, "s") + countOf(night.ev, "b");
  const phrase = endPhrase(drinks, plan, sips, night.start);
  const empty = night.ev.length === 0;
  return (
    <div className="scr">
      <div className="top">
        <ShareButton onClick={() => onShare(`Dije ${plan}, tomé ${drinks}. ${phrase} ¿Y tú?`)} />
      </div>
      <div className="mid">
        <h1>
          Dijiste {plan}.
          <br />
          Tomaste {drinks}.
        </h1>
        <p className="lead">{phrase}</p>
        <NightFacts night={summary} />
      </div>
      <button className="wide" onClick={onSave}>
        {empty ? "Terminar" : "Guardar la noche"}
      </button>
      <button className="wide ghost" onClick={onBack}>
        Volver a la noche
      </button>
    </div>
  );
}
