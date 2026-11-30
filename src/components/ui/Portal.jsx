import { useEffect, useRef } from "react";
import { createPortal } from "react-dom";
import { play } from "../../sound/sound";
import { FOCUSABLE } from "../../input/ControllerNavigation";

// Every popup renders through here, at the end of <body>, so it always sits
// above the rest of the page. It also:
//   - plays the open/close sounds
//   - moves the selection into the popup when it opens, and back to whatever
//     opened it when it closes (so the cursor doesn't get lost)
export const Portal = ({ children }) => {
  const ref = useRef(null);

  useEffect(() => {
    const opener = document.activeElement;
    play("open");
    ref.current?.querySelector(FOCUSABLE)?.focus({ preventScroll: true });
    return () => {
      play("close");
      if (opener?.isConnected) opener.focus({ preventScroll: true });
    };
  }, []);

  return createPortal(<div ref={ref}>{children}</div>, document.body);
};
