import { useState } from "react";
import styled from "styled-components";
import { motion, AnimatePresence } from "framer-motion";
import { Link } from "react-router-dom";
import { featuredGames } from "../../data/games";
import { GameCard } from "../Games/GameCard";
import { GameModal } from "../Games/GameModal";
import { GridIcon } from "../Games/GridIcon";

export const MenuBox = () => {
  const [selectedGame, setSelectedGame] = useState(null);

  return (
    <>
      <AnimatePresence>
        {selectedGame && (
          <GameModal
            key={selectedGame.id}
            game={selectedGame}
            onClose={() => setSelectedGame(null)}
          />
        )}
      </AnimatePresence>

      <Panel
        initial={{ opacity: 0, y: -20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 1.2, delay: 0.4 }}
      >
        <Header>
          <ViewAll to="/gamelibrary">
            <GridIcon />
            <span>View All Software</span>
          </ViewAll>
        </Header>
        <Row data-nav-default>
          {featuredGames.map((game, i) => (
            <GameCard
              key={game.id}
              game={game}
              onSelect={setSelectedGame}
              appearDelay={0.55 + i * 0.07}
            />
          ))}
        </Row>
      </Panel>
    </>
  );
};

const Panel = styled(motion.section)`
  width: min(1500px, 100%);
  padding: 18px clamp(16px, 3vw, 40px) 4px;
  border-radius: 40px;
  background-color: rgba(255, 255, 255, 0.3);
  box-shadow: 0 0 20px rgba(0, 0, 0, 0.4);
`;

const Header = styled.div`
  margin-bottom: 18px;
  padding-bottom: 8px;
  border-bottom: 3px solid #fff;
`;

const ViewAll = styled(Link)`
  display: inline-flex;
  align-items: center;
  gap: 12px;
  color: #fff;
  font-size: clamp(1.1rem, 1.8vw, 1.8rem);
  font-weight: 800;
  text-shadow: 1px 5px 10px rgba(0, 0, 0, 0.5);
  border-radius: 12px;
  &:hover span,
  &:focus-visible span {
    text-decoration: underline;
    text-underline-offset: 6px;
  }
`;

const Row = styled.div`
  display: grid;
  grid-auto-flow: column;
  grid-auto-columns: minmax(130px, 1fr);
  gap: clamp(12px, 2vw, 32px);
  /* Room under the cards for the title that appears on hover. */
  padding: 8px 6px 44px;

  /* Phones: the row swipes sideways (no visible scrollbar). It needs extra
     padding so a selected card has room to grow without being cut off. */
  @media (max-width: 899px) {
    padding: 14px 14px 44px;
    margin: 0 -14px;
    overflow-x: auto;
    overflow-y: hidden;
    scroll-snap-type: x mandatory;
    scroll-padding: 0 14px;
    scrollbar-width: none;
    &::-webkit-scrollbar {
      display: none;
    }
    & > * {
      scroll-snap-align: start;
    }
  }
`;
