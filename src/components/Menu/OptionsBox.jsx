import { useState } from "react";
import styled from "styled-components";
import { motion, AnimatePresence } from "framer-motion";
import { Link } from "react-router-dom";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import {
  faNewspaper,
  faBagShopping,
  faImage,
  faGamepad,
  faGear,
  faPowerOff,
} from "@fortawesome/free-solid-svg-icons";
import LinkTP from "../../img/CoverArt/linkTP.webp";
import { QuickSettings } from "./MenuComponents/QuickSettings";
import { ControllerModal } from "../Modals/ControllerModal";
import { selectGlow, tilePop } from "../ui/selectGlow";

export const OptionsBox = () => {
  const [openQuickSettings, setOpenQuickSettings] = useState(false);
  const [openControllers, setOpenControllers] = useState(false);

  // Each bubble either goes to a page (`to`), opens an outside site (`href`)
  // or runs an action (`onClick`).
  const options = [
    { label: "Kagyu's Page", to: "/profile", image: LinkTP },
    { label: "News", to: "/news", icon: faNewspaper, color: "#f95455" },
    { label: "Nintendo eShop", to: "/eshop", icon: faBagShopping, color: "#ff7d00" },
    { label: "Album", to: "/album", icon: faImage, color: "#5acdff" },
    { label: "Controllers", onClick: () => setOpenControllers(true), icon: faGamepad },
    { label: "System Settings", to: "/settings", icon: faGear },
    { label: "Sleep Mode", onClick: () => setOpenQuickSettings(true), icon: faPowerOff },
  ];

  return (
    <>
      <AnimatePresence>
        {openQuickSettings && <QuickSettings key="quick" onClose={() => setOpenQuickSettings(false)} />}
        {openControllers && <ControllerModal key="controllers" onClose={() => setOpenControllers(false)} />}
      </AnimatePresence>

      <Bar
        initial={{ opacity: 0, y: -20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 1.2, delay: 0.6 }}
      >
        {options.map((option, i) => {
          const content = option.image ? (
            <img src={option.image} alt="" draggable="false" />
          ) : (
            <FontAwesomeIcon icon={option.icon} />
          );
          const shared = {
            "aria-label": option.label,
            // Bubbles pop in one after another when the HOME Menu opens.
            initial: { opacity: 0, y: 14, scale: 0.6 },
            animate: { opacity: 1, y: 0, scale: 1 },
            transition: { type: "spring", stiffness: 420, damping: 20, delay: 0.85 + i * 0.05 },
            style: { background: option.color },
          };

          return (
            <Item key={option.label}>
              {option.to ? (
                <Bubble as={MotionLink} to={option.to} {...shared}>
                  {content}
                </Bubble>
              ) : option.href ? (
                <Bubble
                  as={motion.a}
                  href={option.href}
                  target="_blank"
                  rel="noreferrer"
                  {...shared}
                >
                  {content}
                </Bubble>
              ) : (
                <Bubble
                  as={motion.button}
                  type="button"
                  onClick={option.onClick}
                  {...shared}
                >
                  {content}
                </Bubble>
              )}
              <Label>{option.label}</Label>
            </Item>
          );
        })}
      </Bar>
    </>
  );
};

const MotionLink = motion(Link);

const Bar = styled(motion.nav)`
  display: flex;
  justify-content: center;
  align-items: center;
  gap: clamp(10px, 1.8vw, 24px);
  max-width: 100%;
  padding: 12px clamp(14px, 2vw, 26px);
  border-radius: 100px;
  background-color: rgba(255, 255, 255, 0.3);
  box-shadow: 0 0 20px rgba(0, 0, 0, 0.4);

  @media (max-width: 600px) {
    flex-wrap: wrap;
    border-radius: 36px;
  }
`;

const Item = styled.div`
  position: relative;
  display: flex;
  justify-content: center;
`;

const Bubble = styled(motion.div)`
  display: flex;
  justify-content: center;
  align-items: center;
  width: clamp(48px, 5vw, 76px);
  height: clamp(48px, 5vw, 76px);
  padding: 0;
  border: none;
  border-radius: 50%;
  overflow: hidden;
  background-color: rgba(255, 255, 255, 0.3);
  color: #fff;
  font-size: clamp(1.2rem, 1.8vw, 1.8rem);
  cursor: pointer;
  outline: none;
  ${selectGlow}
  ${tilePop}

  img {
    width: 100%;
    height: 100%;
    object-fit: cover;
  }
`;

const Label = styled.span`
  position: absolute;
  top: calc(100% + 10px);
  color: #fff;
  font-size: clamp(0.85rem, 1vw, 1.15rem);
  font-weight: 700;
  white-space: nowrap;
  text-shadow: 1px 3px 8px rgba(0, 0, 0, 0.6);
  opacity: 0;
  pointer-events: none;
  transition: opacity 0.2s ease;

  ${Item}:hover &,
  ${Item}:focus-within & {
    opacity: 1;
  }
`;
