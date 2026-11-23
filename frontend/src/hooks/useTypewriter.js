import { useEffect, useState } from "react";

export function useTypewriter(words) {
  const [text, setText] = useState(words[0]);

  useEffect(() => {
    let word = 0;
    let letters = 0;
    let deleting = false;
    let timer;

    const tick = () => {
      const current = words[word];
      letters += deleting ? -1 : 1;
      setText(current.slice(0, letters));
      let delay = deleting ? 40 : 85;
      if (!deleting && letters === current.length) {
        deleting = true;
        delay = 1400;
      } else if (deleting && letters === 0) {
        deleting = false;
        word = (word + 1) % words.length;
        delay = 300;
      }
      timer = setTimeout(tick, delay);
    };

    timer = setTimeout(tick, 1200);
    return () => clearTimeout(timer);
  }, [words]);

  return text;
}
