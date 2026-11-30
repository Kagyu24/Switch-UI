import styled from "styled-components";
import { motion } from "framer-motion";

// The stacked "NINTENDO / SWITCH" title. `size` sets the height of "SWITCH";
// accepts any framer-motion animation props.
export const Wordmark = ({ size, ...props }) => (
  <Title style={{ fontSize: size }} {...props}>
    <span>Nintendo</span>
    <strong>Switch</strong>
  </Title>
);

const Title = styled(motion.h1)`
  position: relative; /* stays above the background circles */
  display: flex;
  flex-direction: column;
  align-items: center;
  line-height: 1;
  font-weight: 800;
  text-transform: uppercase;
  white-space: nowrap;
  text-shadow: 1px 5px 10px rgba(0, 0, 0, 0.45);

  span {
    font-size: 0.58em;
    letter-spacing: 0.3em;
    margin-right: -0.3em;
  }
  strong {
    letter-spacing: 0.15em;
    margin-right: -0.15em;
  }
`;
