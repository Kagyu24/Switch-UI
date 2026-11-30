import { useEffect, useState } from "react";
import styled from "styled-components";
import { motion, AnimatePresence } from "framer-motion";
import { Link } from "react-router-dom";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import {
  faXmark,
  faCalendarDays,
  faUserGroup,
  faDatabase,
  faBuilding,
  faHeart,
  faChevronLeft,
  faChevronRight,
} from "@fortawesome/free-solid-svg-icons";
import { Portal } from "../ui/Portal";
import { useEscape } from "../ui/useEscape";
import { useSystem } from "../../context/SystemContext";

// Game details popup. `footer` replaces the default "View in the Nintendo
// eShop" button (the eShop shows "Purchased" instead).
export const GameModal = ({ game, onClose, footer }) => {
  const { favorites, toggleFavorite } = useSystem();
  const isFavorite = favorites.includes(game.id);
  const { details } = game;
  useEscape(onClose);

  const facts = [
    { icon: faCalendarDays, label: "Release date", value: details.releaseDate },
    { icon: faUserGroup, label: "Players", value: details.players },
    { icon: faDatabase, label: "File size", value: details.fileSize },
    { icon: faBuilding, label: "Publisher", value: details.publisher },
  ];

  return (
    <Portal>
      <Backdrop initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} onClick={onClose}>
        <Panel
          role="dialog"
          aria-modal="true"
          aria-label={game.title}
          initial={{ opacity: 0, scale: 0.9, y: 20 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          exit={{ opacity: 0, scale: 0.94, y: 10, transition: { duration: 0.15 } }}
          transition={{ type: "spring", stiffness: 420, damping: 32 }}
          onClick={(e) => e.stopPropagation()}
        >
          <CloseButton type="button" onClick={onClose} aria-label="Close">
            <FontAwesomeIcon icon={faXmark} />
          </CloseButton>

          {details.screenshots ? (
            <Carousel images={details.screenshots} title={game.title} />
          ) : (
            <CoverHero $cover={game.cover}>
              <img src={game.cover} alt={`${game.title} cover art`} />
            </CoverHero>
          )}

          <TitleRow>
            <h2>{game.title}</h2>
            <FavoriteButton
              type="button"
              onClick={() => toggleFavorite(game.id)}
              data-sound={isFavorite ? "toggleOff" : "toggleOn"}
              aria-pressed={isFavorite}
              aria-label={isFavorite ? "Remove from Favorites" : "Add to Favorites"}
              title={isFavorite ? "Remove from Favorites" : "Add to Favorites"}
            >
              <FontAwesomeIcon icon={faHeart} />
            </FavoriteButton>
          </TitleRow>

          <Body>
            <Facts>
              <Fact>
                <RatingBadge aria-label={`Rated ${details.rating.esrb}`}>{details.rating.esrb}</RatingBadge>
                <span>{details.rating.descriptors}</span>
              </Fact>
              {facts.map((fact) => (
                <Fact key={fact.label}>
                  <FontAwesomeIcon icon={fact.icon} fixedWidth />
                  <span>
                    <strong>{fact.label}</strong>
                    {fact.value}
                  </span>
                </Fact>
              ))}
            </Facts>

            <Description>
              {details.sections.map((section, i) => (
                <section key={i}>
                  {section.heading && <h3>{section.heading}</h3>}
                  {section.paragraphs.map((text) => (
                    <p key={text}>{text}</p>
                  ))}
                </section>
              ))}
              {footer ?? <StoreLink to={`/eshop?game=${game.id}`}>View in the Nintendo eShop</StoreLink>}
            </Description>
          </Body>
        </Panel>
      </Backdrop>
    </Portal>
  );
};

// Screenshot slideshow: advances on its own every few seconds, or with the
// arrows and dots.
const Carousel = ({ images, title }) => {
  const [index, setIndex] = useState(0);
  const go = (step) => setIndex((i) => (i + step + images.length) % images.length);

  useEffect(() => {
    const id = setTimeout(() => go(1), 6000);
    return () => clearTimeout(id);
  });

  return (
    <Slides>
      <AnimatePresence initial={false}>
        <motion.img
          key={index}
          src={images[index]}
          alt={`${title} screenshot ${index + 1} of ${images.length}`}
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.4 }}
        />
      </AnimatePresence>
      <Arrow type="button" $side="left" aria-label="Previous screenshot" onClick={() => go(-1)}>
        <FontAwesomeIcon icon={faChevronLeft} />
      </Arrow>
      <Arrow type="button" $side="right" aria-label="Next screenshot" onClick={() => go(1)}>
        <FontAwesomeIcon icon={faChevronRight} />
      </Arrow>
      <Dots>
        {images.map((src, i) => (
          <button
            key={src}
            type="button"
            aria-label={`Show screenshot ${i + 1}`}
            aria-current={i === index}
            onClick={() => setIndex(i)}
          />
        ))}
      </Dots>
    </Slides>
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
  max-height: 100%;
  overflow-y: auto;
  border-radius: 32px;
  background: var(--panel);
  color: var(--text);
  box-shadow: 0 20px 60px rgba(0, 0, 0, 0.5);
`;

const roundButton = `
  display: grid;
  place-items: center;
  border: none;
  border-radius: 50%;
  background: rgba(0, 0, 0, 0.55);
  color: #fff;
  cursor: pointer;
  transition: background 0.2s ease, color 0.2s ease;

  &:hover,
  &:focus-visible {
    background: #fff;
    color: #000;
  }
`;

const CloseButton = styled.button`
  ${roundButton}
  position: absolute;
  top: 14px;
  right: 14px;
  z-index: 2;
  width: 44px;
  height: 44px;
  font-size: 1.3rem;
`;

const Slides = styled.div`
  position: relative;
  aspect-ratio: 16 / 9;
  overflow: hidden;
  border-radius: 32px 32px 0 0;
  background: #000;

  img {
    position: absolute;
    inset: 0;
    width: 100%;
    height: 100%;
    object-fit: cover;
  }
`;

const Arrow = styled.button`
  ${roundButton}
  position: absolute;
  top: 50%;
  ${({ $side }) => $side}: 14px;
  width: 44px;
  height: 44px;
  transform: translateY(-50%);
`;

const Dots = styled.div`
  position: absolute;
  bottom: 14px;
  left: 50%;
  display: flex;
  gap: 8px;
  transform: translateX(-50%);

  button {
    width: 10px;
    height: 10px;
    padding: 0;
    border: 2px solid #fff;
    border-radius: 50%;
    background: transparent;
    cursor: pointer;
  }
  button[aria-current="true"] {
    background: #fff;
  }
`;

// Games without screenshots show their cover art on a blurred copy of itself.
const CoverHero = styled.div`
  position: relative;
  display: flex;
  justify-content: center;
  padding: 32px 0;
  overflow: hidden;
  border-radius: 32px 32px 0 0;

  &::before {
    content: "";
    position: absolute;
    inset: -40px;
    background: url(${({ $cover }) => $cover}) center / cover;
    filter: blur(30px) brightness(0.7);
  }
  img {
    position: relative;
    width: min(280px, 60%);
    aspect-ratio: 1;
    object-fit: cover;
    border-radius: 20px;
    box-shadow: 0 12px 40px rgba(0, 0, 0, 0.5);
  }
`;

const TitleRow = styled.div`
  display: flex;
  justify-content: space-between;
  align-items: center;
  gap: 16px;
  padding: 20px 28px 0;

  h2 {
    font-size: clamp(1.3rem, 2.5vw, 1.9rem);
    font-weight: 800;
  }
`;

const FavoriteButton = styled.button`
  flex-shrink: 0;
  display: grid;
  place-items: center;
  width: 46px;
  height: 46px;
  border: none;
  border-radius: 50%;
  background: var(--row-hover);
  color: ${({ "aria-pressed": on }) => (on ? "#ff4d6d" : "var(--muted)")};
  font-size: 1.3rem;
  cursor: pointer;
  transition: background 0.15s ease, color 0.15s ease;

  &:hover,
  &:focus-visible {
    background: var(--line);
    color: #ff4d6d;
  }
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
  }
  strong {
    display: block;
    font-size: 0.75rem;
    letter-spacing: 0.05em;
    text-transform: uppercase;
    opacity: 0.7;
  }
`;

// A simple age-rating badge (E, E10+, T, M).
const RatingBadge = styled.span`
  flex-shrink: 0;
  display: grid;
  place-items: center;
  min-width: 44px;
  height: 52px;
  padding: 0 4px;
  border: 3px solid var(--text);
  border-radius: 4px;
  font-size: 1.05rem;
  font-weight: 900;
`;

const Description = styled.div`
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
  color: #fff;
  font-weight: 700;
  transition: background 0.15s ease;

  &:hover,
  &:focus-visible {
    background: #ff1a2b;
  }
`;
