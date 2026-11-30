import React, { useCallback, useEffect, useRef, useState } from "react";
import styled from "styled-components";
import { motion, AnimatePresence } from "framer-motion";

// A small notification that pops up at the bottom of the screen.
// Usage: const [toast, showToast] = useToast(); ... {toast} ... showToast("Hi")
export const useToast = () => {
  const [message, setMessage] = useState(null);
  const timer = useRef(null);

  const show = useCallback((text) => {
    setMessage(text);
    clearTimeout(timer.current);
    timer.current = setTimeout(() => setMessage(null), 2600);
  }, []);

  useEffect(() => () => clearTimeout(timer.current), []);

  const element = (
    <AnimatePresence>
      {message && (
        <Bubble
          key={message}
          role="status"
          initial={{ opacity: 0, y: 20, x: "-50%" }}
          animate={{ opacity: 1, y: 0, x: "-50%" }}
          exit={{ opacity: 0, y: 20, x: "-50%" }}
        >
          {message}
        </Bubble>
      )}
    </AnimatePresence>
  );

  return [element, show];
};

const Bubble = styled(motion.div)`
  position: fixed;
  left: 50%;
  bottom: 9vh;
  z-index: 50;
  max-width: calc(100vw - 32px);
  padding: 14px 24px;
  border-radius: 14px;
  background: rgba(20, 20, 20, 0.92);
  color: #fff;
  font-weight: 600;
  text-align: center;
  box-shadow: 0 10px 30px rgba(0, 0, 0, 0.4);
`;
