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

// Screenshots for the detail popups
import Metroid0 from "../img/Metroid/CoverArt.avif";
import Metroid1 from "../img/Metroid/Metroid1.webp";
import Metroid2 from "../img/Metroid/Metroid2.webp";
import Metroid3 from "../img/Metroid/Metroid3.webp";
import Metroid4 from "../img/Metroid/Metroid4.webp";
import Metroid5 from "../img/Metroid/Metroid5.webp";
import Pokemon0 from "../img/Pokemon/CoverArt.avif";
import Pokemon1 from "../img/Pokemon/Pokemon1.webp";
import Pokemon2 from "../img/Pokemon/Pokemon2.webp";
import Pokemon3 from "../img/Pokemon/Pokemon3.webp";
import Pokemon4 from "../img/Pokemon/Pokemon4.webp";
import Pokemon5 from "../img/Pokemon/Pokemon5.webp";
import Kirby0 from "../img/Kirby/CoverArt.webp";
import Kirby1 from "../img/Kirby/Kirby1.webp";
import Kirby2 from "../img/Kirby/Kirby2.webp";
import Kirby3 from "../img/Kirby/Kirby3.webp";
import Kirby4 from "../img/Kirby/Kirby4.webp";
import Kirby5 from "../img/Kirby/Kirby5.webp";
import Smash0 from "../img/Smash/CoverArt.avif";
import Smash1 from "../img/Smash/Smash1.webp";
import Smash2 from "../img/Smash/Smash2.avif";
import Smash3 from "../img/Smash/Smash3.avif";
import Smash4 from "../img/Smash/Smash4.avif";
import Smash5 from "../img/Smash/Smash5.avif";
import MP0 from "../img/MarioParty/CoverArt.avif";
import MP1 from "../img/MarioParty/MP1.avif";
import MP2 from "../img/MarioParty/MP2.avif";
import MP3 from "../img/MarioParty/MP3.avif";
import MP4 from "../img/MarioParty/MP4.avif";
import MP5 from "../img/MarioParty/MP5.avif";

// Age rating badges
import { ReactComponent as Everyone } from "../img/Ratings/Everyone.svg";
import { ReactComponent as Everyone10 } from "../img/Ratings/Everyone10+.svg";
import { ReactComponent as Teen } from "../img/Ratings/Teen.svg";

export const games = [
  {
    id: "metroid-dread",
    title: "Metroid Dread",
    cover: MetroidCover,
    featured: true,
    details: {
      screenshots: [Metroid0, Metroid1, Metroid2, Metroid3, Metroid4, Metroid5],
      rating: { badge: Teen, label: "Animated Blood, Fantasy Violence" },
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
      screenshots: [Pokemon0, Pokemon1, Pokemon2, Pokemon3, Pokemon4, Pokemon5],
      rating: { badge: Everyone, label: "Mild Fantasy Violence" },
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
      screenshots: [Kirby0, Kirby1, Kirby2, Kirby3, Kirby4, Kirby5],
      rating: { badge: Everyone10, label: "Cartoon Violence" },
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
      screenshots: [Smash0, Smash1, Smash2, Smash3, Smash4, Smash5],
      rating: {
        badge: Everyone10,
        label: "Cartoon Violence, Suggestive Themes, Comic Mischief",
      },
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
      screenshots: [MP0, MP1, MP2, MP3, MP4, MP5],
      rating: { badge: Everyone, label: "Mild Cartoon Violence" },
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
  // Library-only games. Add a `details` object (like the ones above) to give
  // any of these a full popup with screenshots and a description.
  { id: "bayonetta", title: "Bayonetta", cover: Bayonetta },
  { id: "botw", title: "The Legend of Zelda: Breath of the Wild", cover: BotW },
  { id: "cozy-grove", title: "Cozy Grove", cover: CozyGrove },
  { id: "fire-emblem-3h", title: "Fire Emblem: Three Houses", cover: FireEmblem },
  { id: "hyrule-warriors-aoc", title: "Hyrule Warriors: Age of Calamity", cover: HyruleWarriors },
  { id: "kirby-dream-buffet", title: "Kirby's Dream Buffet", cover: KirbyBuffet },
  { id: "mario-golf", title: "Mario Golf: Super Rush", cover: MarioGolf },
  { id: "mario-kart-8", title: "Mario Kart 8 Deluxe", cover: MarioKart },
  { id: "mh-rise", title: "Monster Hunter Rise", cover: MonsterHunter },
  { id: "stardew", title: "Stardew Valley", cover: Stardew },
  { id: "staxel", title: "Staxel", cover: Staxel },
  { id: "mario-3d-all-stars", title: "Super Mario 3D All-Stars", cover: Mario3D },
  { id: "xenoblade-3", title: "Xenoblade Chronicles 3", cover: Xenoblade },
];

export const featuredGames = games.filter((game) => game.featured);
