import { AnimatePresence, MotionConfig, motion } from "framer-motion";
import { StoreProvider, useStore } from "./store";
import { PhoneFrame, StatusBar } from "./components/PhoneFrame";
import { LivingSky } from "./components/LivingSky";
import { Toast } from "./components/Toast";
import { SplashScreen, WelcomeScreen, GuideScreen, ChooseNightScreen } from "./screens/Onboarding";
import { Dashboard } from "./screens/Dashboard";
import { AddDrinkSheet, FoodSheet, ChipCeremonyScreen } from "./screens/DrinkFlow";
import { TimelineScreen, MoodScreen } from "./screens/MyNight";
import { SummaryScreen, HistoryScreen } from "./screens/SummaryHistory";
import { SettingsScreen, ThemesScreen } from "./screens/SettingsDesign";
import type { ScreenId, SkyPhase } from "./types";

export function Prototype() {
  return (
    <StoreProvider>
      <Motion>
        <PhoneFrame>
          <Screens />
        </PhoneFrame>
      </Motion>
    </StoreProvider>
  );
}

function Motion({ children }: { children: React.ReactNode }) {
  const { prefs } = useStore();
  return (
    <MotionConfig reducedMotion={prefs.reduceMotion ? "always" : "user"}>{children}</MotionConfig>
  );
}

/** El cielo de cada pantalla: la bienvenida y el resumen tienen el suyo; el resto sigue la hora. */
function skyFor(screen: ScreenId, current: SkyPhase): SkyPhase {
  switch (screen) {
    case "splash":
    case "summary":
      return "goldenHour";
    case "welcome":
      return "sunset";
    case "guide":
    case "choose":
      return "blueHour";
    default:
      return current;
  }
}

/** Las hojas (+ Trago, + Comida) se abren sobre el tablero sin cambiar de pantalla. */
function screenKey(screen: ScreenId) {
  return screen === "addDrink" || screen === "food" ? "dashboard" : screen;
}

function Screens() {
  const { screen, skyPhase } = useStore();

  return (
    <>
      {/* Un solo cielo para toda la app: no se vuelve a crear al cambiar de pantalla. */}
      <LivingSky phase={skyFor(screen, skyPhase)} />
      <StatusBar dark={screen === "summary"} />
      {/* En el teléfono, deja libre la barra de estado y la barra de gestos. */}
      <div
        className="absolute inset-x-0"
        style={{
          top: "env(safe-area-inset-top, 0px)",
          bottom: "env(safe-area-inset-bottom, 0px)",
        }}
      >
        {/* Sin "wait": la pantalla nueva entra mientras la anterior se va. */}
        <AnimatePresence initial={false}>
          <motion.div
            key={screenKey(screen)}
            initial={{ opacity: 0 }}
            animate={{ opacity: 1, transition: { duration: 0.18, ease: "easeOut" } }}
            exit={{ opacity: 0, transition: { duration: 0.1, ease: "linear" } }}
            className="absolute inset-0"
          >
            {renderScreen(screen)}
          </motion.div>
        </AnimatePresence>
      </div>
      <Toast />
    </>
  );
}

function renderScreen(screen: ScreenId) {
  switch (screen) {
    case "splash":
      return <SplashScreen />;
    case "welcome":
      return <WelcomeScreen />;
    case "guide":
      return <GuideScreen />;
    case "choose":
      return <ChooseNightScreen />;
    case "dashboard":
      return <Dashboard />;
    case "addDrink":
      return (
        <>
          <Dashboard />
          <AddDrinkSheet />
        </>
      );
    case "food":
      return (
        <>
          <Dashboard />
          <FoodSheet />
        </>
      );
    case "chipAnim":
      return <ChipCeremonyScreen />;
    case "timeline":
      return <TimelineScreen />;
    case "mood":
      return <MoodScreen />;
    case "summary":
      return <SummaryScreen />;
    case "history":
      return <HistoryScreen />;
    case "settings":
      return <SettingsScreen />;
    case "themes":
      return <ThemesScreen />;
    default:
      return <Dashboard />;
  }
}
