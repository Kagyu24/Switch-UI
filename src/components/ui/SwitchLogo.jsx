import { motion } from "framer-motion";

// The two-Joy-Con logo mark. `snap` makes the halves slide in from either
// side and click together (used on the boot screen).
export const SwitchLogo = ({ size = 56, snap = false, className }) => {
  const half = (from) =>
    snap
      ? {
          initial: { x: from, opacity: 0 },
          animate: { x: 0, opacity: 1 },
          transition: { type: "spring", stiffness: 500, damping: 18, delay: 0.25 },
        }
      : {};

  return (
    <svg className={className} width={size} height={size} viewBox="0 0 200 200" fill="currentColor" aria-hidden="true">
      <g transform="translate(0,200) scale(0.05,-0.05)">
        <motion.g {...half(-1200)}>
          <path d="M920 3732 c-343 -97 -605 -383 -660 -724 -28 -169 -26 -1899 2 -2032 57 -271 241 -506 494 -631 l152 -75 516 -6 516 -6 -5 1746 -5 1746 -460 3 c-319 3 -488 -4 -550 -21z m720 -1724 l0 -1471 -335 7 c-388 8 -470 35 -621 207 -148 167 -148 165 -147 1269 l0 979 48 106 c133 289 300 368 790 372 l265 3 0 -1472z" />
          <path d="M990 3010 c-247 -134 -262 -428 -30 -586 193 -131 480 36 480 280 0 239 -254 412 -450 306z" />
        </motion.g>
        <motion.g {...half(1200)}>
          <path d="M2292 2885 c-8 -484 -8 -1272 0 -1753 l14 -875 392 7 c584 9 841 161 1002 591 65 173 63 2105 -2 2300 -139 419 -429 589 -1020 601 l-372 7 -14 -878z m834 -737 c347 -176 214 -700 -169 -663 -434 42 -416 690 19 694 47 1 115 -14 150 -31z" />
        </motion.g>
      </g>
    </svg>
  );
};
