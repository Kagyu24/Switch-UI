import styled from "styled-components";
import { selectGlow, tilePop } from "../ui/selectGlow";
import { motion } from "framer-motion";

// `appearDelay` (seconds) staggers cards popping in, e.g. on the HOME Menu.
export const GameCard = ({ game, onSelect, appearDelay }) => (
  <Card
    type="button"
    onClick={() => onSelect(game)}
    {...(appearDelay !== undefined && {
      initial: { opacity: 0, y: 16, scale: 0.85 },
      animate: { opacity: 1, y: 0, scale: 1 },
      transition: { type: "spring", stiffness: 380, damping: 22, delay: appearDelay },
    })}
    aria-label={`Open ${game.title}`}
    data-game={game.id}
  >
    <CoverArt src={game.cover} alt={`${game.title} cover art`} draggable="false" />
    <Title>{game.title}</Title>
  </Card>
);

const Card = styled(motion.button)`
  position: relative;
  width: 100%;
  aspect-ratio: 1 / 1;
  padding: 0;
  border: none;
  border-radius: 24px;
  background: none;
  cursor: pointer;
  outline: none;
  ${selectGlow}
  ${tilePop}
`;

const CoverArt = styled.img`
  display: block;
  width: 100%;
  height: 100%;
  object-fit: cover;
  border-radius: 24px;
`;

const Title = styled.span`
  position: absolute;
  top: calc(100% + 8px);
  left: 50%;
  transform: translateX(-50%);
  z-index: 1;
  color: #fff;
  font-family: "Mulish", sans-serif;
  font-size: clamp(0.85rem, 1.1vw, 1.25rem);
  font-weight: 700;
  white-space: nowrap;
  text-shadow: 1px 3px 8px rgba(0, 0, 0, 0.6);
  opacity: 0;
  pointer-events: none;
  transition: opacity 0.2s ease;

  ${Card}:hover &,
  ${Card}:focus-visible & {
    opacity: 1;
  }
`;
