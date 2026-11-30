import React, { useEffect, useMemo, useState } from "react";
import { useSearchParams } from "react-router-dom";
import styled from "styled-components";
import { motion, AnimatePresence } from "framer-motion";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import {
  faBagShopping,
  faMagnifyingGlass,
  faCompass,
  faCloudArrowDown,
  faCircleCheck,
} from "@fortawesome/free-solid-svg-icons";
import "./globalstyle.css";
import { Circles } from "../components/Circles";
import { ConsoleWindow, NavItem } from "../components/ui/ConsoleWindow";
import { GameCard } from "../components/Games/GameCard";
import { GameModal } from "../components/Games/GameModal";
import { selectGlow } from "../components/ui/selectGlow";
import { useToast } from "../components/ui/Toast";
import { games, featuredGames } from "../data/games";

const tabs = [
  { id: "discover", label: "Discover", icon: faCompass },
  { id: "search", label: "Search", icon: faMagnifyingGlass },
  { id: "redownload", label: "Redownload", icon: faCloudArrowDown },
];

const EShop = () => {
  const [searchParams, setSearchParams] = useSearchParams();
  const [tab, setTab] = useState("discover");
  const [toast, showToast] = useToast();

  // ?game=<id> in the address opens that game's page (used by "View in the
  // eShop" links elsewhere in the app).
  const selected = games.find((g) => g.id === searchParams.get("game"));
  const openGame = (game) => setSearchParams(game ? { game: game.id } : {});

  const redownload = (game) => showToast(`${game.title} is already installed.`);

  return (
    <motion.div className="body" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}>
      <Circles />
      {selected && (
        <GameModal
          game={selected}
          onClose={() => openGame(null)}
          footer={
            <Purchase>
              <Owned>
                <FontAwesomeIcon icon={faCircleCheck} /> Purchased
              </Owned>
              <ActionButton type="button" onClick={() => redownload(selected)}>
                <FontAwesomeIcon icon={faCloudArrowDown} /> Redownload
              </ActionButton>
            </Purchase>
          }
        />
      )}

      <ConsoleWindow
        icon={<FontAwesomeIcon icon={faBagShopping} />}
        title="Nintendo eShop"
        accent="#ff7d00"
        hints={[{ button: "A", label: "OK" }]}
        sidebar={tabs.map((t) => (
          <NavItem key={t.id} type="button" $active={t.id === tab} onClick={() => setTab(t.id)}>
            <FontAwesomeIcon icon={t.icon} fixedWidth />
            {t.label}
          </NavItem>
        ))}
      >
        <AnimatePresence mode="wait">
          <motion.div
            key={tab}
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.18 }}
          >
            {tab === "discover" && <Discover onOpen={openGame} />}
            {tab === "search" && <Search onOpen={openGame} />}
            {tab === "redownload" && <Redownload onRedownload={redownload} />}
          </motion.div>
        </AnimatePresence>
      </ConsoleWindow>
      {toast}
    </motion.div>
  );
};

const Discover = ({ onOpen }) => {
  const [slide, setSlide] = useState(0);

  // Rotate the banner every few seconds.
  useEffect(() => {
    const id = setInterval(() => setSlide((s) => (s + 1) % featuredGames.length), 5000);
    return () => clearInterval(id);
  }, []);

  const game = featuredGames[slide];

  return (
    <>
      <Banner>
        <AnimatePresence mode="popLayout">
          <BannerSlide
            key={game.id}
            type="button"
            onClick={() => onOpen(game)}
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.5 }}
          >
            <img src={game.details.screenshots[1]} alt="" />
            <BannerText>
              <small>Featured</small>
              <h2>{game.title}</h2>
              <span>View details</span>
            </BannerText>
          </BannerSlide>
        </AnimatePresence>
        <BannerDots>
          {featuredGames.map((g, i) => (
            <button
              key={g.id}
              type="button"
              aria-label={`Show ${g.title}`}
              aria-current={i === slide}
              onClick={() => setSlide(i)}
            />
          ))}
        </BannerDots>
      </Banner>

      <SectionTitle>Recommended for you</SectionTitle>
      <TileGrid>
        {featuredGames.map((g) => (
          <GameCard key={g.id} game={g} onSelect={onOpen} />
        ))}
      </TileGrid>

      <SectionTitle>All software</SectionTitle>
      <TileGrid>
        {games
          .filter((g) => !g.featured)
          .map((g) => (
            <GameCard key={g.id} game={g} onSelect={onOpen} />
          ))}
      </TileGrid>
    </>
  );
};

const Search = ({ onOpen }) => {
  const [query, setQuery] = useState("");
  const results = useMemo(() => {
    const q = query.trim().toLowerCase();
    return q ? games.filter((g) => g.title.toLowerCase().includes(q)) : games;
  }, [query]);

  return (
    <>
      <SearchBox>
        <FontAwesomeIcon icon={faMagnifyingGlass} />
        <input
          type="search"
          placeholder="Search for software"
          value={query}
          onChange={(e) => setQuery(e.target.value)}
          autoFocus
        />
      </SearchBox>
      {results.length ? (
        <TileGrid>
          {results.map((g) => (
            <GameCard key={g.id} game={g} onSelect={onOpen} />
          ))}
        </TileGrid>
      ) : (
        <Empty>No software matches “{query}”.</Empty>
      )}
    </>
  );
};

const Redownload = ({ onRedownload }) => (
  <>
    <SectionTitle as="p" style={{ marginTop: 0 }}>
      Software you've purchased with this account.
    </SectionTitle>
    <List>
      {games.map((g) => (
        <ListRow key={g.id} type="button" onClick={() => onRedownload(g)}>
          <img src={g.cover} alt="" />
          <span>{g.title}</span>
          <Installed>
            <FontAwesomeIcon icon={faCircleCheck} /> Installed
          </Installed>
        </ListRow>
      ))}
    </List>
  </>
);

export default EShop;

const Banner = styled.div`
  position: relative;
  aspect-ratio: 21 / 9;
  overflow: hidden;
  border-radius: 18px;
  background: var(--panel-2);

  @media (max-width: 760px) {
    aspect-ratio: 16 / 10;
  }
`;

const BannerSlide = styled(motion.button)`
  position: absolute;
  inset: 0;
  padding: 0;
  border: none;
  background: none;
  cursor: pointer;
  outline: none;

  img {
    width: 100%;
    height: 100%;
    object-fit: cover;
  }
  &:focus-visible {
    box-shadow: inset 0 0 0 4px var(--glow-b);
  }
`;

const BannerText = styled.div`
  position: absolute;
  inset: auto 0 0 0;
  display: flex;
  flex-direction: column;
  align-items: flex-start;
  gap: 6px;
  padding: 70px clamp(16px, 3vw, 34px) clamp(18px, 3vw, 34px);
  background: linear-gradient(to top, rgba(0, 0, 0, 0.85), transparent);
  color: #fff;
  text-align: left;

  small {
    color: var(--accent);
    font-size: 0.8rem;
    font-weight: 800;
    letter-spacing: 0.06em;
    text-transform: uppercase;
  }
  h2 {
    font-size: clamp(1.3rem, 3vw, 2.3rem);
    font-weight: 800;
  }
  span {
    margin-top: 6px;
    padding: 8px 18px;
    border-radius: 999px;
    background: var(--accent);
    font-size: 0.9rem;
    font-weight: 700;
  }
`;

const BannerDots = styled.div`
  position: absolute;
  right: 20px;
  bottom: 20px;
  display: flex;
  gap: 8px;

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

const SectionTitle = styled.h3`
  margin: 32px 0 16px;
  font-size: 1.2rem;
  font-weight: 700;
`;

const TileGrid = styled.div`
  display: grid;
  grid-template-columns: repeat(auto-fill, minmax(clamp(110px, 12vw, 170px), 1fr));
  column-gap: 20px;
  row-gap: 44px;
  padding: 4px 4px 30px;
`;

const SearchBox = styled.label`
  display: flex;
  align-items: center;
  gap: 12px;
  margin-bottom: 26px;
  padding: 0 18px;
  border-radius: 999px;
  background: var(--panel-2);
  box-shadow: inset 0 0 0 1px var(--line);
  color: var(--muted);

  &:focus-within {
    box-shadow: inset 0 0 0 2px var(--accent);
  }
  input {
    flex: 1;
    height: 52px;
    border: none;
    background: none;
    color: var(--text);
    font-family: inherit;
    font-size: 1.05rem;
    outline: none;
  }
`;

const Empty = styled.p`
  padding: 40px 0;
  color: var(--muted);
  text-align: center;
`;

const List = styled.div`
  display: flex;
  flex-direction: column;
`;

const ListRow = styled.button`
  display: flex;
  align-items: center;
  gap: 16px;
  padding: 10px 12px;
  border: none;
  border-bottom: 1px solid var(--line);
  border-radius: 8px;
  background: none;
  color: var(--text);
  font-family: inherit;
  font-size: 1.05rem;
  font-weight: 600;
  text-align: left;
  cursor: pointer;
  outline: none;
  ${selectGlow}

  &:hover {
    background: var(--row-hover);
  }
  img {
    width: 56px;
    height: 56px;
    border-radius: 10px;
    object-fit: cover;
  }
  span {
    flex: 1;
  }
`;

const Installed = styled.span`
  flex: 0 0 auto !important;
  color: var(--muted);
  font-size: 0.9rem;
`;

const Purchase = styled.div`
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  gap: 16px;
  margin-top: 28px;
`;

const Owned = styled.span`
  display: inline-flex;
  align-items: center;
  gap: 8px;
  color: #4cd964;
  font-weight: 700;
`;

const ActionButton = styled.button`
  display: inline-flex;
  align-items: center;
  gap: 8px;
  padding: 12px 24px;
  border: none;
  border-radius: 999px;
  background: #ff7d00;
  color: #fff;
  font-family: inherit;
  font-size: 1rem;
  font-weight: 700;
  cursor: pointer;
  transition: transform 0.15s ease, background 0.15s ease;

  &:hover {
    background: #ff9124;
    transform: translateY(-2px);
  }
`;
