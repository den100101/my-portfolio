import { useEffect, useState } from "react";

export function useSlideshow(count, interval = 500, offset = 0) {
  const [index, setIndex] = useState(0);
  const [paused, setPaused] = useState(false);

  useEffect(() => {
    if (count < 2 || paused) return undefined;
    let timer;
    const starter = setTimeout(() => {
      timer = setInterval(() => setIndex((n) => (n + 1) % count), interval);
    }, offset);
    return () => {
      clearTimeout(starter);
      clearInterval(timer);
    };
  }, [count, interval, offset, paused]);

  return { index, pause: () => setPaused(true), resume: () => setPaused(false) };
}
