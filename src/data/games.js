// Every game in the app lives here. The home menu, the game library and the
// game details popup all read from this list, so adding a game or changing its
// info only has to happen in one place.

// Cover art
import MetroidCover from "../img/CoverArt/metroiddread.webp";
import PokemonCover from "../img/CoverArt/pokemonlegendsarceus.webp";
import KirbyCover from "../img/CoverArt/kirby.webp";
import SmashCover from "../img/CoverArt/smashbros.webp";
import MarioPartyCover from "../img/CoverArt/marioparty.webp";
import Bayonetta from "../img/CoverArt/Library/Bayonetta.avif";
import BotW from "../img/CoverArt/Library/Botw.webp";
import CozyGrove from "../img/CoverArt/Library/CozyGrove.webp";
import FireEmblem from "../img/CoverArt/Library/FE3Houses.webp";
import HyruleWarriors from "../img/CoverArt/Library/HyruleWarriorsAoC.webp";
import KirbyBuffet from "../img/CoverArt/Library/KirbyDreamBuffet.webp";
import MarioGolf from "../img/CoverArt/Library/MarioGolf.webp";
import MarioKart from "../img/CoverArt/Library/MarioKart.webp";
import MonsterHunter from "../img/CoverArt/Library/MonsterHunterRise.webp";
import Stardew from "../img/CoverArt/Library/StardewValley.webp";
import Staxel from "../img/CoverArt/Library/Staxel.webp";
import Mario3D from "../img/CoverArt/Library/SuperMario3DAllStars.webp";
import Xenoblade from "../img/CoverArt/Library/Xenoblade.avif";

// Screenshots for the detail popups: every image in a game's folder, cover
// art first, then 1, 2, 3...
const shots = import.meta.glob("../img/{Metroid,Pokemon,Kirby,Smash,MarioParty}/*", {
  eager: true,
  import: "default",
});
const screenshotsFrom = (folder) =>
  Object.keys(shots)
    .filter((path) => path.includes(`/${folder}/`))
    .sort((a, b) =>
      a.includes("CoverArt") ? -1 : b.includes("CoverArt") ? 1 : a.localeCompare(b, "en", { numeric: true })
    )
    .map((path) => shots[path]);

// Facts below come from each game's Nintendo eShop page, ESRB listing, or
// Wikipedia (see the README for sources).
export const games = [
  {
    id: "metroid-dread",
    title: "Metroid Dread",
    cover: MetroidCover,
    featured: true,
    details: {
      screenshots: screenshotsFrom("Metroid"),
      publisher: "Nintendo",
      rating: { esrb: "T", descriptors: "Animated Blood, Fantasy Violence" },
      releaseDate: "October 8, 2021",
      players: "Single Player",
      fileSize: "4.3 GB",
      sections: [
        {
          paragraphs: [
            "Upon investigating a mysterious transmission on Planet ZDR, Samus faces a mysterious foe that traps her in this dangerous world. The remote planet has been overrun by vicious alien lifeforms and murderous robots called E.M.M.I. Hunt or be hunted as you make your way through a labyrinth of enemies in Samus’ most intense side-scrolling adventure yet.",
          ],
        },
        {
          heading: "Samus is more agile and capable than ever",
          paragraphs: [
            "Guide Samus Aran, an intergalactic bounty hunter raised by an ancient tribe, and traverse the many environments of a dangerous world. Parkour over obstacles, slide through tight spaces, counter enemies, and battle your way through the planet. Through her countless missions, Samus has never experienced a threat like the dread of ZDR.",
          ],
        },
        {
          heading: "Power up and find more ways to explore and secrets to uncover",
          paragraphs: [
            "Gain abilities and return to previous areas to find new areas and hidden upgrades in classic Metroid™ gameplay. Planet ZDR’s sprawling map is home to many secrets to discover and powers to find. You’ll need to be prepared to evade and destroy E.M.M.I. robots and overcome the dread plaguing ZDR.",
          ],
        },
        {
          heading:
            "New modes let you ease into ZDR, experience true dread, or take on a boss gauntlet",
          paragraphs: [
            "If this is your first time sprinting and shooting as Samus, the new Rookie Mode increases health gained from items and decreases damage from bosses. Bounty Hunters looking for a true challenge can face the new Dread Mode, which can be unlocked if the Hard Mode is finished. Complete the game to unlock Boss Rush* and fight Samus’ most formidable foes one-after-another to try to get the best time possible!",
          ],
        },
      ],
    },
  },
  {
    id: "pokemon-legends-arceus",
    title: "Pokémon Legends: Arceus",
    cover: PokemonCover,
    featured: true,
    details: {
      screenshots: screenshotsFrom("Pokemon"),
      publisher: "Nintendo",
      rating: { esrb: "E", descriptors: "Mild Fantasy Violence" },
      releaseDate: "January 28, 2022",
      players: "Single Player or Online",
      fileSize: "6.1 GB",
      sections: [
        {
          heading:
            "Discover the Hisui region, Jubilife Village, and the characters of Pokémon Legends: Arceus.",
          paragraphs: [
            "Your adventure is set in the expansive natural majesty of the Hisui region, in an age long ago when it was rare for people and Pokémon to live in close harmony. In time, this land of Hisui will come to be called Sinnoh—a region you may know well.",
            "Mount Coronet rises from the center of the Hisui region, surrounded on all sides by areas with distinct environments. Each area is rich in its own natural features and plays host to different Pokémon ecosystems. One such area is the Obsidian Fieldlands, which is resplendent with gorgeous flowers and verdant vegetation—what’s more, it appears to teem with Pokémon that favor meadows and forests.",
          ],
        },
        {
          heading:
            "Arceus, the Alpha Pokémon, Is Said to Have Shaped All There Is in This World",
          paragraphs: [
            "During your adventure, you will explore and survey the Hisui region and become more involved with the leaders of the Diamond and Pearl Clans—eventually finding yourself drawn into the mysteries surrounding Arceus, whose secrets may be uncovered atop Mount Coronet.",
          ],
        },
      ],
    },
  },
  {
    id: "kirby-forgotten-land",
    title: "Kirby and the Forgotten Land",
    cover: KirbyCover,
    featured: true,
    details: {
      screenshots: screenshotsFrom("Kirby"),
      publisher: "Nintendo",
      rating: { esrb: "E10+", descriptors: "Cartoon Violence" },
      releaseDate: "March 25, 2022",
      players: "Single Player, Local Co-op",
      fileSize: "5.8 GB",
      sections: [
        {
          paragraphs: [
            "Float off on an all-new adventure as the powerful puffball, Kirby. Explore in 3D stages as you discover a mysterious world with abandoned structures from a past civilization—like a shopping mall?! Copy enemies’ abilities like the new Drill and Ranger and use them to attack, explore your surroundings, and save the kidnapped Waddle Dees from the ferocious Beast Pack alongside the mysterious Elfilin. Hope you’re hungry for an unforgettable adventure!",
          ],
        },
        {
          heading:
            "Get a mouthful of real-world objects for all-new, powerful transformations",
          paragraphs: [
            "Feeling hungry? Kirby can inhale real-world objects and transform using Mouthful Mode! Why get one drink from a vending machine when you can swallow the whole thing? Then, use your boxy body to shoot out cans at baddies. Consume a car to gain some wheels and slam through walls. Sit back and take it all in...literally.",
          ],
        },
        {
          heading: "Join up with a pointy partner, Bandana Waddle Dee, in co-op play",
          paragraphs: [
            "Pass a Joy-Con™ controller to a buddy to play as the spear-wielding Bandana Waddle Dee and help each other explore and battle through this colorful world. While Kirby can float and inhale enemies, Bandana Waddle Dee can spin and stab with his sturdy spear. Find friendship in this forgotten world and save the Waddle Dees!",
            "Float over obstacles and fight through enemies on your way to each stage’s goal as you slash, poke, freeze, and hammer using Kirby’s copy abilities. The tough puff is truly put to the test in dynamic boss battles that will keep you dancing about the arena. Choose from two difficulty modes for either a light, breezy adventure or a more challenging experience.",
          ],
        },
      ],
    },
  },
  {
    id: "smash-ultimate",
    title: "Super Smash Bros. Ultimate",
    cover: SmashCover,
    featured: true,
    details: {
      screenshots: screenshotsFrom("Smash"),
      publisher: "Nintendo",
      rating: { esrb: "E10+", descriptors: "Cartoon Violence, Suggestive Themes, Comic Mischief" },
      releaseDate: "December 7, 2018",
      players: "Single Player, Local Co-op, Online",
      fileSize: "17.3 GB",
      sections: [
        {
          paragraphs: [
            "Gaming icons clash in the ultimate brawl you can play anytime, anywhere! Smash rivals off the stage as new characters Simon Belmont and King K. Rool join Inkling, Ridley, and every fighter in Super Smash Bros. history. Enjoy enhanced speed and combat at new stages based on the Castlevania series, Super Mario Odyssey, and more!",
            "Having trouble choosing a stage? Then select the Stage Morph option to transform one stage into another while battling—a series first! Plus, new echo fighters Dark Samus, Richter Belmont, and Chrom join the battle. Whether you play locally or online, savor the faster combat, new attacks, and new defensive options, like a perfect shield. Jam out to 900 different music compositions and go 1-on-1 with a friend, hold a 4-player free-for-all, kick it up to 8-player battles and more! Feel free to bust out your GameCube controllers—legendary couch competitions await—or play together anytime, anywhere!",
          ],
        },
      ],
    },
  },
  {
    id: "mario-party-superstars",
    title: "Mario Party Superstars",
    cover: MarioPartyCover,
    featured: true,
    details: {
      screenshots: screenshotsFrom("MarioParty"),
      publisher: "Nintendo",
      rating: { esrb: "E", descriptors: "Mild Cartoon Violence" },
      releaseDate: "October 29, 2021",
      players: "Single Player, Local Co-op, Online",
      fileSize: "2.9 GB",
      sections: [
        {
          paragraphs: [
            "Calling all superstars! The Mario Party™ series is back with 5 classic boards from the Nintendo 64 Mario Party games. Race to get the most stars (and sabotage your opponents) on boards like the stellar Space Land or the spooky Horror Land! Party at your own pace by suspending a game and picking up right where you left off! The tides can turn quickly in Mario Party, so stay vigilant, partygoers. All modes can be played online*, too!",
          ],
        },
        {
          heading:
            "Play 100 classic minigames from the Nintendo 64 and Nintendo GameCube™ games and more in Mt. Minigames!",
          paragraphs: [
            "Try your hand at a superstar collection of minigames from throughout the Mario Party series. Whether you are saving up coins for stars in board game mode or enjoy one of the 7 modes included in Mt. Minigames, there is nothing quite like being the last one standing in Bumper Balls or the first team making it out of the darkness in Dungeon Duos. All minigames are played with button controls, so you can stick to the Joy-Con™ controller or bust out the Nintendo Switch™ Pro Controller or a Nintendo Switch Lite system.",
          ],
        },
        {
          heading: "Party with superstars near or far",
          paragraphs: [
            "Bring the party anytime, anywhere with same-system**, local wireless**, or online* play. Use stickers to praise or pester fellow players as you race across the board collecting stars. All modes support online multiplayer, so you can hop in with friends for a few minigames or a marathon 30-turn match. Victory is just as sweet (and stealing stars is just as satisfying) from anywhere across the globe.",
          ],
        },
      ],
    },
  },
  {
    id: "bayonetta",
    title: "Bayonetta",
    cover: Bayonetta,
    details: {
      releaseDate: "February 16, 2018",
      players: "Single Player",
      fileSize: "8.8 GB",
      publisher: "Nintendo",
      rating: { esrb: "M", descriptors: "Blood and Gore, Intense Violence, Partial Nudity, Strong Language, Suggestive Themes" },
      sections: [
        {
          paragraphs: [
            "PlatinumGames' stylish action classic, originally released in 2009 and directed by Hideki Kamiya, arrives on Nintendo Switch.",
            "Play as Bayonetta, a witch who fights with guns in her hands and heels and summons demons with her own hair. Dodge an attack at the last possible moment to trigger Witch Time, which slows everything down for a counterattack.",
            "Every encounter is graded, so there's always a higher rank to chase.",
          ],
        },
      ],
    },
  },
  {
    id: "botw",
    title: "The Legend of Zelda: Breath of the Wild",
    cover: BotW,
    details: {
      releaseDate: "March 3, 2017",
      players: "Single Player",
      fileSize: "14.4 GB",
      publisher: "Nintendo",
      rating: { esrb: "E10+", descriptors: "Fantasy Violence, Mild Suggestive Themes, Use of Alcohol" },
      sections: [
        {
          paragraphs: [
            "Link wakes from a hundred-year sleep with no memory and sets out across a vast, open Hyrule to defeat Calamity Ganon.",
            "Climb almost any surface, glide with the paraglider, and use the Sheikah Slate's runes to solve puzzles in more than 100 Shrines of Trials.",
            "Weapons break with use, and cooking meals and elixirs keeps you alive. It was a launch title for Nintendo Switch.",
          ],
        },
      ],
    },
  },
  {
    id: "cozy-grove",
    title: "Cozy Grove",
    cover: CozyGrove,
    details: {
      releaseDate: "April 8, 2021",
      players: "Single Player",
      fileSize: "1.3 GB",
      publisher: "The Quantum Astrophysicists Guild",
      rating: { esrb: "E10+", descriptors: "Comic Mischief, Use of Alcohol" },
      sections: [
        {
          paragraphs: [
            "Camp on a haunted, ever-changing island as a Spirit Scout and help its ghostly bear residents move on.",
            "New quests unlock in real time each day, so the story unfolds a little at a time over weeks of play.",
            "Fish, craft, and decorate, bringing color back to the island as you go.",
          ],
        },
      ],
    },
  },
  {
    id: "fire-emblem-3h",
    title: "Fire Emblem: Three Houses",
    cover: FireEmblem,
    details: {
      releaseDate: "July 26, 2019",
      players: "Single Player, Online",
      fileSize: "11.6 GB",
      publisher: "Nintendo",
      rating: { esrb: "T", descriptors: "Blood, Suggestive Themes, Violence" },
      sections: [
        {
          paragraphs: [
            "Become a professor at the Officers Academy on the continent of Fódlan and choose one of three houses to lead.",
            "Your choice of house shapes the story you see, and the students you teach become the units you command.",
            "Turn-based tactical battles alternate with life at the monastery: teaching, building bonds, and preparing for war.",
          ],
        },
      ],
    },
  },
  {
    id: "hyrule-warriors-aoc",
    title: "Hyrule Warriors: Age of Calamity",
    cover: HyruleWarriors,
    details: {
      releaseDate: "November 20, 2020",
      players: "1–2 Players (same system)",
      fileSize: "11.1 GB",
      publisher: "Nintendo",
      rating: { esrb: "T", descriptors: "Fantasy Violence" },
      sections: [
        {
          paragraphs: [
            "Set 100 years before Breath of the Wild, this action game tells the story of the Great Calamity.",
            "Fight huge armies as Link, Zelda, the four Champions, and a young Impa, each with their own moves.",
            "Players with Breath of the Wild save data on their system get a bonus item.",
          ],
        },
      ],
    },
  },
  {
    id: "kirby-dream-buffet",
    title: "Kirby's Dream Buffet",
    cover: KirbyBuffet,
    details: {
      releaseDate: "August 17, 2022",
      players: "1–2 Players (same system), Local Wireless 2–4, Online 1–4",
      fileSize: "1.2 GB",
      publisher: "Nintendo",
      rating: { esrb: "E", descriptors: "Mild Cartoon Violence" },
      sections: [
        {
          paragraphs: [
            "A party game where up to four Kirbys roll through dessert-themed courses, gobbling strawberries to grow bigger.",
            "Modes include the Gourmet Grand Prix, races, minigames, and a Battle Royale.",
            "Food power-ups replace Kirby's usual Copy Abilities. Available digitally.",
          ],
        },
      ],
    },
  },
  {
    id: "mario-golf",
    title: "Mario Golf: Super Rush",
    cover: MarioGolf,
    details: {
      releaseDate: "June 25, 2021",
      players: "1–4 Players (same system), Local Wireless 2–4, Online 2–4",
      fileSize: "4.2 GB",
      publisher: "Nintendo",
      rating: { esrb: "E", descriptors: "Mild Cartoon Violence" },
      sections: [
        {
          paragraphs: [
            "Tee off with Mario and friends using button controls or motion controls.",
            "Play Standard Golf, race between shots in Speed Golf, or try Battle Golf, then take your Mii through the Golf Adventure story mode.",
            "Free updates added more characters, courses, and modes.",
          ],
        },
      ],
    },
  },
  {
    id: "mario-kart-8",
    title: "Mario Kart 8 Deluxe",
    cover: MarioKart,
    details: {
      releaseDate: "April 28, 2017",
      players: "1–4 Players (same system), Local Wireless 2–8, Online 2–12",
      fileSize: "11.3 GB",
      publisher: "Nintendo",
      rating: { esrb: "E", descriptors: "Comic Mischief" },
      sections: [
        {
          paragraphs: [
            "The definitive version of Mario Kart 8, with anti-gravity tracks that let you race on walls and ceilings.",
            "Carry two items at once, and battle in a revamped Battle Mode with dedicated arenas.",
            "The Inklings from Splatoon join the roster, and you can race at home, on the go, or with friends.",
          ],
        },
      ],
    },
  },
  {
    id: "mh-rise",
    title: "Monster Hunter Rise",
    cover: MonsterHunter,
    details: {
      releaseDate: "March 26, 2021",
      players: "Single Player, Local Wireless 1–4, Online 1–4",
      fileSize: "19.8 GB",
      publisher: "Capcom",
      rating: { esrb: "T", descriptors: "Alcohol Reference, Blood, Violence" },
      sections: [
        {
          paragraphs: [
            "Defend Kamura Village by hunting huge monsters in Capcom's action RPG.",
            "Wirebugs let you grapple up cliffs, swing through the air, and even ride monsters.",
            "Your Palamute companion carries you across the map, and the Sunbreak expansion adds a whole new story.",
          ],
        },
      ],
    },
  },
  {
    id: "stardew",
    title: "Stardew Valley",
    cover: Stardew,
    details: {
      releaseDate: "October 5, 2017",
      players: "Single Player, Online 1–4",
      fileSize: "1.5 GB",
      publisher: "ConcernedApe",
      rating: { esrb: "E10+", descriptors: "Fantasy Violence, Mild Blood, Mild Language, Simulated Gambling, Use of Alcohol, Use of Tobacco" },
      sections: [
        {
          paragraphs: [
            "Inherit your grandfather's overgrown farm and start a new life in Pelican Town.",
            "Grow crops, raise animals, fish, explore the mines, and get to know the townspeople. You can even marry one.",
            "Up to four players can run a farm together online.",
          ],
        },
      ],
    },
  },
  {
    id: "staxel",
    title: "Staxel",
    cover: Staxel,
    details: {
      releaseDate: "September 23, 2021",
      players: "Single Player, Local Wireless 1–4, Online 1–4",
      fileSize: "643 MB",
      publisher: "Plukit",
      rating: { esrb: "E", descriptors: "No content descriptors" },
      sections: [
        {
          paragraphs: [
            "A block-built farming and life game set in a village you help grow.",
            "Farm crops, raise animals, take on villagers' requests, and join festivals through the seasons.",
            "Build anything with the block editor, or switch to Creative Mode for unlimited resources. Up to four players can play together.",
          ],
        },
      ],
    },
  },
  {
    id: "mario-3d-all-stars",
    title: "Super Mario 3D All-Stars",
    cover: Mario3D,
    details: {
      releaseDate: "September 18, 2020",
      players: "1–2 Players",
      fileSize: "4.9 GB",
      publisher: "Nintendo",
      rating: { esrb: "E", descriptors: "Mild Cartoon Violence" },
      sections: [
        {
          paragraphs: [
            "Super Mario 64, Super Mario Sunshine, and Super Mario Galaxy in one collection, released for the series' 35th anniversary.",
            "Includes a music player with the soundtracks of all three games.",
            "It was a limited-time release: Nintendo stopped selling it on March 31, 2021.",
          ],
        },
      ],
    },
  },
  {
    id: "xenoblade-3",
    title: "Xenoblade Chronicles 3",
    cover: Xenoblade,
    details: {
      releaseDate: "July 29, 2022",
      players: "Single Player",
      fileSize: "14.4 GB",
      publisher: "Nintendo",
      rating: { esrb: "T", descriptors: "Language, Mild Blood, Suggestive Themes, Violence" },
      sections: [
        {
          paragraphs: [
            "Explore the war-torn world of Aionios in the third main Xenoblade Chronicles adventure.",
            "Battle in real time with a party of six, switching between characters and their Arts on the fly.",
            "Pairs of characters can Interlink to fuse into powerful Ouroboros forms. The Expansion Pass adds a new story, Future Redeemed.",
          ],
        },
      ],
    },
  },
];

export const featuredGames = games.filter((game) => game.featured);

// Groups for the Game Library's "Groups" (L) menu. A game can be in several.
// "All Software" and "Favorites" are added automatically; favorites are the
// games you heart in their popup.
export const libraryGroups = [
  {
    id: "mario",
    name: "Mario",
    games: ["mario-party-superstars", "mario-golf", "mario-kart-8", "mario-3d-all-stars"],
  },
  { id: "zelda", name: "The Legend of Zelda", games: ["botw", "hyrule-warriors-aoc"] },
  { id: "kirby", name: "Kirby", games: ["kirby-forgotten-land", "kirby-dream-buffet"] },
  { id: "relaxing", name: "Relaxing", games: ["cozy-grove", "stardew", "staxel"] },
  {
    id: "action",
    name: "Action & Adventure",
    games: ["metroid-dread", "bayonetta", "mh-rise", "xenoblade-3", "botw", "hyrule-warriors-aoc"],
  },
];
