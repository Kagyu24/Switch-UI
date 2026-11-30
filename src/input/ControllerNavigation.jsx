import { useEffect } from "react";
import { useNavigate } from "react-router-dom";
import { play } from "../sound/sound";

// Lets the whole UI be driven like the console: no mouse needed.
//
// Keyboard                 Controller
//   Arrow keys    move       D-pad / left stick
//   Enter, Space  A (OK)     A
//   Escape, Backspace  B     B
//   L / R         L / R      L / R shoulder buttons
//   +             Options    +
//   H             HOME       HOME
//
// Arrow keys move the selection to the nearest item in that direction, so
// every screen works without any per-screen setup. Controller buttons are
// turned into the same key presses, so everything that listens for keys
// (the lock screen, the Game Library's L/R menus, Escape to go back) works
// with a controller too.

export const FOCUSABLE =
  'button:not([disabled]), a[href], input:not([type="hidden"]), textarea, [tabindex]:not([tabindex="-1"])';
const DIRECTIONS = { ArrowUp: "up", ArrowDown: "down", ArrowLeft: "left", ArrowRight: "right" };

const isTyping = (el) => el?.matches?.('input:not([type="range"]), textarea');

// The area arrow keys move within: the top-most open popup or menu, if any.
const currentScope = () => {
  const scopes = document.querySelectorAll('[role="dialog"], [data-nav-scope]');
  return scopes[scopes.length - 1] ?? document.body;
};

const isVisible = (el) => {
  const r = el.getBoundingClientRect();
  return r.width > 0 && r.height > 0 && !el.closest('[aria-hidden="true"]') && getComputedStyle(el).visibility !== "hidden";
};

const select = (el) => {
  el.focus({ focusVisible: true, preventScroll: true });
  el.scrollIntoView({ block: "nearest", inline: "nearest", behavior: "smooth" });
};

// How far `to` is from `from` in `dir`, or Infinity if it isn't that way.
// Items lined up with the current one win over ones that are off to the side.
const distance = (from, to, dir) => {
  const horizontal = dir === "left" || dir === "right";
  const sign = dir === "right" || dir === "down" ? 1 : -1;
  const main = horizontal
    ? sign * (to.left + to.width / 2 - (from.left + from.width / 2))
    : sign * (to.top + to.height / 2 - (from.top + from.height / 2));
  if (main <= 4) return Infinity;
  const overlap = horizontal
    ? Math.min(from.bottom, to.bottom) - Math.max(from.top, to.top)
    : Math.min(from.right, to.right) - Math.max(from.left, to.left);
  const side = overlap > 0
    ? 0
    : horizontal
      ? Math.abs(to.top + to.height / 2 - (from.top + from.height / 2))
      : Math.abs(to.left + to.width / 2 - (from.left + from.width / 2));
  return main + side * 3;
};

const move = (dir) => {
  const scope = currentScope();
  const items = [...scope.querySelectorAll(FOCUSABLE)].filter(isVisible);
  const current = scope.contains(document.activeElement) && items.includes(document.activeElement)
    ? document.activeElement
    : null;

  // Nothing selected yet: start on the screen's main item (e.g. the first game).
  if (!current) {
    const start = scope.querySelector("[data-nav-default]")?.querySelector(FOCUSABLE) ?? items[0];
    if (start) select(start);
    return;
  }

  const from = current.getBoundingClientRect();
  let best = null;
  let bestDistance = Infinity;
  for (const item of items) {
    if (item === current) continue;
    const d = distance(from, item.getBoundingClientRect(), dir);
    if (d < bestDistance) {
      best = item;
      bestDistance = d;
    }
  }

  if (best) return select(best);
  // Edge of the screen: a little bump, like the console.
  play("bump");
  current.animate(
    [{ translate: "0 0" }, { translate: dir === "left" ? "-6px 0" : dir === "right" ? "6px 0" : dir === "up" ? "0 -6px" : "0 6px" }, { translate: "0 0" }],
    { duration: 180, easing: "ease-out" }
  );
};

// The on-screen "A" hints: press whatever is selected, or bump if nothing is.
export const pressA = () => {
  const active = document.activeElement;
  if (active?.matches?.(FOCUSABLE) && currentScope().contains(active)) active.click();
  else play("bump");
};

// Sent to the selected element (like a real key press) so it travels through
// the page in the same order a real key would.
const pressKey = (key) =>
  (document.activeElement ?? document.body).dispatchEvent(
    new KeyboardEvent("keydown", { key, bubbles: true, cancelable: true })
  );

export const ControllerNavigation = () => {
  const navigate = useNavigate();

  // Keyboard
  useEffect(() => {
    const onKeyDown = (e) => {
      if (e.defaultPrevented || e.ctrlKey || e.metaKey || e.altKey) return;
      const active = document.activeElement;
      const typing = isTyping(active);

      const dir = DIRECTIONS[e.key];
      if (dir) {
        // Let text boxes and sliders keep their own left/right behavior.
        if ((typing || active?.type === "range") && (dir === "left" || dir === "right")) return;
        if (active?.tagName === "TEXTAREA") return;
        e.preventDefault();
        move(dir);
        return;
      }
      if (typing) return;

      if (e.key === "Backspace") {
        e.preventDefault();
        pressKey("Escape");
      }
      if (e.key.toLowerCase() === "h") navigate("/menu");
      // A controller's A button arrives as a pretend Enter key, which the
      // browser won't treat as a real press, so click the selection for it.
      if (e.key === "Enter" && !e.isTrusted && active?.matches?.(FOCUSABLE)) active.click();
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [navigate]);

  // Controller (Gamepad API). Polls while a controller is connected.
  useEffect(() => {
    let frame = null;
    const held = {};

    // Nintendo controllers have A on the right; most others have it on the bottom.
    const buttonMap = (pad) => {
      const nintendo = /nintendo|057e|pro controller|joy-con/i.test(pad.id);
      return {
        [nintendo ? 1 : 0]: "Enter",
        [nintendo ? 0 : 1]: "Escape",
        4: "l",
        5: "r",
        9: "+",
        16: "h",
        12: "ArrowUp",
        13: "ArrowDown",
        14: "ArrowLeft",
        15: "ArrowRight",
      };
    };

    // Fires a key on press, then repeats it while a direction is held.
    const handle = (id, pressed, key, now) => {
      if (!pressed) return delete held[id];
      const repeats = key.startsWith("Arrow");
      if (!held[id]) {
        held[id] = now + 400;
        pressKey(key);
      } else if (repeats && now >= held[id]) {
        held[id] = now + 120;
        pressKey(key);
      }
    };

    const poll = (now) => {
      for (const pad of navigator.getGamepads()) {
        if (!pad) continue;
        Object.entries(buttonMap(pad)).forEach(([index, key]) =>
          handle(`${pad.index}-b${index}`, pad.buttons[index]?.pressed, key, now)
        );
        const [x = 0, y = 0] = pad.axes;
        handle(`${pad.index}-x-`, x < -0.5, "ArrowLeft", now);
        handle(`${pad.index}-x+`, x > 0.5, "ArrowRight", now);
        handle(`${pad.index}-y-`, y < -0.5, "ArrowUp", now);
        handle(`${pad.index}-y+`, y > 0.5, "ArrowDown", now);
      }
      frame = requestAnimationFrame(poll);
    };

    const start = () => {
      if (frame === null) frame = requestAnimationFrame(poll);
    };
    const stop = () => {
      if (![...navigator.getGamepads()].some(Boolean)) {
        cancelAnimationFrame(frame);
        frame = null;
      }
    };

    window.addEventListener("gamepadconnected", start);
    window.addEventListener("gamepaddisconnected", stop);
    if ([...navigator.getGamepads()].some(Boolean)) start();
    return () => {
      window.removeEventListener("gamepadconnected", start);
      window.removeEventListener("gamepaddisconnected", stop);
      cancelAnimationFrame(frame);
    };
  }, []);

  return null;
};
