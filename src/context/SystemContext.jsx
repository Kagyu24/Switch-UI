import { createContext, useContext, useEffect, useState } from "react";
import { setSoundSettings } from "../sound/sound";
import { InteractionFeedback } from "../sound/InteractionFeedback";

// "Console" state shared by the whole UI: the theme picked in System Settings,
// the brightness slider in Quick Settings, airplane mode, and so on.
// It's saved in the browser so it survives a page refresh.

const defaults = {
  theme: "black", // "black" | "white"  (Basic Black / Basic White)
  brightness: 100, // 10 - 100
  volume: 70, // 0 - 100
  autoBrightness: false,
  airplaneMode: false,
  showBatteryPercent: true,
  lockInSleep: true, // Require the A button three times on the lock screen
  nickname: "Big Mongo",
  favorites: [], // game ids hearted in the game popup
  soundEffects: true,
};

const STORAGE_KEY = "switch-ui-system";

const load = () => {
  try {
    return { ...defaults, ...JSON.parse(localStorage.getItem(STORAGE_KEY)) };
  } catch {
    return defaults;
  }
};

const SystemContext = createContext(null);

export const SystemProvider = ({ children }) => {
  const [system, setSystem] = useState(load);

  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(system));
    } catch {
      // Storage can be unavailable (private browsing); the UI still works.
    }
    document.documentElement.dataset.theme = system.theme;
    // The Quick Settings volume slider controls the UI sounds.
    setSoundSettings({ enabled: system.soundEffects, volume: system.volume / 100 });
  }, [system]);

  const update = (key, value) =>
    setSystem((prev) => ({ ...prev, [key]: value }));

  const toggleFavorite = (gameId) =>
    setSystem((prev) => ({
      ...prev,
      favorites: prev.favorites.includes(gameId)
        ? prev.favorites.filter((id) => id !== gameId)
        : [...prev.favorites, gameId],
    }));

  return (
    <SystemContext.Provider value={{ ...system, update, toggleFavorite }}>
      {children}
      <InteractionFeedback />
      <BrightnessOverlay brightness={system.autoBrightness ? brightnessForTimeOfDay() : system.brightness} />
    </SystemContext.Provider>
  );
};

export const useSystem = () => useContext(SystemContext);

// Auto-Brightness: full brightness in the day, dimmer in the evening and at
// night (it's checked again whenever the console state changes).
const brightnessForTimeOfDay = () => {
  const hour = new Date().getHours();
  if (hour >= 7 && hour < 19) return 100;
  if (hour >= 19 && hour < 22) return 80;
  return 60;
};

// Dims the whole screen like lowering the console's backlight.
const BrightnessOverlay = ({ brightness }) => (
  <div
    aria-hidden="true"
    style={{
      position: "fixed",
      inset: 0,
      zIndex: 1000,
      pointerEvents: "none",
      background: "#000",
      opacity: (100 - brightness) / 100 * 0.85,
      transition: "opacity 0.15s linear",
    }}
  />
);
