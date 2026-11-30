import React, { useState } from "react";
import styled from "styled-components";
import { motion } from "framer-motion";
import { Link } from "react-router-dom";
import { featuredGames } from "../../data/games";
import { GameCard } from "../Games/GameCard";
import { GameModal } from "../Games/GameModal";
import { GridIcon } from "../Games/GridIcon";

export const MenuBox = () => {
  const [selectedGame, setSelectedGame] = useState(null);

  return (
    <>
      {selectedGame && (
        <GameModal game={selectedGame} onClose={() => setSelectedGame(null)} />
      )}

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
        <Row>
          {featuredGames.map((game) => (
            <GameCard key={game.id} game={game} onSelect={setSelectedGame} />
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
  color: #fff !important;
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
  /* Bottom padding leaves room for the title that appears under a hovered card. */
  padding: 8px 6px 44px;
  overflow-x: auto;
  overflow-y: hidden;
  scrollbar-width: thin;
  scroll-snap-type: x mandatory;

  & > * {
    scroll-snap-align: start;
  }
`;
