import { useMemo, useState } from "react";
import styled from "styled-components";
import { motion, AnimatePresence } from "framer-motion";
import { Link } from "react-router-dom";
import { games, libraryGroups } from "../../data/games";
import { useSystem } from "../../context/SystemContext";
import { GameCard } from "../Games/GameCard";
import { GameModal } from "../Games/GameModal";
import { GridIcon } from "../Games/GridIcon";
import { LibraryControls, sortOptions } from "./LibraryComponents/LibraryControls";

export const LibraryBox = () => {
  const { favorites } = useSystem();
  const [selectedGame, setSelectedGame] = useState(null);
  const [openMenu, setOpenMenu] = useState(null); // "groups" | "sort" | null
  const [groupId, setGroupId] = useState("all");
  const [sortId, setSortId] = useState("default");
  const [query, setQuery] = useState("");

  // "All Software" and "Favorites" first, then the groups from games.js.
  const groups = useMemo(
    () => [
      { id: "all", name: "All Software", games: games.map((g) => g.id) },
      { id: "favorites", name: "Favorites", games: favorites },
      ...libraryGroups,
    ].map((g) => ({ ...g, count: g.games.length })),
    [favorites]
  );
  const group = groups.find((g) => g.id === groupId) ?? groups[0];

  const visibleGames = useMemo(() => {
    const q = query.trim().toLowerCase();
    const list = games.filter(
      (g) => group.games.includes(g.id) && (!q || g.title.toLowerCase().includes(q))
    );
    const byTitle = (a, b) => a.title.localeCompare(b.title);
    if (sortId === "az") list.sort(byTitle);
    if (sortId === "za") list.sort((a, b) => byTitle(b, a));
    if (sortId === "favorites")
      list.sort((a, b) => favorites.includes(b.id) - favorites.includes(a.id));
    return list;
  }, [group, sortId, query, favorites]);

  const sortLabel = sortOptions.find((s) => s.id === sortId).label;
  const filtered = groupId !== "all" || query || sortId !== "default";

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
          <Back to="/menu" data-sound="back">
            <GridIcon />
            <span>Back to Main Menu</span>
          </Back>
          <LibraryControls
            open={openMenu}
            setOpen={setOpenMenu}
            groups={groups}
            groupId={group.id}
            setGroupId={setGroupId}
            sortId={sortId}
            setSortId={setSortId}
            query={query}
            setQuery={setQuery}
          />
        </Header>

        <Summary>
          <strong>{group.name}</strong>
          <span>
            {visibleGames.length} {visibleGames.length === 1 ? "game" : "games"}
            {query && ` matching “${query}”`} · {sortLabel}
          </span>
          {filtered && (
            <Reset
              type="button"
              onClick={() => {
                setGroupId("all");
                setSortId("default");
                setQuery("");
              }}
            >
              Reset
            </Reset>
          )}
        </Summary>

        {visibleGames.length ? (
          <Grid layout data-nav-default>
            <AnimatePresence initial={false}>
              {visibleGames.map((game) => (
                <motion.div
                  key={game.id}
                  layout
                  initial={{ opacity: 0, scale: 0.9 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0, scale: 0.9 }}
                  transition={{ duration: 0.2 }}
                >
                  <GameCard game={game} onSelect={setSelectedGame} />
                </motion.div>
              ))}
            </AnimatePresence>
          </Grid>
        ) : (
          <Empty>
            {groupId === "favorites" && !query
              ? "No favorites yet. Open a game and tap the heart to add it here."
              : "No software matches these settings."}
          </Empty>
        )}
      </Panel>
    </>
  );
};

const Panel = styled(motion.section)`
  width: min(1500px, 100%);
  /* Keep the same size when a group or search shows fewer games. */
  min-height: min(720px, 72vh);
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
  padding-bottom: 8px;
  border-bottom: 3px solid #fff;
`;

const Back = styled(Link)`
  display: inline-flex;
  align-items: center;
  gap: 12px;
  color: #fff;
  font-size: clamp(1.1rem, 1.8vw, 1.8rem);
  font-weight: 800;
  text-shadow: 1px 5px 10px rgba(0, 0, 0, 0.5);
  &:hover span,
  &:focus-visible span {
    text-decoration: underline;
    text-underline-offset: 6px;
  }
`;

const Summary = styled.div`
  display: flex;
  flex-wrap: wrap;
  align-items: baseline;
  gap: 4px 12px;
  margin: 14px 0 22px;
  text-shadow: 1px 3px 8px rgba(0, 0, 0, 0.4);

  strong {
    font-size: 1.15rem;
    font-weight: 800;
  }
  span {
    opacity: 0.85;
    font-weight: 600;
  }
`;

const Reset = styled.button`
  padding: 4px 12px;
  border: none;
  border-radius: 999px;
  background: rgba(255, 255, 255, 0.25);
  color: #fff;
  font-family: inherit;
  font-weight: 700;
  cursor: pointer;

  &:hover {
    background: rgba(255, 255, 255, 0.4);
  }
`;

const Grid = styled(motion.div)`
  display: grid;
  grid-template-columns: repeat(auto-fill, minmax(clamp(110px, 13vw, 200px), 1fr));
  column-gap: clamp(12px, 2vw, 28px);
  row-gap: clamp(36px, 4vw, 48px);
  padding: 6px;
`;

const Empty = styled.p`
  padding: 60px 16px;
  font-size: 1.1rem;
  font-weight: 600;
  text-align: center;
  text-shadow: 1px 3px 8px rgba(0, 0, 0, 0.4);
`;
