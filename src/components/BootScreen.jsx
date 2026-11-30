import { useEffect, useState } from "react";
import styled from "styled-components";
import { motion, AnimatePresence } from "framer-motion";
import { SwitchLogo } from "./ui/SwitchLogo";
import { Wordmark } from "./ui/Wordmark";
import { Circles } from "./Circles";

const SEEN_KEY = "switch-ui-booted";

// Skipped if it already played this visit, or if the system asks for reduced
// motion (it's a purely decorative animation).
const shouldSkip = () => {
  if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return true;
  try {
    return sessionStorage.getItem(SEEN_KEY) === "1";
  } catch {
    return false;
  }
};

// How long each part of start-up lasts (ms).
const LOGO_TIME = 2600; // logo snaps together and the name fades in
const PAUSE_TIME = 1800; // logo fades away, leaving just the backdrop

// The power-on screen, on the same backdrop as the rest of the app: the logo
// halves click together and the name fades in, then everything fades away to
// a moment of plain backdrop before the lock screen fades in.
// Any key or click skips straight to the lock screen.
export const BootScreen = () => {
  const [phase, setPhase] = useState(() => (shouldSkip() ? "done" : "logo")); // "logo" | "pause" | "done"

  useEffect(() => {
    if (phase === "done") {
      try {
        sessionStorage.setItem(SEEN_KEY, "1");
      } catch {
        // Without storage it simply shows again next visit.
      }
      return;
    }
    const next = setTimeout(() => setPhase(phase === "logo" ? "pause" : "done"), phase === "logo" ? LOGO_TIME : PAUSE_TIME);
    const skip = () => setPhase("done");
    window.addEventListener("keydown", skip);
    window.addEventListener("pointerdown", skip);
    return () => {
      clearTimeout(next);
      window.removeEventListener("keydown", skip);
      window.removeEventListener("pointerdown", skip);
    };
  }, [phase]);

  return (
    <AnimatePresence>
      {phase !== "done" && (
        // Fading this backdrop out is what makes the lock screen fade in.
        <Screen exit={{ opacity: 0 }} transition={{ duration: 0.9, ease: "easeInOut" }} aria-label="Starting up">
          <Content animate={{ opacity: phase === "pause" ? 0 : 1 }} transition={{ duration: 0.6 }}>
            <Circles />
            <Logo size={140} snap />
            <Wordmark
              size="clamp(1.8rem, 4.5vw, 3rem)"
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.9, duration: 0.5 }}
            />
          </Content>
        </Screen>
      )}
    </AnimatePresence>
  );
};

const Screen = styled(motion.div)`
  position: fixed;
  inset: 0;
  z-index: 2000;
  overflow: hidden;
  background: var(--app-background), var(--app-background), var(--app-base);
  background-attachment: fixed;
  color: #fff;
`;

// Everything on top of the backdrop; fades out on its own during the pause.
const Content = styled(motion.div)`
  position: absolute;
  inset: 0;
  display: flex;
  flex-direction: column;
  justify-content: center;
  align-items: center;
  gap: 28px;
`;

const Logo = styled(SwitchLogo)`
  position: relative;
  width: clamp(90px, 14vw, 140px);
  height: auto;
  filter: drop-shadow(1px 6px 14px rgba(0, 0, 0, 0.35));
`;

