import React, { useState } from "react";
import styled from "styled-components";
import { motion } from "framer-motion";
import { Link } from "react-router-dom";
import { games } from "../../data/games";
import { GameCard } from "../Games/GameCard";
import { GameModal } from "../Games/GameModal";
import { GridIcon } from "../Games/GridIcon";
import { LibraryControlButtonsTop } from "./LibraryComponents/LibraryControlButtonsTop";

export const LibraryBox = () => {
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
          <Back to="/menu">
            <GridIcon />
            <span>Back to Main Menu</span>
          </Back>
          <LibraryControlButtonsTop />
        </Header>
        <Grid>
          {games.map((game) => (
            <GameCard key={game.id} game={game} onSelect={setSelectedGame} />
          ))}
        </Grid>
      </Panel>
    </>
  );
};

const Panel = styled(motion.section)`
  width: min(1500px, 100%);
  padding: 18px clamp(16px, 3vw, 40px) 40px;
  border-radius: 40px;
  background-color: rgba(255, 255, 255, 0.3);
  box-shadow: 0 0 20px rgba(0, 0, 0, 0.4);
`;

const Header = styled.div`
  display: flex;
  flex-wrap: wrap;
  justify-content: space-between;
  align-items: center;
  gap: 12px;
  margin-bottom: 22px;
  padding-bottom: 8px;
  border-bottom: 3px solid #fff;
`;

const Back = styled(Link)`
  display: inline-flex;
  align-items: center;
  gap: 12px;
  color: #fff !important;
  font-size: clamp(1.1rem, 1.8vw, 1.8rem);
  font-weight: 800;
  text-shadow: 1px 5px 10px rgba(0, 0, 0, 0.5);
  &:hover span,
  &:focus-visible span {
    text-decoration: underline;
    text-underline-offset: 6px;
  }
`;

const Grid = styled.div`
  display: grid;
  grid-template-columns: repeat(auto-fill, minmax(clamp(110px, 13vw, 200px), 1fr));
  column-gap: clamp(12px, 2vw, 28px);
  row-gap: clamp(36px, 4vw, 48px);
  padding: 6px;
`;
