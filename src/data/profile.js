// Everything shown on "Kagyu's Page". Edit this file to update your profile.

import { faJ } from "@fortawesome/free-solid-svg-icons";
import {
  faTwitter,
  faLinkedin,
  faFacebook,
  faGithub,
} from "@fortawesome/free-brands-svg-icons";
import Avatar from "../img/CoverArt/linkTP.webp";
import Photo from "../img/CoverArt/profilepic.webp";
import MarioKart from "../img/CoverArt/Library/MarioKart.webp";
import AnimalCrossing from "../img/CoverArt/AnimalCrossing.webp";
import PaperMario from "../img/CoverArt/PaperMario.webp";
import MonsterHunter from "../img/CoverArt/Library/MonsterHunterRise.webp";
import BotW from "../img/CoverArt/Library/Botw.webp";

export const profile = {
  userName: "Kagyu",
  realName: "Justin Lemos",
  avatar: Avatar,
  photo: Photo,
  friendCode: "SW-1830-8931-4706",
  nowPlaying: { title: "Mario Kart 8 Deluxe", cover: MarioKart },
  // Paragraphs of the "About Me" box. Links are written as
  // { text, href } objects inside a paragraph array.
  about: [
    [
      "Hi, my name is Justin Lemos. I've been learning about front-end web development since late 2021. In that time, I've learned a lot about myself and what I wanna do as a career. I hope you'll continue through this site and get in touch with me!",
    ],
    [
      "I saw a set of images on Twitter of this concept on ",
      { text: "this post", href: "https://twitter.com/KirbyKid__/status/1493290175618764804" },
      ". Turns out it was a real mod for the Switch on ",
      { text: "themezer.net", href: "https://themezer.net/packs/Lava-Lamp-Blue-373" },
      " that was from a mock-up from Reddit. Anyway, I felt inspired to try making this my first real big project, so I hope you enjoy!",
    ],
  ],
  socials: [
    { label: "Twitter", href: "https://twitter.com/Kagyu24", icon: faTwitter, color: "#1d9bf0" },
    { label: "LinkedIn", href: "https://www.linkedin.com/in/justinlemos24", icon: faLinkedin, color: "#0a66c2" },
    { label: "Facebook", href: "https://www.facebook.com/justin.lemos.9", icon: faFacebook, color: "#1877f2" },
    { label: "Portfolio", href: "https://www.justinlemos.com/", icon: faJ, color: "#6b7280" },
    { label: "GitHub", href: "https://github.com/Kagyu24", icon: faGithub, color: "#8250df" },
  ],
  playActivity: [
    { title: "Animal Crossing: New Horizons", cover: AnimalCrossing, note: "Played for 5 hours" },
    { title: "Paper Mario: The Origami King", cover: PaperMario, note: "First played 2 days ago", highlight: true },
    { title: "Mario Kart 8 Deluxe", cover: MarioKart, note: "Played for 65 hours or more", highlight: true },
    { title: "Monster Hunter Rise", cover: MonsterHunter, note: "Played for 55 hours or more", highlight: true },
    { title: "The Legend of Zelda: Breath of the Wild", cover: BotW, note: "Played for 30 hours or more" },
  ],
};
