// Sample News articles. Swap these for your own write-ups — the News page
// builds itself from this list. `category` controls which menu tab it shows
// under, and `featured` puts it in the big banner at the top.

import Kirby1 from "../img/Kirby/Kirby1.webp";
import Kirby3 from "../img/Kirby/Kirby3.webp";
import Metroid2 from "../img/Metroid/Metroid2.webp";
import Metroid4 from "../img/Metroid/Metroid4.webp";
import Pokemon1 from "../img/Pokemon/Pokemon1.webp";
import Pokemon3 from "../img/Pokemon/Pokemon3.webp";
import Smash2 from "../img/Smash/Smash2.avif";
import MP2 from "../img/MarioParty/MP2.avif";

export const newsCategories = ["All", "Spotlight", "Tips", "Multiplayer"];

export const newsArticles = [
  {
    id: "kirby-mouthful",
    category: "Spotlight",
    featured: true,
    channel: "Kagyu's Picks",
    date: "Spotlight",
    title: "Kirby and the Forgotten Land turns everyday objects into power-ups",
    image: Kirby1,
    gameId: "kirby-forgotten-land",
    body: [
      "Kirby's first full 3D adventure drops the pink puffball into an abandoned world full of overgrown malls, highways and amusement parks.",
      "The headline feature is Mouthful Mode: instead of copying an enemy's power, Kirby can swallow real-world objects whole. A car becomes wheels for smashing through walls, a vending machine fires cans at enemies, and a traffic cone becomes a drill.",
      "Classic copy abilities are still here too, and a second player can join as Bandana Waddle Dee for local co-op.",
    ],
  },
  {
    id: "metroid-emmi",
    category: "Tips",
    channel: "Kagyu's Picks",
    date: "Tips",
    title: "Metroid Dread: how to survive the E.M.M.I. zones",
    image: Metroid2,
    gameId: "metroid-dread",
    body: [
      "The E.M.M.I. robots are the stars of Metroid Dread, and the moments when one starts hunting you are the tensest in the game.",
      "Keep moving and learn where the zone's exit doors are before you commit to a route. If you're caught, there's a brief window to counter — watch for the flash and press the button to break free.",
      "Each E.M.M.I. can only be destroyed after you power up your arm cannon from a Central Unit, so don't try to fight them early.",
    ],
  },
  {
    id: "arceus-hisui",
    category: "Spotlight",
    channel: "Kagyu's Picks",
    date: "Spotlight",
    title: "Exploring Hisui, the Sinnoh region of long ago",
    image: Pokemon1,
    gameId: "pokemon-legends-arceus",
    body: [
      "Pokémon Legends: Arceus is set in the Hisui region, an earlier version of Sinnoh, at a time when people and Pokémon rarely lived side by side.",
      "Instead of routes and gyms, you explore wide-open areas like the Obsidian Fieldlands, sneaking up on wild Pokémon and catching them straight from the overworld.",
      "Your main job is filling out the region's first-ever Pokédex, which means catching, battling and studying each species in different ways.",
    ],
  },
  {
    id: "smash-stage-morph",
    category: "Multiplayer",
    channel: "Kagyu's Picks",
    date: "Multiplayer",
    title: "Can't pick a stage in Smash Ultimate? Let Stage Morph decide",
    image: Smash2,
    gameId: "smash-ultimate",
    body: [
      "Super Smash Bros. Ultimate has every fighter in the series' history, plus a huge list of stages to battle on.",
      "Stage Morph lets you pick two stages and switches between them partway through a match, which keeps long sessions with friends feeling fresh.",
      "Up to eight players can battle at once, and GameCube controllers are supported for anyone who learned Smash the classic way.",
    ],
  },
  {
    id: "mario-party-boards",
    category: "Multiplayer",
    channel: "Kagyu's Picks",
    date: "Multiplayer",
    title: "Mario Party Superstars brings back five classic Nintendo 64 boards",
    image: MP2,
    gameId: "mario-party-superstars",
    body: [
      "Mario Party Superstars is a greatest-hits collection: five boards from the Nintendo 64 games, including Space Land and Horror Land, rebuilt for Nintendo Switch.",
      "Mt. Minigames gathers 100 minigames from across the series, and every mode can be played online as well as on one console.",
      "All minigames use button controls, so it works just as well with a Pro Controller or a Nintendo Switch Lite.",
    ],
  },
  {
    id: "kirby-tips",
    category: "Tips",
    channel: "Kagyu's Picks",
    date: "Tips",
    title: "Kirby tips: upgrade your copy abilities at Waddle Dee Town",
    image: Kirby3,
    gameId: "kirby-forgotten-land",
    body: [
      "Every Waddle Dee you rescue helps rebuild Waddle Dee Town, the hub you return to between stages.",
      "Visit the weapons shop there to evolve your copy abilities with blueprints found in levels — upgraded abilities are much stronger in boss fights.",
      "If you'd rather focus on exploring, choose Spring-Breeze Mode for a gentler difficulty.",
    ],
  },
  {
    id: "metroid-modes",
    category: "Tips",
    channel: "Kagyu's Picks",
    date: "Tips",
    title: "New to Metroid? Start with Rookie Mode",
    image: Metroid4,
    gameId: "metroid-dread",
    body: [
      "Metroid Dread added Rookie Mode for first-time bounty hunters: items restore more health and bosses deal less damage.",
      "Once you've finished Hard Mode, Dread Mode unlocks for the ultimate challenge, and Boss Rush lets you fight every major boss back to back for the best time.",
    ],
  },
  {
    id: "arceus-tips",
    category: "Tips",
    channel: "Kagyu's Picks",
    date: "Tips",
    title: "Catching tips for Pokémon Legends: Arceus",
    image: Pokemon3,
    gameId: "pokemon-legends-arceus",
    body: [
      "Crouch in tall grass and approach Pokémon from behind — a back strike makes a catch much more likely.",
      "Throwing food or a mud ball first can distract a Pokémon, giving you time to line up a throw.",
      "Alpha Pokémon, marked by glowing red eyes, are bigger and stronger than usual. Be prepared before you get close.",
    ],
  },
];
