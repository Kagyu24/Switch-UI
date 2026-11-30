import { useEffect } from "react";
import { useNavigate } from "react-router-dom";
import styled from "styled-components";
import { motion } from "framer-motion";
import { StatusBar } from "./StatusBar";
import { pressA } from "../../input/ControllerNavigation";

// The full-screen "app" frame shared by System Settings, News and the eShop:
// a title bar, an optional menu down the left, the content, and a footer with
// button hints. Escape (the B button) goes back to the HOME Menu.
export const ConsoleWindow = ({ icon, title, sidebar, children, aLabel = "OK", accent }) => {
  const navigate = useNavigate();

  useEffect(() => {
    const onKey = (e) => {
      // An open popup handles Escape itself (and marks it handled).
      if (e.key !== "Escape" || e.defaultPrevented) return;
      navigate("/menu");
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [navigate]);

  return (
    <Frame
      // Each app can have its own highlight color (the eShop is orange, etc.)
      style={accent ? { "--accent": accent } : undefined}
      initial={{ opacity: 0, y: 16 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5 }}
    >
      <TitleBar>
        <TitleText>
          {icon}
          <h1>{title}</h1>
        </TitleText>
        <StatusBar inline />
      </TitleBar>

      <Body $hasSidebar={!!sidebar}>
        {sidebar && <Sidebar>{sidebar}</Sidebar>}
        <Content>{children}</Content>
      </Body>

      <Footer>
        {/* mouseDown is cancelled so clicking a hint doesn't take the selection away */}
        <Hint type="button" data-sound="none" onMouseDown={(e) => e.preventDefault()} onClick={pressA}>
          <kbd>A</kbd>
          {aLabel}
        </Hint>
        <Hint type="button" data-sound="back" onMouseDown={(e) => e.preventDefault()} onClick={() => navigate("/menu")}>
          <kbd>B</kbd>
          Back
        </Hint>
      </Footer>
    </Frame>
  );
};

// A menu entry for the left-hand sidebar.
export const NavItem = styled.button`
  position: relative;
  display: flex;
  align-items: center;
  gap: 12px;
  width: 100%;
  min-height: 58px;
  padding: 0 18px;
  border: none;
  border-bottom: 1px solid var(--line);
  background: none;
  color: ${({ $active }) => ($active ? "var(--accent)" : "var(--text)")};
  font-family: inherit;
  font-size: 1.05rem;
  font-weight: ${({ $active }) => ($active ? 700 : 500)};
  text-align: left;
  cursor: pointer;
  outline: none;
  transition: background 0.15s ease, color 0.15s ease;

  &::before {
    content: "";
    position: absolute;
    left: 4px;
    top: 14px;
    bottom: 14px;
    width: 4px;
    border-radius: 2px;
    background: var(--accent);
    opacity: ${({ $active }) => ($active ? 1 : 0)};
  }
  &:hover,
  &:focus-visible {
    background: var(--row-hover);
  }
  &:focus-visible {
    box-shadow: inset 0 0 0 3px var(--glow-b);
  }

  @media (max-width: 760px) {
    width: auto;
    min-height: 48px;
    flex-shrink: 0;
    border-bottom: none;
    white-space: nowrap;
    &::before {
      left: 14px;
      right: 14px;
      top: auto;
      bottom: 4px;
      width: auto;
      height: 3px;
    }
  }
`;

const Frame = styled(motion.div)`
  position: relative;
  z-index: 2;
  display: flex;
  flex-direction: column;
  width: min(1400px, 94vw);
  height: min(900px, 92vh);
  margin: 0 auto;
  top: 4vh; /* offset without adding to the page height */
  overflow: hidden;
  border-radius: 28px;
  background: var(--panel);
  color: var(--text);
  box-shadow: 0 20px 60px rgba(0, 0, 0, 0.45);

  @media (max-width: 760px) {
    width: 100vw;
    height: 100dvh;
    top: 0;
    border-radius: 0;
  }
`;

const TitleBar = styled.header`
  display: flex;
  justify-content: space-between;
  align-items: center;
  gap: 16px;
  padding: 18px clamp(18px, 3vw, 40px);
  border-bottom: 1px solid var(--line);
  background: var(--panel-header);

  > div:last-child {
    color: var(--text);
    text-shadow: none;
  }
`;

const TitleText = styled.div`
  display: flex;
  align-items: center;
  gap: 14px;
  min-width: 0;

  svg {
    font-size: 1.6rem;
    color: var(--accent);
  }
  h1 {
    font-size: clamp(1.2rem, 2vw, 1.6rem);
    font-weight: 700;
    white-space: nowrap;
    overflow: hidden;
    text-overflow: ellipsis;
  }
`;

const Body = styled.div`
  display: grid;
  grid-template-columns: ${({ $hasSidebar }) => ($hasSidebar ? "minmax(220px, 300px) 1fr" : "1fr")};
  flex: 1;
  min-height: 0;

  @media (max-width: 760px) {
    grid-template-columns: 1fr;
    grid-template-rows: auto 1fr;
  }
`;

const Sidebar = styled.nav`
  overflow-y: auto;
  padding: 10px 0;
  background: var(--panel-2);

  @media (max-width: 760px) {
    display: flex;
    overflow-x: auto;
    overflow-y: hidden;
    padding: 0 6px;
    border-bottom: 1px solid var(--line);
  }
`;

const Content = styled.main`
  min-height: 0;
  overflow-y: auto;
  overflow-x: hidden;
  padding: clamp(16px, 3vw, 36px);
`;

const Footer = styled.footer`
  display: flex;
  justify-content: flex-end;
  gap: 20px;
  padding: 12px clamp(18px, 3vw, 40px);
  border-top: 1px solid var(--line);
  background: var(--panel-header);
`;

const Hint = styled.button`
  display: flex;
  align-items: center;
  gap: 8px;
  padding: 4px 8px;
  border: none;
  border-radius: 999px;
  background: none;
  color: var(--text);
  font-family: inherit;
  font-size: 0.95rem;
  font-weight: 600;
  cursor: pointer;

  &:hover {
    background: var(--row-hover);
  }
  kbd {
    display: grid;
    place-items: center;
    width: 26px;
    height: 26px;
    border-radius: 50%;
    background: var(--text);
    color: var(--panel);
    font-family: inherit;
    font-size: 0.8rem;
    font-weight: 800;
  }
`;
