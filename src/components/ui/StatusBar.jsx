import styled from "styled-components";
import { motion } from "framer-motion";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faPlane, faWifi } from "@fortawesome/free-solid-svg-icons";
import { useSystem } from "../../context/SystemContext";
import { useNow, formatTime } from "./useNow";

// The clock / Wi-Fi / battery cluster in the top-right corner.
// `inline` renders it in place (e.g. inside a title bar) instead of pinned
// to the corner of the screen.
export const StatusBar = ({ inline = false }) => {
  const { airplaneMode, showBatteryPercent } = useSystem();
  const now = useNow();

  return (
    <Bar
      $inline={inline}
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      transition={{ duration: 1, delay: 0.2 }}
    >
      <time>{formatTime(now)}</time>
      <FontAwesomeIcon
        icon={airplaneMode ? faPlane : faWifi}
        title={airplaneMode ? "Airplane Mode on" : "Wi-Fi connected"}
      />
      <Battery>
        {showBatteryPercent && <span>100%</span>}
        <BatteryIcon aria-label="Battery full">
          <span />
        </BatteryIcon>
      </Battery>
    </Bar>
  );
};

const Bar = styled(motion.div)`
  display: flex;
  align-items: center;
  gap: 12px;
  z-index: 3;
  font-size: clamp(0.85rem, 1.1vw, 1.15rem);
  font-weight: 700;
  white-space: nowrap;
  color: #fff;
  text-shadow: 0 3px 8px rgba(0, 0, 0, 0.3);

  ${({ $inline }) =>
    !$inline &&
    `
    position: absolute;
    top: clamp(14px, 4vh, 40px);
    right: 5%;
  `}
`;

const Battery = styled.div`
  display: flex;
  align-items: center;
  gap: 6px;
`;

const BatteryIcon = styled.span`
  position: relative;
  display: inline-block;
  width: 1.9em;
  height: 1em;
  border: 2px solid currentColor;
  border-radius: 4px;
  padding: 1.5px;

  &::after {
    content: "";
    position: absolute;
    right: -5px;
    top: 50%;
    transform: translateY(-50%);
    width: 3px;
    height: 40%;
    border-radius: 0 2px 2px 0;
    background: currentColor;
  }
  span {
    display: block;
    width: 100%;
    height: 100%;
    border-radius: 1px;
    background: #4cd964;
  }
`;
