import { useEffect } from "react";
import { play } from "./sound";

// Gives every button and link in the app console-style feedback, without
// each component having to ask for it:
//   - a soft "select" tick when the cursor or keyboard focus lands on it
//   - a "press" click plus a little squish-and-bounce when it's pressed
//   - toggle / back / slider sounds where they fit
//
// A component can pick a specific sound with data-sound="back" (or "none" to
// stay silent); the rest is worked out automatically.

const INTERACTIVE = 'button, a[href], [role="button"], summary';
const reducedMotion = () => window.matchMedia("(prefers-reduced-motion: reduce)").matches;

// Which sound a click on `el` should make.
const soundFor = (el) => {
  if (el.dataset.sound) return el.dataset.sound;
  const toggle = el.querySelector("[data-toggle]");
  if (toggle) return toggle.dataset.toggle === "on" ? "toggleOff" : "toggleOn";
  if (/^(close|back)\b/i.test(el.getAttribute("aria-label") || "")) return "back";
  return "press";
};

// --- the squish-and-bounce -------------------------------------------------
// Uses the CSS `scale` property so it combines with anything else that's
// already moving the element.

const pressed = new WeakMap();

const currentScale = (el) => {
  const value = getComputedStyle(el).scale;
  return value && value !== "none" ? parseFloat(value) : 1;
};

const squish = (el) => {
  if (reducedMotion()) return;
  const base = currentScale(el);
  const depth = el.offsetWidth > 360 ? 0.985 : 0.93; // big rows squish less
  const anim = el.animate([{ scale: `${base}` }, { scale: `${base * depth}` }], {
    duration: 90,
    easing: "ease-out",
    fill: "forwards",
  });
  pressed.set(el, { anim, base, depth });
};

const release = (el) => {
  const state = pressed.get(el);
  if (!state) return;
  pressed.delete(el);
  const { anim, base, depth } = state;
  const bounce = el.animate(
    [
      { scale: `${base * depth}` },
      { scale: `${base * (2 - depth) ** 0.5}`, offset: 0.45 },
      { scale: `${base}` },
    ],
    { duration: 260, easing: "ease-out" }
  );
  anim.cancel();
  bounce.onfinish = () => bounce.cancel();
};

const bounceOnce = (el) => {
  squish(el);
  setTimeout(() => release(el), 90);
};

export const InteractionFeedback = () => {
  useEffect(() => {
    let lastHovered = null;
    let lastSelectAt = 0;
    let hoverTimer = null;
    let usingKeyboard = false;
    let lastSliderValue = null;

    const select = () => {
      const now = performance.now();
      if (now - lastSelectAt < 140) return; // never more than ~7 ticks a second
      lastSelectAt = now;
      play("select");
    };

    const onPointerOver = (e) => {
      if (e.pointerType === "touch") return;
      const el = e.target.closest(INTERACTIVE);
      if (el === lastHovered) return;
      lastHovered = el;
      // Only tick once the cursor actually rests on something, so sweeping
      // the mouse across a row of items doesn't play a sound for each one.
      clearTimeout(hoverTimer);
      if (el && !el.disabled) {
        hoverTimer = setTimeout(() => lastHovered === el && select(), 90);
      }
    };

    const onFocusIn = (e) => {
      if (usingKeyboard && e.target.matches(`${INTERACTIVE}, input`)) select();
    };

    const onPointerDown = (e) => {
      usingKeyboard = false;
      const el = e.target.closest(INTERACTIVE);
      if (!el) return;
      if (el.disabled || el.getAttribute("aria-disabled") === "true") return play("bump");
      squish(el);
      const up = () => {
        release(el);
        window.removeEventListener("pointerup", up);
        window.removeEventListener("pointercancel", up);
      };
      window.addEventListener("pointerup", up);
      window.addEventListener("pointercancel", up);
    };

    // Capture phase: runs before the click handler changes anything (so a
    // toggle still reports its old state) and even if a handler stops the event.
    const onClick = (e) => {
      const el = e.target.closest(INTERACTIVE);
      if (!el) return;
      const sound = soundFor(el);
      if (sound !== "none") play(sound);
    };

    const onKeyDown = (e) => {
      usingKeyboard = true;
      const el = document.activeElement;
      if ((e.key === "Enter" || e.key === " ") && el?.matches?.(INTERACTIVE) && !e.repeat) {
        bounceOnce(el);
      }
      if (e.key === "Escape") {
        const somethingToClose =
          document.querySelector('[role="dialog"], [aria-expanded="true"]') ||
          !["/", "/menu"].includes(window.location.pathname);
        if (somethingToClose) play("back");
      }
    };

    // Sliders tick as they move, higher pitch for higher values.
    const onInput = (e) => {
      if (e.target.type !== "range") return;
      const { min, max, value } = e.target;
      const amount = (value - min) / (max - min);
      if (lastSliderValue === null || Math.abs(amount - lastSliderValue) >= 0.05) {
        play("tick", amount);
        lastSliderValue = amount;
      }
    };

    window.addEventListener("pointerover", onPointerOver);
    window.addEventListener("focusin", onFocusIn);
    window.addEventListener("pointerdown", onPointerDown, true);
    window.addEventListener("click", onClick, true);
    window.addEventListener("keydown", onKeyDown, true);
    window.addEventListener("input", onInput, true);
    return () => {
      window.removeEventListener("pointerover", onPointerOver);
      window.removeEventListener("focusin", onFocusIn);
      window.removeEventListener("pointerdown", onPointerDown, true);
      window.removeEventListener("click", onClick, true);
      window.removeEventListener("keydown", onKeyDown, true);
      window.removeEventListener("input", onInput, true);
      clearTimeout(hoverTimer);
    };
  }, []);

  return null;
};
