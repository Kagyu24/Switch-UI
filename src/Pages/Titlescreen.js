import React, { useCallback, useEffect, useRef, useState } from "react";
import { useNavigate } from "react-router-dom";
import styled from "styled-components";
import { motion, AnimatePresence } from "framer-motion";
import "./globalstyle.css";
import { Circles } from "../components/Circles";
import { StatusBar } from "../components/ui/StatusBar";
import { useSystem } from "../context/SystemContext";

const PRESSES_NEEDED = 3;

// Like the console: press the same button three times to unlock.
// Works with the A key, Enter/Space, or tapping/clicking anywhere.
const Titlescreen = () => {
  const navigate = useNavigate();
  const { lockInSleep } = useSystem();
  const needed = lockInSleep ? PRESSES_NEEDED : 1;
  const [presses, setPresses] = useState(0);
  const resetTimer = useRef(null);
  const now = useNow();

  const press = useCallback(() => {
    setPresses((count) => Math.min(count + 1, needed));
    // Forget the presses if the player stops halfway, like the real thing.
    clearTimeout(resetTimer.current);
    resetTimer.current = setTimeout(() => setPresses(0), 1500);
  }, [needed]);

  useEffect(() => {
    if (presses < needed) return;
    clearTimeout(resetTimer.current);
    const t = setTimeout(() => navigate("/menu"), 350);
    return () => clearTimeout(t);
  }, [presses, needed, navigate]);

  useEffect(() => {
    const onKey = (e) => {
      if (e.repeat) return;
      if (["a", "A", "Enter", " "].includes(e.key)) {
        e.preventDefault();
        press();
      }
    };
    window.addEventListener("keydown", onKey);
    return () => {
      window.removeEventListener("keydown", onKey);
      clearTimeout(resetTimer.current);
    };
  }, [press]);

  const unlocked = presses >= needed;

  return (
    <Screen
      className="body"
      onClick={press}
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0, scale: 1.04 }}
      transition={{ duration: 0.5 }}
    >
      <Circles />
      <StatusBar />

      <Logo
        initial={{ opacity: 0, y: 20 }}
        animate={unlocked ? { opacity: 0, y: -20 } : { opacity: 1, y: 0 }}
        transition={{ duration: unlocked ? 0.3 : 1.2, delay: unlocked ? 0 : 0.3 }}
      >
        <span>Nintendo</span>
        <strong>Switch</strong>
      </Logo>

      <DateTime
        initial={{ opacity: 0, x: -20 }}
        animate={{ opacity: 1, x: 0 }}
        transition={{ duration: 1, delay: 0.6 }}
      >
        <time>
          {now.toLocaleTimeString("en-US", { hour: "numeric", minute: "2-digit" }).replace(/\s?[AP]M$/, "")}
        </time>
        <span>
          {now.toLocaleDateString("en-US", { weekday: "long", month: "long", day: "numeric" })}
        </span>
      </DateTime>

      <Prompt
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 1, delay: 0.9 }}
      >
        <AButton
          type="button"
          aria-label="Press A"
          animate={presses > 0 ? { scale: [1, 0.85, 1] } : { scale: 1 }}
          key={presses}
          transition={{ duration: 0.2 }}
          onClick={(e) => {
            e.stopPropagation();
            press();
          }}
        >
          A
        </AButton>
        <PromptText>
          {needed > 1 ? "Smash A three times to unlock!" : "Press A to unlock"}
        </PromptText>
        {needed > 1 && (
          <Dots aria-hidden="true">
            {Array.from({ length: needed }, (_, i) => (
              <Dot key={i} $filled={i < presses} />
            ))}
          </Dots>
        )}
      </Prompt>

      <AnimatePresence>
        {unlocked && (
          <Flash
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.35 }}
          />
        )}
      </AnimatePresence>
    </Screen>
  );
};

// Re-renders every few seconds so the big clock stays current.
const useNow = () => {
  const [now, setNow] = useState(new Date());
  useEffect(() => {
    const id = setInterval(() => setNow(new Date()), 5000);
    return () => clearInterval(id);
  }, []);
  return now;
};

export default Titlescreen;

const Screen = styled(motion.div)`
  cursor: pointer;
  min-height: 100vh;
  min-height: 100dvh;
`;

const Logo = styled(motion.h1)`
  position: absolute;
  top: 42%;
  left: 50%;
  translate: -50% -50%;
  z-index: 2;
  display: flex;
  flex-direction: column;
  align-items: center;
  line-height: 1;
  text-transform: uppercase;
  font-weight: 800;
  text-shadow: 1px 5px 10px rgba(0, 0, 0, 0.45);
  white-space: nowrap;

  span {
    font-size: clamp(1.6rem, 4.5vw, 4.5rem);
    letter-spacing: 0.3em;
    margin-right: -0.3em;
  }
  strong {
    font-size: clamp(3rem, 8vw, 8rem);
    letter-spacing: 0.15em;
    margin-right: -0.15em;
  }
`;

const DateTime = styled(motion.div)`
  position: absolute;
  left: 6%;
  bottom: 9%;
  z-index: 2;
  display: flex;
  flex-direction: column;
  text-shadow: 1px 5px 10px rgba(0, 0, 0, 0.4);

  time {
    font-size: clamp(3rem, 7vw, 6.5rem);
    font-weight: 300;
    line-height: 1;
    letter-spacing: -0.02em;
  }
  span {
    margin-top: 6px;
    font-size: clamp(1rem, 1.6vw, 1.5rem);
    font-weight: 600;
  }

  @media (max-width: 640px) {
    left: 50%;
    bottom: 26%;
    translate: -50% 0;
    align-items: center;
  }
`;

const Prompt = styled(motion.div)`
  position: absolute;
  right: 6%;
  bottom: 10%;
  z-index: 2;
  display: grid;
  grid-template-columns: auto auto;
  align-items: center;
  column-gap: 12px;
  row-gap: 10px;

  @media (max-width: 640px) {
    right: 50%;
    bottom: 9%;
    translate: 50% 0;
  }
`;

const AButton = styled(motion.button)`
  display: flex;
  justify-content: center;
  align-items: center;
  width: 44px;
  height: 44px;
  border: none;
  border-radius: 50%;
  background: #fff;
  color: #000;
  font-family: inherit;
  font-size: 1.1rem;
  font-weight: 800;
  box-shadow: 1px 3px 10px rgba(0, 0, 0, 0.45);
  cursor: pointer;
`;

const PromptText = styled.p`
  font-size: clamp(1rem, 1.4vw, 1.3rem);
  font-weight: 700;
  white-space: nowrap;
  text-shadow: 1px 5px 10px rgba(0, 0, 0, 0.5);
`;

const Dots = styled.div`
  grid-column: 2;
  display: flex;
  gap: 8px;
`;

const Dot = styled.span`
  width: 12px;
  height: 12px;
  border-radius: 50%;
  border: 2px solid #fff;
  background: ${({ $filled }) => ($filled ? "#fff" : "transparent")};
  box-shadow: 0 2px 6px rgba(0, 0, 0, 0.3);
  transition: background 0.15s ease;
`;

const Flash = styled(motion.div)`
  position: fixed;
  inset: 0;
  z-index: 5;
  background: rgba(255, 255, 255, 0.35);
  pointer-events: none;
`;
