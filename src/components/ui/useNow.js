import { useEffect, useState } from "react";

// The current time, refreshed at the start of every minute so clocks change
// exactly when the minute does.
export const useNow = () => {
  const [now, setNow] = useState(() => new Date());

  useEffect(() => {
    let id;
    const tick = () => {
      const date = new Date();
      setNow(date);
      id = setTimeout(tick, 60000 - date.getSeconds() * 1000 - date.getMilliseconds());
    };
    id = setTimeout(tick, 60000 - now.getSeconds() * 1000 - now.getMilliseconds());
    return () => clearTimeout(id);
  }, []);

  return now;
};

export const formatTime = (date) =>
  date.toLocaleTimeString("en-US", { hour: "numeric", minute: "2-digit" });
