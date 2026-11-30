import { Component } from "react";
import styled from "styled-components";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faTriangleExclamation, faHouse } from "@fortawesome/free-solid-svg-icons";
import { Circles } from "../components/Circles";
import { StatusBar } from "../components/ui/StatusBar";
import { Page } from "../components/ui/Page";

// A console-style error message with a way back to the HOME Menu.
const ErrorMessage = ({ code, title, message }) => (
  <Page>
    <Circles />
    <StatusBar />
    <Center>
      <Box role="alert">
        <FontAwesomeIcon icon={faTriangleExclamation} className="icon" />
        <small>Error Code: {code}</small>
        <h1>{title}</h1>
        <p>{message}</p>
        {/* A full page load, so a crashed app restarts cleanly. */}
        <Home href="/menu" data-nav-default>
          <FontAwesomeIcon icon={faHouse} /> Return to HOME Menu
        </Home>
      </Box>
    </Center>
  </Page>
);

// Shown for any address that isn't a real screen.
export const NotFound = () => (
  <ErrorMessage
    code="2-SUI-0404"
    title="This software couldn't be found."
    message="The address may be mistyped, or the page may have moved."
  />
);

// Catches crashes anywhere below it and shows the error screen instead of a
// blank page.
export class ErrorBoundary extends Component {
  state = { crashed: false };

  static getDerivedStateFromError() {
    return { crashed: true };
  }

  render() {
    return this.state.crashed ? (
      <ErrorMessage
        code="2-SUI-0500"
        title="The software was closed because an error occurred."
        message="Return to the HOME Menu to keep going."
      />
    ) : (
      this.props.children
    );
  }
}

const Center = styled.main`
  position: relative;
  z-index: 2;
  display: grid;
  place-items: center;
  min-height: 100vh;
  padding: 16px;
`;

const Box = styled.div`
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: 12px;
  width: min(560px, 100%);
  padding: clamp(28px, 5vw, 48px);
  border-radius: 28px;
  background: var(--panel);
  color: var(--text);
  text-align: center;
  box-shadow: 0 20px 60px rgba(0, 0, 0, 0.4);

  .icon {
    font-size: 2.6rem;
    color: #f5b400;
  }
  small {
    color: var(--muted);
    font-weight: 700;
    letter-spacing: 0.04em;
  }
  h1 {
    font-size: clamp(1.3rem, 3vw, 1.7rem);
    line-height: 1.3;
  }
  p {
    color: var(--muted);
  }
`;

const Home = styled.a`
  display: inline-flex;
  align-items: center;
  gap: 10px;
  margin-top: 12px;
  padding: 12px 26px;
  border-radius: 999px;
  background: var(--accent);
  color: #fff;
  font-weight: 700;
`;
