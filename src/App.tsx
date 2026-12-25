import { useEffect, useState, type CSSProperties } from "react";
import { ShareSheet } from "./components/ShareSheet";
import { paletteOf, surfaceOf } from "./lib/looks";
import { isStale } from "./lib/night";
import { End } from "./screens/End";
import { History } from "./screens/History";
import { NightScreen } from "./screens/NightScreen";
import { Settings } from "./screens/Settings";
import { Start } from "./screens/Start";
import { useGame } from "./useGame";

type View = "main" | "end" | "history" | "settings";

/** Las pantallas usan el historial del navegador: así el botón atrás de Android funciona. */
function useView() {
  const read = () => (history.state?.view as View | undefined) ?? "main";
  const [view, setView] = useState<View>(read);
  useEffect(() => {
    const onPop = () => setView(read());
    window.addEventListener("popstate", onPop);
    return () => window.removeEventListener("popstate", onPop);
  }, []);
  const open = (next: View) => {
    history.pushState({ view: next }, "");
    setView(next);
  };
  return { view, open, back: () => history.back() };
}

export function App() {
  const game = useGame();
  const { view, open, back } = useView();
  const [resumed, setResumed] = useState(false);
  const [message, setMessage] = useState<string | null>(null);
  const { night } = game;

  // Una noche olvidada (8 horas sin tocar nada) abre directo en el cierre.
  const forgotten = night !== null && !resumed && isStale(night, game.now);
  const counting = view === "main" && night?.mode === "count" && !forgotten;

  const palette = paletteOf(game.palette);
  const surface = surfaceOf(game.design, palette, counting);
  useEffect(() => {
    document.documentElement.style.background = surface;
    document.querySelector('meta[name="theme-color"]')?.setAttribute("content", surface);
  }, [surface]);

  const colors = {
    "--bg": palette.bg,
    "--ink": palette.ink,
    "--main": palette.main,
    "--act": palette.act,
    "--onact": palette.onact,
    "--night": palette.night,
    "--glow": palette.glow,
    "--water": palette.water,
  } as CSSProperties;

  const screen = () => {
    if (view === "settings") {
      return <Settings game={game} onBack={back} onHistory={() => open("history")} />;
    }
    if (view === "history") return <History game={game} onBack={back} />;
    if (!night) {
      return (
        <Start
          game={game}
          onShare={setMessage}
          onHistory={() => open("history")}
          onSettings={() => open("settings")}
        />
      );
    }
    if (view === "end" || forgotten) {
      return (
        <End
          night={night}
          onShare={setMessage}
          onSave={() => {
            game.finish();
            setResumed(false);
            if (view === "end") back();
          }}
          onBack={() => (view === "end" ? back() : setResumed(true))}
        />
      );
    }
    return <NightScreen game={game} night={night} onShare={setMessage} onEnd={() => open("end")} />;
  };

  return (
    <div className="look" style={colors}>
      <main className={`app d-${game.design} ${counting ? "count" : ""}`}>
        {screen()}
        <ShareSheet message={message} onClose={() => setMessage(null)} />
      </main>
    </div>
  );
}
