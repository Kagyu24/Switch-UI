import { css, keyframes } from "styled-components";

// The pulsing blue outline the real Switch draws around the selected tile.
// Done in CSS so it switches off the moment the cursor (or keyboard focus)
// leaves; it only shows for keyboard focus, not after a mouse click.
const pulse = keyframes`
  0%, 100% { box-shadow: 0 0 0 4px var(--glow-a), 0 0 20px rgba(0, 0, 0, 0.4); }
  50%      { box-shadow: 0 0 0 4px var(--glow-b), 0 0 20px rgba(0, 0, 0, 0.4); }
`;

export const selectGlow = css`
  &:hover,
  &:focus-visible {
    animation: ${pulse} 1.1s ease-in-out infinite;
  }
  &:focus-visible {
    outline: none;
  }
`;

// Tiles (game icons, menu bubbles, thumbnails) grow a little when selected,
// overshooting slightly before settling, like the HOME Menu cursor.
// Uses the separate CSS `scale` property so it doesn't fight other animations.
export const tilePop = css`
  transition: scale 0.32s cubic-bezier(0.34, 1.56, 0.64, 1);

  &:hover,
  &:focus-visible {
    scale: 1.06;
  }

  @media (prefers-reduced-motion: reduce) {
    transition: none;
    &:hover,
    &:focus-visible {
      scale: 1;
    }
  }
`;
