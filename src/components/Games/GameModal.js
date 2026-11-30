import React, { useEffect, useRef, useState } from "react";
import styled from "styled-components";
import { motion } from "framer-motion";
import { Link } from "react-router-dom";
import SimpleImageSlider from "react-simple-image-slider";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import {
  faXmark,
  faCalendarDays,
  faUserGroup,
  faDatabase,
} from "@fortawesome/free-solid-svg-icons";

// The slider library needs pixel sizes, so measure the space it has.
const useElementWidth = () => {
  const ref = useRef(null);
  const [width, setWidth] = useState(0);
  useEffect(() => {
    if (!ref.current) return;
    const observer = new ResizeObserver(([entry]) =>
      setWidth(Math.floor(entry.contentRect.width))
    );
    observer.observe(ref.current);
    return () => observer.disconnect();
  }, []);
  return [ref, width];
};

// `footer` replaces the default "View in the Nintendo eShop" button.
export const GameModal = ({ game, onClose, footer }) => {
  const [sliderRef, sliderWidth] = useElementWidth();
  const details = game.details;

  // Close with the Escape key.
  // Listens in the capture phase so it runs before the page's own
  // "Escape = go back" handler, and marks the key as handled.
  useEffect(() => {
    const onKey = (e) => {
      if (e.key !== "Escape") return;
      e.preventDefault();
      onClose();
    };
    window.addEventListener("keydown", onKey, true);
    return () => window.removeEventListener("keydown", onKey, true);
  }, [onClose]);

  const images = (details?.screenshots ?? [game.cover]).map((url) => ({ url }));
  const sliderHeight = Math.round(sliderWidth * (details ? 9 / 16 : 1));
  const Badge = details?.rating.badge;

  return (
    <Backdrop
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      onClick={onClose}
    >
      <Panel
        role="dialog"
        aria-modal="true"
        aria-label={game.title}
        $compact={!details}
        initial={{ opacity: 0, y: -40 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.3 }}
        onClick={(e) => e.stopPropagation()}
      >
        <CloseButton type="button" onClick={onClose} aria-label="Close">
          <FontAwesomeIcon icon={faXmark} />
        </CloseButton>

        <Media ref={sliderRef}>
          {sliderWidth > 0 &&
            (images.length > 1 ? (
              <SimpleImageSlider
                width={sliderWidth}
                height={sliderHeight}
                images={images}
                showBullets
                showNavs
                autoPlay
                autoPlayDelay={6}
                navSize={44}
                navStyle={2}
              />
            ) : (
              <SingleImage src={game.cover} alt={`${game.title} cover art`} />
            ))}
        </Media>

        <Heading>{game.title}</Heading>

        {details ? (
          <Body>
            <Facts>
              <Fact>
                <Badge />
                <span>{details.rating.label}</span>
              </Fact>
              <Fact>
                <FontAwesomeIcon icon={faCalendarDays} fixedWidth />
                <span>
                  <strong>Release date</strong>
                  {details.releaseDate}
                </span>
              </Fact>
              <Fact>
                <FontAwesomeIcon icon={faUserGroup} fixedWidth />
                <span>
                  <strong>Players</strong>
                  {details.players}
                </span>
              </Fact>
              <Fact>
                <FontAwesomeIcon icon={faDatabase} fixedWidth />
                <span>
                  <strong>File size</strong>
                  {details.fileSize}
                </span>
              </Fact>
            </Facts>

            <Description>
              {details.sections.map((section, i) => (
                <section key={i}>
                  {section.heading && <h3>{section.heading}</h3>}
                  {section.paragraphs.map((text, j) => (
                    <p key={j}>{text}</p>
                  ))}
                </section>
              ))}
              {footer ?? (
                <StoreLink to={`/eshop?game=${game.id}`}>
                  View in the Nintendo eShop
                </StoreLink>
              )}
            </Description>
          </Body>
        ) : (
          <Note>
            Full details for this game haven't been added yet.
            {footer}
          </Note>
        )}
      </Panel>
    </Backdrop>
  );
};

const Backdrop = styled(motion.div)`
  position: fixed;
  inset: 0;
  z-index: 10;
  display: flex;
  justify-content: center;
  align-items: center;
  padding: 16px;
  background: rgba(0, 0, 0, 0.7);
  backdrop-filter: blur(4px);
`;

const Panel = styled(motion.div)`
  position: relative;
  width: min(1000px, 100%);
  max-width: ${({ $compact }) => ($compact ? "420px" : "1000px")};
  max-height: 100%;
  overflow-y: auto;
  border-radius: 32px;
  background: var(--panel);
  color: var(--text);
  box-shadow: 0 20px 60px rgba(0, 0, 0, 0.5);
`;

const CloseButton = styled.button`
  position: absolute;
  top: 14px;
  right: 14px;
  z-index: 2;
  width: 44px;
  height: 44px;
  border: none;
  border-radius: 50%;
  background: rgba(0, 0, 0, 0.55);
  color: #fff;
  font-size: 1.3rem;
  cursor: pointer;
  transition: background 0.2s ease, color 0.2s ease;
  &:hover,
  &:focus-visible {
    background: #fff;
    color: #000;
  }
`;

const Media = styled.div`
  width: 100%;
  overflow: hidden;
  border-radius: 32px 32px 0 0;
`;

const SingleImage = styled.img`
  display: block;
  width: 100%;
  aspect-ratio: 1 / 1;
  object-fit: cover;
`;

const Heading = styled.h2`
  padding: 20px 28px 0;
  font-size: clamp(1.3rem, 2.5vw, 1.9rem);
  font-weight: 800;
`;

const Body = styled.div`
  display: grid;
  grid-template-columns: minmax(200px, 260px) 1fr;
  gap: 28px;
  padding: 20px 28px 28px;

  @media (max-width: 700px) {
    grid-template-columns: 1fr;
    gap: 20px;
    padding: 16px 20px 24px;
  }
`;

const Facts = styled.div`
  display: flex;
  flex-direction: column;
  gap: 18px;
  padding-right: 24px;
  border-right: 1px solid var(--line);

  @media (max-width: 700px) {
    padding-right: 0;
    padding-bottom: 20px;
    border-right: none;
    border-bottom: 1px solid var(--line);
  }
`;

const Fact = styled.div`
  display: flex;
  align-items: center;
  gap: 12px;
  font-size: 0.95rem;
  line-height: 1.4;

  svg {
    flex-shrink: 0;
    font-size: 1.4rem;
    max-width: 48px;
  }
  strong {
    display: block;
    font-size: 0.75rem;
    letter-spacing: 0.05em;
    text-transform: uppercase;
    opacity: 0.7;
  }
`;

const Description = styled.div`
  font-size: 1rem;
  line-height: 1.7;

  section + section {
    margin-top: 22px;
  }
  h3 {
    margin-bottom: 8px;
    font-size: 1.1rem;
    font-weight: 700;
    line-height: 1.4;
  }
  p {
    font-weight: 400;
    color: var(--muted);
  }
  p + p {
    margin-top: 12px;
  }
`;

const StoreLink = styled(Link)`
  display: inline-block;
  margin-top: 28px;
  padding: 12px 26px;
  border-radius: 999px;
  background: #e60012;
  color: #fff !important;
  font-weight: 700;
  transition: transform 0.15s ease, background 0.15s ease;
  &:hover,
  &:focus-visible {
    background: #ff1a2b;
    transform: translateY(-2px);
  }
`;

const Note = styled.p`
  padding: 8px 28px 28px;
  color: var(--muted);
`;
