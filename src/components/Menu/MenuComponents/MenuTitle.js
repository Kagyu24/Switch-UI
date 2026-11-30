import React from "react";
import styled from "styled-components";
import { motion } from "framer-motion";

export const MenuTitle = () => {
  return (
    <Logo
    initial={{ opacity: 0 }}
    animate={{ opacity: 1 }}
    transition={{ duration: 1.5, delay: 0.5 }}
    >
      <Nintendo>Nintendo</Nintendo>
      <Switch>Switch</Switch>
    </Logo>
  );
};

const Logo = styled(motion.div)`
  display: flex;
  flex-direction: column;
  align-items: center;
  text-align: center;
  line-height: 1;
  text-shadow: 1px 5px 10px rgba(0, 0, 0, 0.5);
`;

const Nintendo = styled.h1`
  font-size: clamp(1.4rem, 3vw, 3rem);
  text-transform: uppercase;
  letter-spacing: 0.3em;
  margin-right: -0.3em;
  font-weight: 800;
`;

const Switch = styled.h2`
  font-size: clamp(2.4rem, 5vw, 5rem);
  text-transform: uppercase;
  letter-spacing: 0.15em;
  margin-right: -0.15em;
  font-weight: 800;
`;
