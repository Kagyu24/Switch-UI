import { useState } from "react";
import styled, { keyframes, css } from "styled-components";
import { motion } from "framer-motion";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import {
  faGamepad,
  faArrowsRotate,
  faMagnifyingGlass,
  faLink,
  faXmark,
  faPlane,
} from "@fortawesome/free-solid-svg-icons";
import { useSystem } from "../../context/SystemContext";
import { useToast } from "../ui/Toast";
import { ConsoleArt } from "./ConsoleArt";
import { play } from "../../sound/sound";
import { Portal } from "../ui/Portal";
import { useEscape } from "../ui/useEscape";

// The "Controllers" screen from the HOME Menu.
export const ControllerModal = ({ onClose }) => {
  const { airplaneMode } = useSystem();
  const [toast, showToast] = useToast();
  const [rumbling, setRumbling] = useState(false);

  useEscape(onClose);

  // "Find Controllers" makes connected controllers vibrate so you can spot them.
  const findControllers = () => {
    if (airplaneMode) return showToast("Turn off Airplane Mode to find wireless controllers.");
    setRumbling(true);
    // A low buzz, like HD Rumble going off.
    [0, 140, 280, 560, 700].forEach((ms) => setTimeout(() => play("bump"), ms));
    setTimeout(() => setRumbling(false), 1600);
  };

  const options = [
    {
      label: "Change Grip/Order",
      icon: faArrowsRotate,
      onClick: () => showToast("Press L + R on the controller you want to use."),
    },
    { label: "Find Controllers", icon: faMagnifyingGlass, onClick: findControllers },
    {
      label: "Pairing New Controllers",
      icon: faLink,
      onClick: () =>
        showToast(
          airplaneMode
            ? "Turn off Airplane Mode to pair wireless controllers."
            : "Press the SYNC button on the controller you want to pair."
        ),
    },
    { label: "Close", icon: faXmark, onClick: () => onClose() },
  ];

  return (
    <Portal>
      <Backdrop
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        exit={{ opacity: 0 }}
        onClick={() => onClose()}
      >
        <Panel
          role="dialog"
          aria-modal="true"
          aria-label="Controllers"
          initial={{ opacity: 0, y: 20, scale: 0.9 }}
          animate={{ opacity: 1, y: 0, scale: 1 }}
          exit={{ opacity: 0, scale: 0.94, transition: { duration: 0.15 } }}
          transition={{ type: "spring", stiffness: 420, damping: 32 }}
          onClick={(e) => e.stopPropagation()}
        >
          <Status>
            <Section>
              <h2>Console</h2>
              <ConsoleDrawing>
                <ConsoleArt />
              </ConsoleDrawing>
              <Batteries>
                <Battery label="Left Joy-Con" />
                <Battery label="Console" />
                <Battery label="Right Joy-Con" />
              </Batteries>
            </Section>

            <Section>
              <h2>Controllers</h2>
              {airplaneMode ? (
                <Empty>
                  <FontAwesomeIcon icon={faPlane} />
                  Wireless controllers can't be used in Airplane Mode.
                </Empty>
              ) : (
                <ControllerCard $rumbling={rumbling}>
                  <Lights aria-label="Player 1">
                    <span className="on" />
                    <span />
                    <span />
                    <span />
                  </Lights>
                  <FontAwesomeIcon icon={faGamepad} className="pad" />
                  <strong>Pro Controller</strong>
                  <Battery label="Pro Controller" />
                </ControllerCard>
              )}
            </Section>
          </Status>

          <Menu>
            {options.map((o) => (
              <MenuItem key={o.label} type="button" onClick={o.onClick}>
                <FontAwesomeIcon icon={o.icon} fixedWidth />
                {o.label}
              </MenuItem>
            ))}
          </Menu>
        </Panel>
        {toast}
      </Backdrop>
    </Portal>
  );
};

const Battery = ({ label }) => (
  <BatteryIcon role="img" aria-label={`${label} battery full`}>
    <span />
  </BatteryIcon>
);

const Backdrop = styled(motion.div)`
  position: fixed;
  inset: 0;
  z-index: 20;
  display: flex;
  justify-content: center;
  align-items: center;
  padding: 16px;
  background: rgba(0, 0, 0, 0.6);
  backdrop-filter: blur(4px);
`;

const Panel = styled(motion.div)`
  display: grid;
  grid-template-columns: 1fr minmax(240px, 320px);
  width: min(1100px, 100%);
  max-height: 100%;
  overflow: hidden;
  border-radius: 28px;
  background: var(--panel);
  color: var(--text);
  box-shadow: 0 20px 60px rgba(0, 0, 0, 0.5);

  @media (max-width: 760px) {
    grid-template-columns: 1fr;
    overflow-y: auto;
  }
`;

const Status = styled.div`
  display: flex;
  flex-direction: column;
  padding: clamp(18px, 3vw, 36px);
`;

const Section = styled.section`
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: 18px;
  padding: 18px 0 26px;

  & + & {
    border-top: 1px solid var(--line);
  }
  h2 {
    align-self: flex-start;
    font-size: 1.2rem;
    font-weight: 700;
  }
`;

const ConsoleDrawing = styled.div`
  width: min(320px, 80%);
  margin: -20px 0;

  svg {
    display: block;
    width: 100%;
    height: auto;
  }
`;

const Batteries = styled.div`
  display: grid;
  grid-template-columns: repeat(3, 1fr);
  justify-items: center;
  width: min(300px, 75%);
`;

const BatteryIcon = styled.span`
  position: relative;
  display: inline-block;
  width: 30px;
  height: 15px;
  padding: 2px;
  border: 2px solid var(--muted);
  border-radius: 4px;

  &::after {
    content: "";
    position: absolute;
    right: -5px;
    top: 50%;
    width: 3px;
    height: 6px;
    border-radius: 0 2px 2px 0;
    background: var(--muted);
    transform: translateY(-50%);
  }
  span {
    display: block;
    height: 100%;
    border-radius: 1px;
    background: #4cd964;
  }
`;

const rumble = keyframes`
  0%, 100% { transform: translate(0, 0) rotate(0); }
  20% { transform: translate(-3px, 1px) rotate(-2deg); }
  40% { transform: translate(3px, -1px) rotate(2deg); }
  60% { transform: translate(-2px, -1px) rotate(-1deg); }
  80% { transform: translate(2px, 1px) rotate(1deg); }
`;

const ControllerCard = styled.div`
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: 10px;
  padding: 18px 28px;
  border-radius: 18px;
  background: var(--panel-2);
  box-shadow: ${({ $rumbling }) =>
    $rumbling ? "0 0 0 3px var(--accent)" : "inset 0 0 0 1px var(--line)"};
  transition: box-shadow 0.2s ease;

  .pad {
    font-size: 3.6rem;
    ${({ $rumbling }) =>
      $rumbling &&
      css`
        animation: ${rumble} 0.12s linear infinite;
      `}
  }
  strong {
    font-size: 0.95rem;
  }
`;

const Lights = styled.div`
  display: flex;
  gap: 6px;

  span {
    width: 10px;
    height: 10px;
    border-radius: 2px;
    background: var(--toggle-off);
  }
  .on {
    background: #a5f70f;
    box-shadow: 0 0 8px rgba(165, 247, 15, 0.7);
  }
`;

const Empty = styled.p`
  display: flex;
  align-items: center;
  gap: 10px;
  padding: 20px 0;
  color: var(--muted);
`;

const Menu = styled.nav`
  display: flex;
  flex-direction: column;
  justify-content: center;
  gap: 6px;
  padding: 24px 18px;
  background: var(--panel-2);

  @media (max-width: 760px) {
    padding-top: 8px;
  }
`;

const MenuItem = styled.button`
  display: flex;
  align-items: center;
  gap: 14px;
  min-height: 62px;
  padding: 0 18px;
  border: none;
  border-radius: 10px;
  background: none;
  color: var(--accent);
  font-family: inherit;
  font-size: 1.1rem;
  font-weight: 600;
  text-align: left;
  cursor: pointer;
  outline: none;
  transition: background 0.15s ease, box-shadow 0.15s ease;

  &:hover,
  &:focus-visible {
    background: var(--row-hover);
    box-shadow: inset 0 0 0 3px var(--glow-b);
  }
`;
