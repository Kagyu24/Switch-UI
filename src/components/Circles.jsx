import { useMemo } from "react";
import styled from "styled-components";
import { motion } from "framer-motion";

// The soft glassy circles behind every screen. Each one slowly bobs up and
// down, and fades in and out on its own random timing so the background never
// looks like it's on a loop.
// Each one: where it sits, the angle and brightness of its shine, and how far
// it bobs.
const circles = [
  { at: { top: "-150px", right: "-150px" }, angle: 230, shine: 0.5, rise: 20 },
  { at: { bottom: "300px", left: "1100px" }, angle: 30, shine: 0.5, rise: 25 },
  { at: { bottom: "100px", right: "-20px" }, angle: 230, shine: 0.5, rise: 40 },
  { at: { top: "-150px", right: "100px" }, angle: 90, shine: 0.2, rise: 30 },
  { at: { top: "100px", right: "-250px" }, angle: 330, shine: 0.2, rise: 20 },
  { at: { left: "-90px", bottom: "-90px" }, angle: 30, shine: 0.5, rise: 20 },
  { at: { left: "90px", bottom: "90px" }, angle: 330, shine: 0.5, rise: 25 },
  { at: { left: "-150px", bottom: "150px" }, angle: 160, shine: 0.5, rise: 40 },
  { at: { left: "200px", bottom: "-130px" }, angle: 250, shine: 0.3, rise: 30 },
];

const between = (min, max) => min + Math.random() * (max - min);

export const Circles = () => {
  // Random timings, picked once when the screen appears.
  const timings = useMemo(
    () =>
      circles.map(() => ({
        bob: between(9, 16), // seconds for one slow up-and-down
        bobDelay: between(0, 4),
        fade: between(6, 12), // seconds to fade out and back in
        fadeDelay: between(0, 10),
        fadePause: between(2, 8), // rest at full brightness between fades
        dimTo: between(0, 0.35),
      })),
    []
  );

  return (
    // Fades the whole set in once when the screen appears...
    <motion.div aria-hidden="true" initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ duration: 1.5 }}>
      {circles.map((c, i) => {
        const t = timings[i];
        return (
          // ...while each circle keeps bobbing and fading on its own.
          <Circle
            key={i}
            style={{
              ...c.at,
              background: `linear-gradient(${c.angle}deg, rgba(255,255,255,0) 0%, rgba(255,255,255,0.02) 50%, rgba(255,255,255,${c.shine}) 100%)`,
            }}
            animate={{ opacity: [1, t.dimTo, 1], y: [0, -c.rise, 0] }}
            transition={{
              opacity: {
                duration: t.fade,
                ease: "easeInOut",
                delay: t.fadeDelay,
                repeat: Infinity,
                repeatDelay: t.fadePause,
              },
              y: { duration: t.bob, ease: "easeInOut", delay: t.bobDelay, repeat: Infinity },
            }}
          />
        );
      })}
    </motion.div>
  );
};

const Circle = styled(motion.div)`
  position: absolute;
  width: 25%;
  min-height: 50%;
  border-radius: 50%;
  pointer-events: none;
`;
