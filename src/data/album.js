// Album screenshots. Every screenshotN.webp in img/Screenshots is picked up
// automatically, so adding one is just dropping a file in that folder.
// `gameNames` says which game each screenshot is from.

const gameNames = {
  1: "Super Smash Bros. Ultimate",
  2: "Kirby Star Allies",
  3: "Monster Hunter Rise",
  4: "Monster Hunter Rise",
  5: "Monster Hunter Rise",
  6: "Monster Hunter Rise",
  7: "Mario Party Superstars",
  8: "Super Mario Odyssey",
  9: "The Legend of Zelda: Breath of the Wild",
  10: "Kirby Star Allies",
  11: "The Legend of Zelda: Breath of the Wild",
  12: "Mario Strikers: Battle League",
  13: "Mario Strikers: Battle League",
  14: "Super Smash Bros. Ultimate",
  15: "Super Smash Bros. Ultimate",
  16: "The Legend of Zelda: Skyward Sword HD",
  17: "Nintendo Switch Sports",
  18: "Super Mario Party",
  19: "New Super Mario Bros. U Deluxe",
  20: "Super Mario Odyssey",
};

const files = import.meta.glob("../img/Screenshots/screenshot*.webp", {
  eager: true,
  import: "default",
});

export const screenshots = Object.entries(files)
  .map(([path, src]) => {
    const id = Number(path.match(/screenshot(\d+)/)[1]);
    return { id, src, game: gameNames[id] };
  })
  .sort((a, b) => a.id - b.id);
