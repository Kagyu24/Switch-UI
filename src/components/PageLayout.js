import styled from "styled-components";

// Centers a page's main content in a column that grows with the screen,
// leaving room for the clock/controller icons in the top corners and the
// button hints in the bottom corner.
export const PageLayout = styled.main`
  position: relative;
  z-index: 2;
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  gap: clamp(20px, 4vh, 48px);
  min-height: 100vh;
  min-height: 100dvh;
  padding: clamp(72px, 9vh, 90px) clamp(16px, 4vw, 64px) clamp(64px, 9vh, 90px);
`;
