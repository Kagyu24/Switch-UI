# Switch UI

A fan-made recreation of the Nintendo Switch HOME Menu that runs in the browser — lock screen, HOME Menu, game library, settings, News, eShop and all — built with React.

**▶ Try it live: [kagyu-switch-ui.netlify.app](https://kagyu-switch-ui.netlify.app/)**

![The HOME Menu, with Kirby and the Forgotten Land selected](docs/screenshots/home-menu.webp)

<table>
  <tr>
    <td><img src="docs/screenshots/lock-screen.webp" alt="Lock screen with the clock and the unlock prompt" /></td>
    <td><img src="docs/screenshots/game-details.webp" alt="Game details popup for Kirby and the Forgotten Land" /></td>
  </tr>
  <tr>
    <td align="center">Lock screen</td>
    <td align="center">Game details</td>
  </tr>
  <tr>
    <td><img src="docs/screenshots/game-library.webp" alt="Game Library grid with Groups and Sort/Filter buttons" /></td>
    <td><img src="docs/screenshots/eshop.webp" alt="Nintendo eShop with a featured banner" /></td>
  </tr>
  <tr>
    <td align="center">Game Library</td>
    <td align="center">Nintendo eShop</td>
  </tr>
  <tr>
    <td colspan="2"><img src="docs/screenshots/system-settings.webp" alt="System Settings showing the Basic White and Basic Black themes" /></td>
  </tr>
  <tr>
    <td colspan="2" align="center">System Settings</td>
  </tr>
</table>

I started this in 2022 while learning front-end development and getting into UI design, and later came back to polish it into a finished piece: responsive layouts, keyboard and controller support, console-style sounds and animations, and a much leaner codebase.

## Features

- **Boot and lock screens** — the logo snaps together on start-up, then press A three times to unlock, just like the console.
- **HOME Menu** — featured games, the round shortcut bar, a live clock and battery/Wi-Fi status.
- **Game Library** — all 18 games, with **Groups** (L) and **Sort/Filter** (R) menus, search, and Favorites.
- **Game details** — screenshots, age rating, release date, players, file size, publisher and a description for every game.
- **System Settings** — eight sections. Settings actually do things: **Themes** switches the whole UI between Basic White and Basic Black, **Screen Lock** changes the lock screen, **Console Battery (%)** changes the status bar, and **Sound Effects** turns the UI sounds on or off.
- **Quick Settings** — brightness (it really dims the screen), Auto-Brightness, volume, Airplane Mode, and Sleep Mode.
- **News** and **Nintendo eShop** — browsable, searchable, and linked to each other and to the game details.
- **Album** — screenshot grid with a full-screen viewer.
- **Profile** — about me, play activity, links, and a working contact form.
- **Controllers** — a status screen with a "Find Controllers" rumble.
- **Feel** — bouncy select and press animations, zooming page transitions, and UI sounds synthesized live in the browser (no audio files).
- **Works everywhere** — phone to desktop, mouse, touch, keyboard, or a game controller. Respects your system's reduced-motion setting.
- **Error handling** — a console-style 404 screen and a crash screen instead of a blank page.

## Controls

| Action | Keyboard | Controller |
| --- | --- | --- |
| Move the selection | Arrow keys | D-pad or left stick |
| A (OK / select) | Enter or Space | A |
| B (back / close) | Escape or Backspace | B |
| Groups / Sort & Filter (Game Library) | L / R | L / R |
| Game options (HOME Menu) | + | + |
| Go to the HOME Menu | H | HOME |

Controllers work through the browser's Gamepad API: Nintendo controllers use Nintendo's button layout, and other controllers (like Xbox ones) use theirs. Press any button on the controller once so the browser notices it.

## Built with

- [React 18](https://react.dev/) and [React Router](https://reactrouter.com/)
- [Vite](https://vitejs.dev/) for development and builds
- [styled-components](https://styled-components.com/) for styling
- [Framer Motion](https://www.framer.com/motion/) for animation
- [Font Awesome](https://fontawesome.com/) icons
- [EmailJS](https://www.emailjs.com/) for the contact form
- The Web Audio API for sounds and the Gamepad API for controllers

## Run it locally

You'll need [Node.js](https://nodejs.org/) 18 or newer.

```bash
npm install
npm run dev
```

Then open http://localhost:3000.

| Command | What it does |
| --- | --- |
| `npm run dev` | Starts the development server with live reloading |
| `npm run build` | Builds the site for production into `dist/` |
| `npm run preview` | Serves the production build locally to check it |

## Project structure

```
src/
  main.jsx, App.jsx       App entry point and top-level layout
  styles.css              Global styles, theme colors, scrollbars
  Pages/                  One file per screen (lock screen, HOME Menu, News, eShop, errors…)
  components/             Pieces of those screens, grouped by screen
    ui/                   Shared building blocks (window frame, status bar, toggles, popups…)
  context/SystemContext   Console settings shared by the whole app (theme, brightness…)
  input/                  Keyboard and controller navigation
  sound/                  The synthesized UI sounds and when they play
  data/                   All the content: games, news, settings, profile, album
  img/                    Cover art and screenshots
```

## Changing the content

Everything you see comes from the files in `src/data/`, so content changes never need layout code:

- **Add a game:** add an entry to `src/data/games.js` with a cover image. Mark it `featured: true` to put it on the HOME Menu, and add its id to a group in `libraryGroups` to sort it.
- **News:** edit `src/data/news.js`.
- **Profile, links and play activity:** edit `src/data/profile.js`.
- **Album:** drop `screenshotN.webp` files in `src/img/Screenshots/` and name the game in `src/data/album.js`.
- **Settings screens:** edit `src/data/settings.js`.

## Deploying

The site deploys on [Netlify](https://www.netlify.com/). All the settings live in `netlify.toml` (build command, the `dist` publish folder, the Node version, and a rule that sends every address to the app so links like `/settings` work when opened directly), so the Netlify dashboard doesn't need any setup.

## Sources

Game details (release dates, player counts, file sizes, publishers and ESRB ratings) come from each game's [Nintendo eShop page](https://www.nintendo.com/us/store/), the [ESRB](https://www.esrb.org/) rating listings, and Wikipedia for titles no longer sold. Game descriptions are paraphrased from those pages.

## Disclaimer

This is an unofficial fan project made for learning and as a portfolio piece. It isn't affiliated with, endorsed by, or connected to Nintendo. Nintendo Switch, the Nintendo Switch logo, and all game names, cover art and screenshots are trademarks and property of their respective owners. The UI sounds are original and generated in code.

---

Made by Justin Lemos ([Kagyu24](https://github.com/Kagyu24)) · [justinlemos.com](https://www.justinlemos.com/)
