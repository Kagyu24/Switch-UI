import { useCallback, useEffect, useState } from "react";
import styled from "styled-components";
import { motion, AnimatePresence } from "framer-motion";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import {
  faImages,
  faChevronLeft,
  faChevronRight,
  faXmark,
} from "@fortawesome/free-solid-svg-icons";
import { screenshots } from "../../data/album";
import { ConsoleWindow } from "../ui/ConsoleWindow";
import { selectGlow, tilePop } from "../ui/selectGlow";
import { play } from "../../sound/sound";
import { Portal } from "../ui/Portal";
import { useEscape } from "../ui/useEscape";

const describe = (shot) =>
  shot.game ? `${shot.game} screenshot` : `Screenshot ${shot.id}`;

export const AlbumBox = () => {
  const [openIndex, setOpenIndex] = useState(null);

  return (
    <ConsoleWindow
      icon={<FontAwesomeIcon icon={faImages} />}
      title="Album"
      accent="#5acdff"
      aLabel="View"
    >
      <Header>
        <h2>All Screenshots</h2>
        <span>{screenshots.length} items</span>
      </Header>
      <Grid data-nav-default>
        {screenshots.map((shot, i) => (
          <Thumb
            key={shot.id}
            type="button"
            onClick={() => setOpenIndex(i)}
            aria-label={`Open ${describe(shot)}`}
          >
            <img src={shot.src} alt="" loading="lazy" draggable="false" />
          </Thumb>
        ))}
      </Grid>

      <AnimatePresence>
        {openIndex !== null && (
          <Viewer
            index={openIndex}
            onChange={setOpenIndex}
            onClose={() => setOpenIndex(null)}
          />
        )}
      </AnimatePresence>
    </ConsoleWindow>
  );
};

// Full-screen viewer with previous/next, like opening a screenshot on the console.
const Viewer = ({ index, onChange, onClose }) => {
  const shot = screenshots[index];
  const count = screenshots.length;
  const [direction, setDirection] = useState(1);

  const go = useCallback(
    (step) => {
      setDirection(step);
      onChange((index + step + count) % count);
    },
    [index, count, onChange]
  );

  useEffect(() => {
    const onKey = (e) => {
      const step = { ArrowRight: 1, ArrowLeft: -1 }[e.key];
      if (!step) return;
      e.preventDefault(); // handled here, not by the cursor navigation
      play("select");
      go(step);
    };
    window.addEventListener("keydown", onKey, true);
    return () => window.removeEventListener("keydown", onKey, true);
  }, [go]);
  useEscape(onClose);

  return (
    <Portal>
      <Overlay
        role="dialog"
        aria-modal="true"
        aria-label={describe(shot)}
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        exit={{ opacity: 0 }}
        onClick={onClose}
      >
        <TopBar onClick={(e) => e.stopPropagation()}>
          <span>{shot.game ?? `Screenshot ${shot.id}`}</span>
          <span>
            {index + 1} / {count}
          </span>
          <RoundButton type="button" onClick={onClose} aria-label="Close">
            <FontAwesomeIcon icon={faXmark} />
          </RoundButton>
        </TopBar>

        <Stage>
          <AnimatePresence initial={false} custom={direction} mode="popLayout">
            <motion.img
              key={shot.id}
              src={shot.src}
              alt={describe(shot)}
              custom={direction}
              initial={{ opacity: 0, x: direction * 60 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: direction * -60 }}
              transition={{ duration: 0.25 }}
              onClick={(e) => e.stopPropagation()}
              draggable="false"
            />
          </AnimatePresence>
        </Stage>

        <Nav
          $side="left"
          type="button"
          aria-label="Previous screenshot"
          onClick={(e) => {
            e.stopPropagation();
            go(-1);
          }}
        >
          <FontAwesomeIcon icon={faChevronLeft} />
        </Nav>
        <Nav
          $side="right"
          type="button"
          aria-label="Next screenshot"
          onClick={(e) => {
            e.stopPropagation();
            go(1);
          }}
        >
          <FontAwesomeIcon icon={faChevronRight} />
        </Nav>
      </Overlay>
    </Portal>
  );
};

const Header = styled.div`
  display: flex;
  justify-content: space-between;
  align-items: baseline;
  gap: 12px;
  margin-bottom: 20px;

  h2 {
    font-size: clamp(1.1rem, 2vw, 1.4rem);
    font-weight: 700;
  }
  span {
    color: var(--muted);
    font-weight: 600;
  }
`;

const Grid = styled.div`
  display: grid;
  grid-template-columns: repeat(auto-fill, minmax(clamp(140px, 16vw, 240px), 1fr));
  gap: clamp(10px, 1.5vw, 18px);
  padding: 4px;
`;

const Thumb = styled.button`
  padding: 0;
  border: none;
  border-radius: 10px;
  overflow: hidden;
  aspect-ratio: 16 / 9;
  background: var(--panel-2);
  cursor: pointer;
  outline: none;
  ${selectGlow}
  ${tilePop}

  img {
    display: block;
    width: 100%;
    height: 100%;
    object-fit: cover;
    transition: transform 0.3s ease;
  }
  &:hover img {
    transform: scale(1.05);
  }
`;

const Overlay = styled(motion.div)`
  position: fixed;
  inset: 0;
  z-index: 30;
  display: flex;
  flex-direction: column;
  background: rgba(0, 0, 0, 0.94);
  color: #fff;
`;

const TopBar = styled.div`
  display: flex;
  align-items: center;
  gap: 16px;
  padding: 14px clamp(16px, 3vw, 32px);
  font-weight: 700;

  span:first-child {
    flex: 1;
  }
  span:nth-child(2) {
    color: rgba(255, 255, 255, 0.65);
  }
`;

const Stage = styled.div`
  flex: 1;
  min-height: 0;
  display: flex;
  justify-content: center;
  align-items: center;
  padding: 0 clamp(12px, 8vw, 110px) clamp(16px, 4vh, 40px);
  overflow: hidden;

  /* Every screenshot gets the same 16:9 frame, as large as fits the screen,
     no matter the image's own resolution. */
  img {
    width: min(100%, calc((100vh - 150px) * 16 / 9));
    aspect-ratio: 16 / 9;
    object-fit: contain;
    background: #000;
    border-radius: 12px;
    box-shadow: 0 20px 60px rgba(0, 0, 0, 0.6);
  }
`;

const RoundButton = styled.button`
  display: grid;
  place-items: center;
  width: 44px;
  height: 44px;
  border: none;
  border-radius: 50%;
  background: rgba(255, 255, 255, 0.12);
  color: #fff;
  font-size: 1.2rem;
  cursor: pointer;
  transition: background 0.15s ease, color 0.15s ease;

  &:hover,
  &:focus-visible {
    background: #fff;
    color: #000;
  }
`;

const Nav = styled(RoundButton)`
  position: absolute;
  top: 50%;
  ${({ $side }) => $side}: clamp(8px, 2vw, 32px);
  transform: translateY(-50%);
  width: 52px;
  height: 52px;

  @media (max-width: 640px) {
    top: auto;
    bottom: 24px;
    transform: none;
  }
`;
