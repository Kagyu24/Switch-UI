import { useEffect, useRef } from "react";
import styled from "styled-components";
import { motion, AnimatePresence } from "framer-motion";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faCheck, faMagnifyingGlass, faXmark } from "@fortawesome/free-solid-svg-icons";
import { play } from "../../../sound/sound";

export const sortOptions = [
  { id: "default", label: "Recently Added" },
  { id: "az", label: "Title (A–Z)" },
  { id: "za", label: "Title (Z–A)" },
  { id: "favorites", label: "Favorites First" },
];

// The L (Groups) and R (Sort/Filter) shoulder buttons above the game grid.
// The L and R keys on the keyboard work too.
export const LibraryControls = ({
  open,
  setOpen,
  groups,
  groupId,
  setGroupId,
  sortId,
  setSortId,
  query,
  setQuery,
}) => {
  const wrapper = useRef(null);

  useEffect(() => {
    const onKey = (e) => {
      if (document.querySelector('[role="dialog"]')) return; // a game popup is open
      if (e.target.tagName === "INPUT") {
        if (e.key === "Escape") {
          e.preventDefault(); // close the menu but keep the search text
          setOpen(null);
        }
        return;
      }
      const key = e.key.toLowerCase();
      if (key === "l" || key === "r") {
        // Stop the letter being typed into the search box that opens.
        e.preventDefault();
        const menu = key === "l" ? "groups" : "sort";
        play("press");
        setOpen((o) => (o === menu ? null : menu));
      }
      if (e.key === "Escape") setOpen(null);
    };
    // Close when clicking anywhere outside the menus.
    const onClick = (e) => {
      if (wrapper.current && !wrapper.current.contains(e.target)) setOpen(null);
    };
    window.addEventListener("keydown", onKey);
    window.addEventListener("pointerdown", onClick);
    return () => {
      window.removeEventListener("keydown", onKey);
      window.removeEventListener("pointerdown", onClick);
    };
  }, [setOpen]);

  return (
    <Wrapper ref={wrapper}>
      <Shoulder
        type="button"
        aria-expanded={open === "groups"}
        onClick={() => setOpen(open === "groups" ? null : "groups")}
      >
        <kbd className="l">L</kbd> Groups
      </Shoulder>
      <Shoulder
        type="button"
        aria-expanded={open === "sort"}
        onClick={() => setOpen(open === "sort" ? null : "sort")}
      >
        <kbd className="r">R</kbd> Sort/Filter
      </Shoulder>

      <AnimatePresence>
        {open === "groups" && (
          <Menu key="groups" {...menuMotion} aria-label="Groups" data-nav-scope>
            <h3>Groups</h3>
            {groups.map((g) => (
              <Option
                key={g.id}
                type="button"
                aria-pressed={g.id === groupId}
                onClick={() => {
                  setGroupId(g.id);
                  setOpen(null);
                }}
              >
                <span>{g.name}</span>
                <small>{g.count}</small>
                {g.id === groupId && <FontAwesomeIcon icon={faCheck} />}
              </Option>
            ))}
          </Menu>
        )}

        {open === "sort" && (
          <Menu key="sort" {...menuMotion} aria-label="Sort and filter" $right data-nav-scope>
            <h3>Filter</h3>
            <Search>
              <FontAwesomeIcon icon={faMagnifyingGlass} />
              <input
                type="search"
                placeholder="Search by title"
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                autoFocus
              />
              {query && (
                <button type="button" onClick={() => setQuery("")} aria-label="Clear search">
                  <FontAwesomeIcon icon={faXmark} />
                </button>
              )}
            </Search>
            <h3>Sort</h3>
            {sortOptions.map((s) => (
              <Option
                key={s.id}
                type="button"
                aria-pressed={s.id === sortId}
                onClick={() => setSortId(s.id)}
              >
                <span>{s.label}</span>
                {s.id === sortId && <FontAwesomeIcon icon={faCheck} />}
              </Option>
            ))}
          </Menu>
        )}
      </AnimatePresence>
    </Wrapper>
  );
};

const menuMotion = {
  initial: { opacity: 0, y: -8 },
  animate: { opacity: 1, y: 0 },
  exit: { opacity: 0, y: -8 },
  transition: { duration: 0.15 },
};

const Wrapper = styled.div`
  position: relative;
  display: flex;
  gap: 10px;
`;

const Shoulder = styled.button`
  display: flex;
  align-items: center;
  gap: 10px;
  padding: 6px 12px 6px 6px;
  border: none;
  border-radius: 999px;
  background: none;
  color: #fff;
  font-family: inherit;
  font-size: clamp(0.95rem, 1.2vw, 1.15rem);
  font-weight: 700;
  text-shadow: 1px 4px 8px rgba(0, 0, 0, 0.45);
  cursor: pointer;
  transition: background 0.15s ease;

  &:hover,
  &:focus-visible,
  &[aria-expanded="true"] {
    background: rgba(255, 255, 255, 0.25);
  }
  kbd {
    display: grid;
    place-items: center;
    width: 32px;
    height: 24px;
    background: #fff;
    color: #000;
    font-family: inherit;
    font-weight: 800;
    text-shadow: none;
    box-shadow: 1px 3px 10px rgba(0, 0, 0, 0.4);
  }
  .l {
    border-radius: 14px 4px 4px 4px;
  }
  .r {
    border-radius: 4px 14px 4px 4px;
  }
`;

const Menu = styled(motion.div)`
  position: absolute;
  top: calc(100% + 10px);
  ${({ $right }) => ($right ? "right: 0;" : "left: 0;")}
  z-index: 5;
  display: flex;
  flex-direction: column;
  gap: 2px;
  width: min(300px, calc(100vw - 48px));
  padding: 12px;
  border-radius: 18px;
  background: var(--panel);
  color: var(--text);
  box-shadow: 0 16px 40px rgba(0, 0, 0, 0.45);

  h3 {
    padding: 8px 10px 6px;
    color: var(--muted);
    font-size: 0.75rem;
    font-weight: 800;
    letter-spacing: 0.06em;
    text-transform: uppercase;
  }

  @media (max-width: 560px) {
    ${({ $right }) => ($right ? "right: -8px;" : "left: -8px;")}
  }
`;

const Option = styled.button`
  display: flex;
  align-items: center;
  gap: 10px;
  min-height: 46px;
  padding: 0 12px;
  border: none;
  border-radius: 10px;
  background: none;
  color: var(--text);
  font-family: inherit;
  font-size: 1rem;
  font-weight: 600;
  text-align: left;
  cursor: pointer;
  outline: none;

  span {
    flex: 1;
  }
  small {
    color: var(--muted);
    font-weight: 600;
  }
  svg {
    color: var(--accent);
  }
  &[aria-pressed="true"] {
    color: var(--accent);
  }
  &:hover,
  &:focus-visible {
    background: var(--row-hover);
    box-shadow: inset 0 0 0 2px var(--glow-b);
  }
`;

const Search = styled.label`
  display: flex;
  align-items: center;
  gap: 10px;
  margin: 0 4px 6px;
  padding: 0 12px;
  border-radius: 999px;
  background: var(--panel-2);
  box-shadow: inset 0 0 0 1px var(--line);
  color: var(--muted);

  &:focus-within {
    box-shadow: inset 0 0 0 2px var(--accent);
  }
  input {
    flex: 1;
    min-width: 0;
    height: 42px;
    border: none;
    background: none;
    color: var(--text);
    font-family: inherit;
    font-size: 1rem;
    outline: none;
    user-select: text;
  }
  button {
    border: none;
    background: none;
    color: var(--muted);
    cursor: pointer;
  }
`;
