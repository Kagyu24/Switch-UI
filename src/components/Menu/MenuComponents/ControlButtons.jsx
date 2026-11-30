import { useEffect } from "react";
import styled from "styled-components";
import { motion } from "framer-motion";
import { play } from "../../../sound/sound";
import { pressA } from "../../../input/ControllerNavigation";

// "+" on a selected game opens its details, like the console's Options menu.
const openOptions = () => {
  const active = document.activeElement;
  if (active?.dataset.game) active.click();
  else play("bump");
};

// The button hints in the HOME Menu's bottom-right corner. Clicking them, or
// pressing + / Enter, does what they say.
export const ControlButtons = () => {
  useEffect(() => {
    const onKey = (e) => {
      if (e.key === "+" || e.key === "=") openOptions();
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, []);

  return (
    <Controls initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ duration: 1.5, delay: 0.5 }}>
      <Hint type="button" data-sound="none" onMouseDown={(e) => e.preventDefault()} onClick={openOptions}>
        <kbd>+</kbd>
        Options
      </Hint>
      <Hint type="button" data-sound="none" onMouseDown={(e) => e.preventDefault()} onClick={pressA}>
        <kbd>A</kbd>
        Select
      </Hint>
    </Controls>
  );
};

const Controls = styled(motion.div)`
  position: absolute;
  right: 5%;
  bottom: 3%;
  z-index: 2;
  display: flex;
  gap: 10px;
`;

const Hint = styled.button`
  display: flex;
  align-items: center;
  gap: 10px;
  padding: 6px 12px 6px 6px;
  border: none;
  border-radius: 999px;
  background: none;
  color: #fff;
  font-family: inherit;
  font-size: 1.2rem;
  font-weight: 600;
  text-shadow: 1px 5px 10px rgba(0, 0, 0, 0.5);
  cursor: pointer;

  &:hover {
    background: rgba(255, 255, 255, 0.2);
  }
  kbd {
    display: grid;
    place-items: center;
    width: 26px;
    height: 26px;
    border-radius: 50%;
    background: #fff;
    color: #000;
    font-family: inherit;
    font-weight: 800;
    text-shadow: none;
    box-shadow: 1px 3px 10px rgba(0, 0, 0, 0.5);
  }
`;
