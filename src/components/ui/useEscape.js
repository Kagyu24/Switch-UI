import { useEffect } from "react";

// Calls `onEscape` when Escape (the B button) is pressed. It listens in the
// capture phase and marks the key as handled, so an open popup closes first
// and the page underneath doesn't also treat it as "go back".
export const useEscape = (onEscape) => {
  useEffect(() => {
    const onKey = (e) => {
      if (e.key !== "Escape" || e.defaultPrevented) return;
      e.preventDefault();
      onEscape();
    };
    window.addEventListener("keydown", onKey, true);
    return () => window.removeEventListener("keydown", onKey, true);
  }, [onEscape]);
};
