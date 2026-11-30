import { useRef, useState } from "react";
import styled from "styled-components";
import { motion, AnimatePresence } from "framer-motion";
import emailjs from "@emailjs/browser";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import {
  faUser,
  faChartColumn,
  faUserPlus,
  faArrowUpRightFromSquare,
  faPaperPlane,
} from "@fortawesome/free-solid-svg-icons";
import { profile } from "../../data/profile";
import { ConsoleWindow, NavItem } from "../ui/ConsoleWindow";
import { selectGlow } from "../ui/selectGlow";
import { useToast } from "../ui/Toast";

const tabs = [
  { id: "profile", label: "Profile", icon: faUser },
  { id: "activity", label: "Play Activity", icon: faChartColumn },
  { id: "friend", label: "Add Friend", icon: faUserPlus },
];

export const ProfileBox = () => {
  const [tab, setTab] = useState("profile");
  const [toast, showToast] = useToast();

  return (
    <ConsoleWindow
      icon={<Avatar src={profile.avatar} alt="" />}
      title={`${profile.userName}'s Page`}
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
          initial={{ opacity: 0, x: 12 }}
          animate={{ opacity: 1, x: 0 }}
          exit={{ opacity: 0, x: -12 }}
          transition={{ duration: 0.18 }}
        >
          {tab === "profile" && <ProfileTab />}
          {tab === "activity" && <ActivityTab />}
          {tab === "friend" && <FriendTab onMessage={showToast} />}
        </motion.div>
      </AnimatePresence>
      {toast}
    </ConsoleWindow>
  );
};

// Shared header: picture, name, what you're playing.
const UserCard = ({ image, name, extra }) => (
  <Card>
    <CardImage src={image} alt="" />
    <CardInfo>
      <h2>{name}</h2>
      <Status>
        <img src={profile.nowPlaying.cover} alt="" />
        <span>
          <Online>Online</Online>
          {profile.nowPlaying.title}
        </span>
      </Status>
      {extra}
    </CardInfo>
  </Card>
);

const ProfileTab = () => (
  <>
    <UserCard image={profile.photo} name={profile.realName} />

    <Section>
      <h3>About me</h3>
      {profile.about.map((paragraph, i) => (
        <p key={i}>
          {paragraph.map((part, j) =>
            typeof part === "string" ? (
              part
            ) : (
              <a key={j} href={part.href} target="_blank" rel="noreferrer">
                {part.text}
              </a>
            )
          )}
        </p>
      ))}
    </Section>

    <Section>
      <h3>Find me online</h3>
      <Socials>
        {profile.socials.map((s) => (
          <Social
            key={s.label}
            href={s.href}
            target="_blank"
            rel="noreferrer"
            style={{ "--brand": s.color }}
          >
            <FontAwesomeIcon icon={s.icon} />
            <span>{s.label}</span>
            <FontAwesomeIcon icon={faArrowUpRightFromSquare} className="out" />
          </Social>
        ))}
      </Socials>
    </Section>
  </>
);

const ActivityTab = () => (
  <>
    <UserCard
      image={profile.avatar}
      name={profile.userName}
      extra={<FriendCode>Friend Code: {profile.friendCode}</FriendCode>}
    />
    <Section>
      <h3>Play Activity</h3>
      <ActivityList>
        {profile.playActivity.map((game) => (
          <li key={game.title}>
            <img src={game.cover} alt="" />
            <div>
              <strong>{game.title}</strong>
              <span className={game.highlight ? "highlight" : undefined}>{game.note}</span>
            </div>
          </li>
        ))}
      </ActivityList>
    </Section>
  </>
);

const FriendTab = ({ onMessage }) => {
  const form = useRef(null);
  const [sending, setSending] = useState(false);

  const sendEmail = async (e) => {
    e.preventDefault();
    setSending(true);
    try {
      await emailjs.sendForm(
        "service_6mygxcm",
        "template_hskicnp",
        form.current,
        "gfne2tBzcCa0_pY0B"
      );
      form.current.reset();
      onMessage("Message sent! Thanks for reaching out.");
    } catch {
      onMessage("Couldn't send your message. Please try again later.");
    } finally {
      setSending(false);
    }
  };

  return (
    <>
      <Section style={{ borderTop: "none", paddingTop: 0 }}>
        <h3>Wanna get in touch?</h3>
        <p>
          If you liked this app, send me a message below, or reach me through my
          portfolio site at{" "}
          <a href="https://www.justinlemos.com" target="_blank" rel="noreferrer">
            justinlemos.com
          </a>
          .
        </p>
      </Section>
      <Form ref={form} onSubmit={sendEmail}>
        <label>
          Name
          <input type="text" name="name" placeholder="Enter your name" required />
        </label>
        <label>
          Email
          <input type="email" name="email" placeholder="Enter your email" required />
        </label>
        <label className="full">
          Message
          <textarea name="message" rows="7" placeholder="Type your message…" required />
        </label>
        <SendButton type="submit" disabled={sending}>
          <FontAwesomeIcon icon={faPaperPlane} />
          {sending ? "Sending…" : "Send message"}
        </SendButton>
      </Form>
    </>
  );
};

const Avatar = styled.img`
  width: 40px;
  height: 40px;
  border-radius: 50%;
  object-fit: cover;
  box-shadow: 0 0 0 2px var(--accent);
`;

const Card = styled.div`
  display: flex;
  align-items: center;
  gap: clamp(16px, 3vw, 32px);
  padding-bottom: 28px;

  @media (max-width: 560px) {
    flex-direction: column;
    text-align: center;
  }
`;

const CardImage = styled.img`
  flex-shrink: 0;
  width: clamp(110px, 14vw, 160px);
  aspect-ratio: 1;
  border-radius: 50%;
  object-fit: cover;
  box-shadow: 0 8px 24px rgba(0, 0, 0, 0.3);
`;

const CardInfo = styled.div`
  display: flex;
  flex-direction: column;
  gap: 14px;

  h2 {
    font-size: clamp(1.6rem, 3vw, 2.2rem);
    font-weight: 800;
  }
  @media (max-width: 560px) {
    align-items: center;
  }
`;

const Status = styled.div`
  display: flex;
  align-items: center;
  gap: 12px;

  img {
    width: 48px;
    height: 48px;
    border-radius: 10px;
    object-fit: cover;
  }
  span {
    display: flex;
    flex-direction: column;
    font-weight: 600;
    text-align: left;
  }
`;

const Online = styled.small`
  display: flex;
  align-items: center;
  gap: 6px;
  color: #6ad900;
  font-size: 0.8rem;
  font-weight: 800;

  &::before {
    content: "";
    width: 10px;
    height: 10px;
    border-radius: 3px;
    background: #a5f70f;
  }
`;

const FriendCode = styled.span`
  align-self: flex-start;
  padding: 6px 14px;
  border-radius: 999px;
  background: var(--row-hover);
  box-shadow: inset 0 0 0 1px var(--line);
  color: var(--muted);
  font-size: 0.9rem;
  font-weight: 600;

  @media (max-width: 560px) {
    align-self: center;
  }
`;

const Section = styled.section`
  padding: 24px 0;
  border-top: 1px solid var(--line);

  h3 {
    margin-bottom: 14px;
    font-size: 1.15rem;
    font-weight: 700;
  }
  p {
    max-width: 760px;
    color: var(--muted);
    line-height: 1.75;
  }
  p + p {
    margin-top: 12px;
  }
  a {
    color: var(--accent);
    font-weight: 600;
  }
`;

const Socials = styled.div`
  display: grid;
  grid-template-columns: repeat(auto-fill, minmax(180px, 1fr));
  gap: 14px;
`;

const Social = styled.a`
  display: flex;
  align-items: center;
  gap: 12px;
  padding: 14px 16px;
  border-radius: 14px;
  background: var(--panel-2);
  color: var(--text);
  font-weight: 700;
  outline: none;
  transition: transform 0.15s ease;
  ${selectGlow}

  > svg:first-child {
    display: grid;
    place-items: center;
    width: 22px;
    height: 22px;
    padding: 8px;
    border-radius: 10px;
    background: var(--brand);
    color: #fff;
  }
  span {
    flex: 1;
  }
  .out {
    color: var(--muted);
    font-size: 0.8rem;
  }
  &:hover {
    transform: translateY(-2px);
  }
`;

const ActivityList = styled.ul`
  display: flex;
  flex-direction: column;
  list-style: none;

  li {
    display: flex;
    align-items: center;
    gap: 16px;
    padding: 12px 0;
    border-bottom: 1px solid var(--line);
  }
  img {
    width: 64px;
    height: 64px;
    border-radius: 12px;
    object-fit: cover;
  }
  div {
    display: flex;
    flex-direction: column;
    gap: 4px;
  }
  strong {
    font-size: 1.05rem;
  }
  span {
    color: var(--muted);
    font-size: 0.95rem;
  }
  .highlight {
    color: var(--accent);
    font-weight: 600;
  }
`;

const Form = styled.form`
  display: grid;
  grid-template-columns: 1fr 1fr;
  gap: 18px;
  max-width: 760px;

  label {
    display: flex;
    flex-direction: column;
    gap: 8px;
    font-size: 0.9rem;
    font-weight: 700;
  }
  .full {
    grid-column: 1 / -1;
  }
  input,
  textarea {
    padding: 12px 14px;
    border: none;
    border-radius: 10px;
    background: var(--panel-2);
    box-shadow: inset 0 0 0 1px var(--line);
    color: var(--text);
    font-family: inherit;
    font-size: 1rem;
    resize: vertical;
    outline: none;
    transition: box-shadow 0.15s ease;
    /* The rest of the UI disables text selection; forms need it. */
    user-select: text;
  }
  input:focus,
  textarea:focus {
    box-shadow: inset 0 0 0 2px var(--accent);
  }
  ::placeholder {
    color: var(--muted);
  }

  @media (max-width: 560px) {
    grid-template-columns: 1fr;
  }
`;

const SendButton = styled.button`
  grid-column: 1 / -1;
  justify-self: start;
  display: inline-flex;
  align-items: center;
  gap: 10px;
  padding: 12px 26px;
  border: none;
  border-radius: 999px;
  background: var(--accent);
  color: #fff;
  font-family: inherit;
  font-size: 1rem;
  font-weight: 700;
  cursor: pointer;
  transition: transform 0.15s ease, opacity 0.15s ease;

  &:hover:not(:disabled) {
    transform: translateY(-2px);
  }
  &:disabled {
    opacity: 0.6;
    cursor: wait;
  }
`;
