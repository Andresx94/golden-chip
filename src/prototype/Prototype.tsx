import { AnimatePresence, MotionConfig, motion } from "framer-motion";
import { StoreProvider, useStore } from "./store";
import { PhoneFrame, StatusBar } from "./components/PhoneFrame";
import { SplashScreen, WelcomeScreen, ChooseNightScreen } from "./screens/Onboarding";
import { Dashboard } from "./screens/Dashboard";
import { AddDrinkSheet, DrinkDetailsScreen, ChipCeremonyScreen } from "./screens/DrinkFlow";
import { WaterScreen, FoodScreen } from "./screens/WaterFood";
import { TimelineScreen, MoodScreen, NudgesScreen } from "./screens/TimelineMoodNudges";
import { SummaryScreen, HistoryScreen } from "./screens/SummaryHistory";
import { SettingsScreen, ThemesScreen } from "./screens/SettingsDesign";
import type { ScreenId } from "./types";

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

function Screens() {
  const { screen } = useStore();

  return (
    <>
      <StatusBar dark={screen === "summary"} />
      {/* En el teléfono, deja libre la barra de estado y la barra de gestos. */}
      <div
        className="absolute inset-x-0"
        style={{
          top: "env(safe-area-inset-top, 0px)",
          bottom: "env(safe-area-inset-bottom, 0px)",
        }}
      >
        <AnimatePresence mode="wait">
          <motion.div
            key={screen === "addDrink" ? "dashboard" : screen}
            initial={{ opacity: 0, scale: 0.995 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0, scale: 1.005 }}
            transition={{ duration: 0.35, ease: [0.16, 1, 0.3, 1] }}
            className="absolute inset-0"
          >
            {renderScreen(screen)}
          </motion.div>
        </AnimatePresence>
      </div>
    </>
  );
}

function renderScreen(screen: ScreenId) {
  switch (screen) {
    case "splash":
      return <SplashScreen />;
    case "welcome":
      return <WelcomeScreen />;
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
    case "drinkDetails":
      return <DrinkDetailsScreen />;
    case "chipAnim":
      return <ChipCeremonyScreen />;
    case "water":
      return <WaterScreen />;
    case "food":
      return <FoodScreen />;
    case "timeline":
      return <TimelineScreen />;
    case "mood":
      return <MoodScreen />;
    case "nudges":
      return <NudgesScreen />;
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
