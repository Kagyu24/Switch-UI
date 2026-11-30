import React, { useEffect, useRef, useState } from "react";
import { useNavigate } from "react-router-dom";
import styled from "styled-components";
import { motion, AnimatePresence } from "framer-motion";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faNewspaper, faArrowLeft } from "@fortawesome/free-solid-svg-icons";
import "./globalstyle.css";
import { Circles } from "../components/Circles";
import { ConsoleWindow, NavItem } from "../components/ui/ConsoleWindow";
import { selectGlow } from "../components/ui/selectGlow";
import { newsArticles, newsCategories } from "../data/news";
import { games } from "../data/games";

const News = () => {
  const [category, setCategory] = useState("All");
  const [openArticle, setOpenArticle] = useState(null);

  const visible =
    category === "All"
      ? newsArticles
      : newsArticles.filter((a) => a.category === category);
  const featured = category === "All" ? newsArticles.find((a) => a.featured) : null;
  const rest = visible.filter((a) => a !== featured);

  return (
    <motion.div className="body" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}>
      <Circles />
      <ConsoleWindow
        icon={<FontAwesomeIcon icon={faNewspaper} />}
        title="News"
        accent="#f95455"
        hints={[{ button: "A", label: "Read" }]}
        sidebar={newsCategories.map((c) => (
          <NavItem
            key={c}
            type="button"
            $active={c === category && !openArticle}
            onClick={() => {
              setCategory(c);
              setOpenArticle(null);
            }}
          >
            {c}
          </NavItem>
        ))}
      >
        <AnimatePresence mode="wait">
          {openArticle ? (
            <Article key={openArticle.id} article={openArticle} onBack={() => setOpenArticle(null)} />
          ) : (
            <motion.div
              key={category}
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.2 }}
            >
              {featured && (
                <Hero type="button" onClick={() => setOpenArticle(featured)}>
                  <img src={featured.image} alt="" />
                  <HeroText>
                    <Channel>{featured.channel}</Channel>
                    <h2>{featured.title}</h2>
                  </HeroText>
                </Hero>
              )}
              <Grid>
                {rest.map((article) => (
                  <Card key={article.id} type="button" onClick={() => setOpenArticle(article)}>
                    <img src={article.image} alt="" />
                    <CardText>
                      <Channel>{article.category}</Channel>
                      <h3>{article.title}</h3>
                    </CardText>
                  </Card>
                ))}
              </Grid>
            </motion.div>
          )}
        </AnimatePresence>
      </ConsoleWindow>
    </motion.div>
  );
};

const Article = ({ article, onBack }) => {
  const navigate = useNavigate();
  const game = games.find((g) => g.id === article.gameId);
  const ref = useRef(null);

  // Start each article at the top, not wherever the list was scrolled to.
  useEffect(() => {
    const scroller = ref.current?.closest("main");
    if (scroller) scroller.scrollTop = 0;
  }, [article]);

  return (
    <ArticleView
      ref={ref}
      initial={{ opacity: 0, y: 12 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0 }}
      transition={{ duration: 0.2 }}
    >
      <BackLink type="button" onClick={onBack}>
        <FontAwesomeIcon icon={faArrowLeft} /> All news
      </BackLink>
      <img src={article.image} alt="" />
      <Channel>
        {article.channel} · {article.category}
      </Channel>
      <h2>{article.title}</h2>
      {article.body.map((p) => (
        <p key={p}>{p}</p>
      ))}
      {game && (
        <GameLink type="button" onClick={() => navigate(`/eshop?game=${game.id}`)}>
          <img src={game.cover} alt="" />
          <span>
            <small>Featured software</small>
            {game.title}
          </span>
        </GameLink>
      )}
    </ArticleView>
  );
};

export default News;

const tile = `
  border: none;
  padding: 0;
  background: var(--panel-2);
  color: var(--text);
  font-family: inherit;
  text-align: left;
  cursor: pointer;
  outline: none;
  overflow: hidden;
`;

const Hero = styled.button`
  ${tile}
  position: relative;
  display: block;
  width: 100%;
  aspect-ratio: 21 / 9;
  margin-bottom: 24px;
  border-radius: 18px;
  ${selectGlow}

  img {
    width: 100%;
    height: 100%;
    object-fit: cover;
    transition: transform 0.4s ease;
  }
  &:hover img {
    transform: scale(1.03);
  }

  @media (max-width: 760px) {
    aspect-ratio: 4 / 3;
  }
`;

const HeroText = styled.div`
  position: absolute;
  left: 0;
  right: 0;
  bottom: 0;
  padding: 60px clamp(16px, 3vw, 32px) clamp(16px, 2.5vw, 28px);
  background: linear-gradient(to top, rgba(0, 0, 0, 0.85), transparent);
  color: #fff;

  h2 {
    max-width: 820px;
    font-size: clamp(1.2rem, 2.4vw, 2rem);
    font-weight: 800;
    line-height: 1.25;
  }
`;

const Channel = styled.span`
  display: block;
  margin-bottom: 6px;
  color: var(--accent);
  font-size: 0.8rem;
  font-weight: 800;
  letter-spacing: 0.06em;
  text-transform: uppercase;
`;

const Grid = styled.div`
  display: grid;
  grid-template-columns: repeat(auto-fill, minmax(260px, 1fr));
  gap: 22px;
`;

const Card = styled.button`
  ${tile}
  display: flex;
  flex-direction: column;
  border-radius: 16px;
  ${selectGlow}

  img {
    width: 100%;
    aspect-ratio: 16 / 9;
    object-fit: cover;
  }
`;

const CardText = styled.div`
  padding: 14px 16px 18px;

  h3 {
    font-size: 1.05rem;
    font-weight: 700;
    line-height: 1.35;
  }
`;

const ArticleView = styled(motion.article)`
  max-width: 780px;
  margin: 0 auto;

  > img {
    width: 100%;
    aspect-ratio: 16 / 9;
    object-fit: cover;
    margin: 16px 0 22px;
    border-radius: 18px;
  }
  h2 {
    margin-bottom: 18px;
    font-size: clamp(1.4rem, 3vw, 2.1rem);
    font-weight: 800;
    line-height: 1.25;
  }
  p {
    margin-bottom: 14px;
    color: var(--muted);
    font-size: 1.05rem;
    line-height: 1.75;
  }
`;

const BackLink = styled.button`
  display: inline-flex;
  align-items: center;
  gap: 8px;
  padding: 8px 14px;
  border: none;
  border-radius: 999px;
  background: var(--row-hover);
  color: var(--text);
  font-family: inherit;
  font-weight: 600;
  cursor: pointer;

  &:hover {
    color: var(--accent);
  }
`;

const GameLink = styled.button`
  ${tile}
  display: flex;
  align-items: center;
  gap: 16px;
  width: 100%;
  margin-top: 18px;
  padding: 12px;
  border-radius: 16px;
  ${selectGlow}

  img {
    width: 72px;
    height: 72px;
    border-radius: 12px;
    object-fit: cover;
  }
  span {
    display: flex;
    flex-direction: column;
    gap: 4px;
    font-size: 1.1rem;
    font-weight: 700;
  }
  small {
    color: var(--muted);
    font-size: 0.8rem;
    font-weight: 600;
  }
`;
