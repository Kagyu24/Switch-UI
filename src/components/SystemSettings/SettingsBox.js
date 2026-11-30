import React, { useEffect, useState } from "react";
import styled from "styled-components";
import { motion, AnimatePresence } from "framer-motion";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faGear, faCircleCheck, faDiamond } from "@fortawesome/free-solid-svg-icons";
import { settingsSections } from "../../data/settings";
import { useSystem } from "../../context/SystemContext";
import { ConsoleWindow, NavItem } from "../ui/ConsoleWindow";
import { Toggle } from "../ui/Toggle";
import { useToast } from "../ui/Toast";

export const SettingsBox = () => {
  const [activeId, setActiveId] = useState(settingsSections[0].id);
  const [localValues, setLocalValues] = useState({});
  const [toast, showToast] = useToast();
  const system = useSystem();
  const section = settingsSections.find((s) => s.id === activeId);

  // Rows linked to console state read/write the shared system settings;
  // the rest just remember their value while you're on the page.
  const getValue = (row) => {
    if (row.systemKey) return system[row.systemKey];
    const key = `${activeId}:${row.label}`;
    if (key in localValues) return localValues[key];
    return row.type === "choice" ? row.options[0] : row.default;
  };
  const setValue = (row, value) => {
    if (row.systemKey) return system.update(row.systemKey, value);
    setLocalValues((prev) => ({ ...prev, [`${activeId}:${row.label}`]: value }));
  };

  return (
    <ConsoleWindow
      icon={<FontAwesomeIcon icon={faGear} />}
      title="System Settings"
      hints={[{ button: "A", label: "OK" }]}
      sidebar={settingsSections.map((s) => (
        <NavItem
          key={s.id}
          type="button"
          $active={s.id === activeId}
          aria-current={s.id === activeId ? "page" : undefined}
          onClick={() => setActiveId(s.id)}
        >
          {s.title}
        </NavItem>
      ))}
    >
      <AnimatePresence mode="wait">
        <motion.div
          key={activeId}
          initial={{ opacity: 0, x: 12 }}
          animate={{ opacity: 1, x: 0 }}
          exit={{ opacity: 0, x: -12 }}
          transition={{ duration: 0.18 }}
        >
          {section.rows.map((row, i) => (
            <SettingRow
              key={i}
              row={row}
              value={getValue(row)}
              onChange={(value) => setValue(row, value)}
              onMessage={showToast}
            />
          ))}
        </motion.div>
      </AnimatePresence>
      {toast}
    </ConsoleWindow>
  );
};

const SettingRow = ({ row, value, onChange, onMessage }) => {
  const system = useSystem();

  switch (row.type) {
    case "theme":
      return (
        <ThemeGrid>
          {[
            { id: "white", name: "Basic White" },
            { id: "black", name: "Basic Black" },
          ].map((theme) => (
            <ThemeOption
              key={theme.id}
              type="button"
              aria-pressed={system.theme === theme.id}
              onClick={() => system.update("theme", theme.id)}
            >
              <Swatch $theme={theme.id}>
                <span />
                <span />
                <span />
              </Swatch>
              <span>{theme.name}</span>
              {system.theme === theme.id && (
                <FontAwesomeIcon icon={faCircleCheck} className="check" />
              )}
            </ThemeOption>
          ))}
        </ThemeGrid>
      );

    case "intro":
      return (
        <Intro>
          <img src={row.image} alt="" />
          <p>{row.text}</p>
        </Intro>
      );

    case "bullets":
      return (
        <Bullets>
          <p>{row.heading}</p>
          <ul>
            {row.items.map((item) => (
              <li key={item}>
                <FontAwesomeIcon icon={faDiamond} />
                {item}
              </li>
            ))}
          </ul>
        </Bullets>
      );

    case "info":
      return (
        <Group>
          <Row as="div" $static>
            <span>{row.label}</span>
            <Value>{row.live === "datetime" ? <LiveDateTime /> : value}</Value>
          </Row>
          <Extra row={row} />
        </Group>
      );

    default: {
      const handleClick = () => {
        if (row.type === "toggle") onChange(!value);
        if (row.type === "choice") {
          const next = (row.options.indexOf(value) + 1) % row.options.length;
          onChange(row.options[next]);
        }
        if (row.type === "action" && row.message) onMessage(row.message);
      };

      return (
        <Group>
          <Row
            type="button"
            onClick={handleClick}
            aria-pressed={row.type === "toggle" ? !!value : undefined}
          >
            <span>{row.label}</span>
            {row.type === "toggle" && (
              <ToggleWrap>
                <Value>{value ? "On" : "Off"}</Value>
                <Toggle on={!!value} />
              </ToggleWrap>
            )}
            {row.type === "choice" && <Value>{value}</Value>}
          </Row>
          <Extra row={row} />
        </Group>
      );
    }
  }
};

const Extra = ({ row }) =>
  row.description || row.note ? (
    <Description>
      {row.description && <p>{row.description}</p>}
      {row.note && (
        <p>
          <FontAwesomeIcon icon={faDiamond} /> {row.note}
        </p>
      )}
    </Description>
  ) : null;

const LiveDateTime = () => {
  const [now, setNow] = useState(new Date());
  useEffect(() => {
    const id = setInterval(() => setNow(new Date()), 10000);
    return () => clearInterval(id);
  }, []);
  return (
    <>
      {now.toLocaleDateString("en-US")}{" "}
      {now.toLocaleTimeString("en-US", { hour: "numeric", minute: "2-digit" })}
    </>
  );
};

const Group = styled.div`
  border-bottom: 1px solid var(--line);
  &:first-child {
    border-top: 1px solid var(--line);
  }
`;

const Row = styled.button`
  display: flex;
  justify-content: space-between;
  align-items: center;
  gap: 20px;
  width: 100%;
  min-height: 68px;
  padding: 0 18px;
  border: none;
  border-radius: 6px;
  background: none;
  color: var(--text);
  font-family: inherit;
  font-size: clamp(1rem, 1.4vw, 1.2rem);
  font-weight: 500;
  text-align: left;
  cursor: ${({ $static }) => ($static ? "default" : "pointer")};
  outline: none;
  transition: background 0.15s ease, box-shadow 0.15s ease;

  ${({ $static }) =>
    !$static &&
    `
    &:hover,
    &:focus-visible {
      background: var(--row-hover);
      box-shadow: inset 0 0 0 3px var(--glow-b);
    }
  `}
`;

const Value = styled.span`
  flex-shrink: 0;
  color: var(--accent);
  font-weight: 600;
`;

const ToggleWrap = styled.span`
  display: flex;
  align-items: center;
  gap: 14px;
`;

const Description = styled.div`
  padding: 0 18px 18px;
  color: var(--muted);
  font-size: 0.95rem;
  line-height: 1.55;

  p + p {
    margin-top: 8px;
  }
  svg {
    font-size: 0.7em;
    margin-right: 4px;
  }
`;

const ThemeGrid = styled.div`
  display: grid;
  grid-template-columns: repeat(auto-fill, minmax(220px, 1fr));
  gap: 20px;
`;

const ThemeOption = styled.button`
  position: relative;
  display: flex;
  flex-direction: column;
  gap: 12px;
  padding: 14px;
  border: none;
  border-radius: 14px;
  background: var(--row-hover);
  color: var(--text);
  font-family: inherit;
  font-size: 1.15rem;
  font-weight: 600;
  text-align: left;
  cursor: pointer;
  outline: none;
  transition: box-shadow 0.15s ease;

  &:hover,
  &:focus-visible {
    box-shadow: 0 0 0 3px var(--glow-b);
  }
  &[aria-pressed="true"] {
    box-shadow: 0 0 0 3px var(--accent);
  }
  .check {
    position: absolute;
    top: 22px;
    right: 22px;
    font-size: 1.6rem;
    color: var(--accent);
    background: #fff;
    border-radius: 50%;
  }
`;

const Swatch = styled.div`
  display: grid;
  grid-template-columns: 1fr 2fr;
  grid-template-rows: 1fr 1fr;
  gap: 6px;
  aspect-ratio: 16 / 9;
  padding: 10px;
  border-radius: 10px;
  background: ${({ $theme }) => ($theme === "white" ? "#ebebeb" : "#2d2d2d")};
  box-shadow: inset 0 0 0 1px var(--line);

  span {
    border-radius: 6px;
    background: ${({ $theme }) => ($theme === "white" ? "#d0d0d0" : "#454545")};
  }
  span:first-child {
    grid-row: span 2;
  }
`;

const Intro = styled.div`
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: 16px;
  padding: 10px 0 28px;
  text-align: center;

  img {
    width: min(260px, 70%);
    border-radius: 16px;
  }
  p {
    color: var(--muted);
  }
`;

const Bullets = styled.div`
  padding: 24px 18px;

  p {
    margin-bottom: 14px;
    font-size: 1.1rem;
    font-weight: 600;
  }
  ul {
    display: flex;
    flex-direction: column;
    gap: 10px;
    list-style: none;
  }
  li {
    display: flex;
    align-items: baseline;
    gap: 10px;
    color: var(--muted);
    line-height: 1.5;
  }
  svg {
    flex-shrink: 0;
    font-size: 0.65rem;
  }
`;
