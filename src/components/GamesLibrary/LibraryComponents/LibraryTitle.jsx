import styled from "styled-components";
import { motion } from "framer-motion";
import { SwitchLogo } from "../../ui/SwitchLogo";

export const LibraryTitle = () => (
  <Title initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ duration: 1.5, delay: 0.5 }}>
    <Logo />
    Game Library
  </Title>
);

const Title = styled(motion.h1)`
  display: flex;
  align-items: center;
  justify-content: center;
  gap: clamp(8px, 1.5vw, 16px);
  font-size: clamp(1.8rem, 4vw, 3.5rem);
  font-weight: 800;
  text-shadow: 1px 5px 10px rgba(0, 0, 0, 0.5);
`;

const Logo = styled(SwitchLogo)`
  width: clamp(36px, 4vw, 56px);
  height: auto;
  filter: drop-shadow(1px 5px 10px rgba(0, 0, 0, 0.4));
`;
