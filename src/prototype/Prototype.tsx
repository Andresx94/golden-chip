import { AnimatePresence, motion } from "framer-motion";
import { StoreProvider, useStore } from "./store";
import { PhoneFrame, StatusBar } from "./components/PhoneFrame";
import { SplashScreen, WelcomeScreen, ChooseNightScreen } from "./screens/Onboarding";
import { Dashboard } from "./screens/Dashboard";
import { AddDrinkSheet, DrinkDetailsScreen, ChipCeremonyScreen } from "./screens/DrinkFlow";
import { WaterScreen, FoodScreen } from "./screens/WaterFood";
import { TimelineScreen, MoodScreen, NudgesScreen } from "./screens/TimelineMoodNudges";
import { SummaryScreen, HistoryScreen } from "./screens/SummaryHistory";
import { SettingsScreen, DesignSystemScreen, AppearanceScreen, ThemesScreen } from "./screens/SettingsDesign";

export function Prototype() {
  return (
    <StoreProvider>
      <PhoneFrame>
        <Screens />
      </PhoneFrame>
    </StoreProvider>
  );
}

function Screens() {
  const { screen } = useStore();
  const darkStatus = screen === "summary";

  return (
    <>
      <StatusBar dark={darkStatus} />
      <div className="absolute inset-0 pointer-events-none" />
      <AnimatePresence mode="wait">
        <motion.div
          key={screen}
          initial={{ opacity: 0, scale: 0.995 }}
          animate={{ opacity: 1, scale: 1 }}
          exit={{ opacity: 0, scale: 1.005 }}
          transition={{ duration: 0.45, ease: [0.16, 1, 0.3, 1] }}
          className="absolute inset-0"
        >
          {renderScreen(screen)}
        </motion.div>
      </AnimatePresence>
    </>
  );
}

function renderScreen(screen: string) {
  switch (screen) {
    case "splash": return <SplashScreen />;
    case "welcome": return <WelcomeScreen />;
    case "choose": return <ChooseNightScreen />;
    case "dashboard": return <Dashboard />;
    case "addDrink": return (<><Dashboard /><AddDrinkSheet /></>);
    case "drinkDetails": return <DrinkDetailsScreen />;
    case "chipAnim": return <ChipCeremonyScreen />;
    case "water": return <WaterScreen />;
    case "food": return <FoodScreen />;
    case "timeline": return <TimelineScreen />;
    case "mood": return <MoodScreen />;
    case "nudges": return <NudgesScreen />;
    case "summary": return <SummaryScreen />;
    case "history": return <HistoryScreen />;
    case "settings": return <SettingsScreen />;
    case "appearance": return <AppearanceScreen />;
    case "themes": return <ThemesScreen />;
    case "designSystem": return <DesignSystemScreen />;
    default: return <Dashboard />;
  }
}
