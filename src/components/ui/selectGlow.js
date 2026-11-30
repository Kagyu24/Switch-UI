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
