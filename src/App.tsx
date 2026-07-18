import { useState } from "react";
import { BottomNav, type Screen } from "./components/BottomNav";
import { HomeScreen } from "./screens/HomeScreen";
import { EmbersScreen } from "./screens/EmbersScreen";
import { SettingsScreen } from "./screens/SettingsScreen";
import { useThemeEffect } from "./lib/useThemeEffect";

function App() {
  useThemeEffect();
  const [screen, setScreen] = useState<Screen>("home");

  return (
    <div className="mx-auto flex min-h-svh w-full max-w-md min-w-0 flex-col" style={{ background: "var(--page-bg)" }}>
      {screen === "home" && <HomeScreen />}
      {screen === "embers" && <EmbersScreen />}
      {screen === "settings" && <SettingsScreen />}
      <BottomNav screen={screen} onChange={setScreen} />
    </div>
  );
}

export default App;
