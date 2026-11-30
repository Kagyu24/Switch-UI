import { useEffect, useRef, useState } from "react";
import { useNavigate } from "react-router-dom";
import styled from "styled-components";
import { motion, AnimatePresence } from "framer-motion";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import {
  faPowerOff,
  faSun,
  faVolumeHigh,
  faVolumeXmark,
  faPlane,
  faGamepad,
} from "@fortawesome/free-solid-svg-icons";
import { useSystem } from "../../../context/SystemContext";
import { Toggle } from "../../ui/Toggle";
import { selectGlow } from "../../ui/selectGlow";
import { Portal } from "../../ui/Portal";
import { useEscape } from "../../ui/useEscape";
import { play } from "../../../sound/sound";

// The Quick Settings panel that slides in from the right.
export const QuickSettings = ({ onClose }) => {
  const navigate = useNavigate();
  const system = useSystem();
  const [sleeping, setSleeping] = useState(false);
  const firstRow = useRef(null);

  // Focus the first option for keyboard users, without letting the browser
  // scroll the page toward the panel while it's still sliding in.
  useEffect(() => {
    firstRow.current?.focus({ preventScroll: true });
  }, []);

  useEscape(onClose);

  // Fade the screen to black, then land on the lock screen.
  const goToSleep = () => {
    setSleeping(true);
    play("sleep");
    setTimeout(() => navigate("/"), 900);
  };

  return (
    <Portal>
      <Backdrop
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        exit={{ opacity: 0 }}
        onClick={() => onClose()}
      />
      <Panel
        role="dialog"
        aria-label="Quick Settings"
        initial={{ x: "100%" }}
        animate={{ x: 0 }}
        exit={{ x: "100%", transition: { duration: 0.2, ease: "easeIn" } }}
        transition={{ type: "spring", stiffness: 380, damping: 38 }}
      >
        <Header>
          <h2>Quick Settings</h2>
          <BButton type="button" onClick={() => onClose()} aria-label="Close" data-sound="back">
            <span>B</span> Back
          </BButton>
        </Header>

        <Row as="button" type="button" onClick={goToSleep} ref={firstRow} data-sound="none">
          <IconCircle>
            <FontAwesomeIcon icon={faPowerOff} />
          </IconCircle>
          <Label>Sleep Mode</Label>
        </Row>

        <Row
          as="button"
          type="button"
          onClick={() => system.update("autoBrightness", !system.autoBrightness)}
          aria-pressed={system.autoBrightness}
        >
          <Label>Auto-Brightness</Label>
          <Toggle on={system.autoBrightness} />
        </Row>

        <SliderRow>
          <FontAwesomeIcon icon={faSun} fixedWidth />
          <Slider
            type="range"
            min="10"
            max="100"
            value={system.brightness}
            disabled={system.autoBrightness}
            onChange={(e) => system.update("brightness", Number(e.target.value))}
            aria-label="Brightness"
            style={{ "--fill": `${((system.brightness - 10) / 90) * 100}%` }}
          />
        </SliderRow>

        <SliderRow>
          <FontAwesomeIcon
            icon={system.volume === 0 ? faVolumeXmark : faVolumeHigh}
            fixedWidth
          />
          <Slider
            type="range"
            min="0"
            max="100"
            value={system.volume}
            onChange={(e) => system.update("volume", Number(e.target.value))}
            aria-label="Volume"
            style={{ "--fill": `${system.volume}%` }}
          />
        </SliderRow>

        <Row
          as="button"
          type="button"
          onClick={() => system.update("airplaneMode", !system.airplaneMode)}
          aria-pressed={system.airplaneMode}
        >
          <Label>
            <FontAwesomeIcon icon={faPlane} fixedWidth /> Airplane Mode
          </Label>
          <Toggle on={system.airplaneMode} />
        </Row>
        <Note>
          If you turn Airplane Mode on, you will no longer be able to use
          wireless controllers.
        </Note>

        <Footer>
          <FontAwesomeIcon icon={faGamepad} />
          <span>
            {system.airplaneMode ? "No controllers connected" : "1 controller connected"}
          </span>
        </Footer>
      </Panel>

      <AnimatePresence>
        {sleeping && (
          <Blackout
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.8 }}
          />
        )}
      </AnimatePresence>
    </Portal>
  );
};

const Backdrop = styled(motion.div)`
  position: fixed;
  inset: 0;
  z-index: 20;
  background: rgba(0, 0, 0, 0.45);
`;

const Panel = styled(motion.aside)`
  position: fixed;
  top: 0;
  right: 0;
  bottom: 0;
  z-index: 21;
  display: flex;
  flex-direction: column;
  width: min(420px, 100vw);
  overflow-y: auto;
  padding: 0 24px 24px;
  background: var(--panel);
  color: var(--text);
  box-shadow: -10px 0 40px rgba(0, 0, 0, 0.4);
`;

const Header = styled.div`
  display: flex;
  justify-content: space-between;
  align-items: center;
  padding: 26px 0 18px;
  margin-bottom: 8px;
  border-bottom: 1px solid var(--line);

  h2 {
    font-size: 1.4rem;
    font-weight: 700;
  }
`;

const BButton = styled.button`
  display: flex;
  align-items: center;
  gap: 8px;
  padding: 6px 10px;
  border: none;
  border-radius: 999px;
  background: none;
  color: var(--text);
  font-family: inherit;
  font-size: 0.95rem;
  font-weight: 600;
  cursor: pointer;

  span {
    display: grid;
    place-items: center;
    width: 26px;
    height: 26px;
    border-radius: 50%;
    background: var(--text);
    color: var(--panel);
    font-weight: 800;
  }
  &:hover {
    background: var(--row-hover);
  }
`;

const Row = styled.div`
  display: flex;
  justify-content: space-between;
  align-items: center;
  gap: 14px;
  width: 100%;
  min-height: 64px;
  padding: 0 14px;
  margin-top: 6px;
  border: none;
  border-radius: 8px;
  background: none;
  color: var(--text);
  font-family: inherit;
  text-align: left;
  cursor: pointer;
  outline: none;
  transition: background 0.15s ease;

  &:hover,
  &:focus-visible {
    background: var(--row-hover);
  }
  ${selectGlow}
`;

const IconCircle = styled.span`
  display: grid;
  place-items: center;
  width: 40px;
  height: 40px;
  border-radius: 50%;
  border: 2px solid var(--accent);
  color: var(--accent);
`;

const Label = styled.span`
  flex: 1;
  font-size: 1.15rem;
  font-weight: 500;

  svg {
    margin-right: 8px;
    opacity: 0.8;
  }
`;

const SliderRow = styled.div`
  display: flex;
  align-items: center;
  gap: 16px;
  min-height: 64px;
  padding: 0 14px;
  border-top: 1px solid var(--line);
  font-size: 1.25rem;

  &:first-of-type {
    border-top: none;
  }
`;

const Slider = styled.input`
  flex: 1;
  height: 6px;
  border-radius: 999px;
  appearance: none;
  background: linear-gradient(
    to right,
    var(--accent) var(--fill),
    var(--toggle-off) var(--fill)
  );
  cursor: pointer;

  &::-webkit-slider-thumb {
    appearance: none;
    width: 24px;
    height: 24px;
    border-radius: 50%;
    background: #fff;
    box-shadow: 0 1px 5px rgba(0, 0, 0, 0.4);
  }
  &::-moz-range-thumb {
    width: 24px;
    height: 24px;
    border: none;
    border-radius: 50%;
    background: #fff;
    box-shadow: 0 1px 5px rgba(0, 0, 0, 0.4);
  }
  &:disabled {
    opacity: 0.4;
    cursor: not-allowed;
  }
`;

const Note = styled.p`
  padding: 4px 14px 16px;
  border-bottom: 1px solid var(--line);
  color: var(--muted);
  font-size: 0.9rem;
  line-height: 1.5;
`;

const Footer = styled.div`
  display: flex;
  align-items: center;
  gap: 12px;
  margin-top: auto;
  padding: 20px 14px 0;
  color: var(--muted);
  font-size: 0.95rem;

  svg {
    font-size: 1.5rem;
  }
`;

const Blackout = styled(motion.div)`
  position: fixed;
  inset: 0;
  z-index: 999;
  background: #000;
`;
