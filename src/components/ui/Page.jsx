import { motion } from "framer-motion";

// Wraps every screen so moving between them feels like the console: the new
// screen zooms in slightly as it fades up, the old one shrinks back and fades.
const variants = {
  initial: { opacity: 0, scale: 1.035 },
  enter: {
    opacity: 1,
    scale: 1,
    transition: { duration: 0.32, ease: [0.2, 0.8, 0.2, 1] },
  },
  exit: {
    opacity: 0,
    scale: 0.975,
    transition: { duration: 0.18, ease: "easeIn" },
  },
};

export const Page = ({ children, ...props }) => (
  <motion.div
    className="body"
    variants={variants}
    initial="initial"
    animate="enter"
    exit="exit"
    {...props}
  >
    {children}
  </motion.div>
);
