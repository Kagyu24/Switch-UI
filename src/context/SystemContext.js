import React, { createContext, useContext, useEffect, useState } from "react";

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
  }, [system]);

  const update = (key, value) =>
    setSystem((prev) => ({ ...prev, [key]: value }));

  return (
    <SystemContext.Provider value={{ ...system, update }}>
      {children}
      <BrightnessOverlay brightness={system.brightness} />
    </SystemContext.Provider>
  );
};

export const useSystem = () => useContext(SystemContext);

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
