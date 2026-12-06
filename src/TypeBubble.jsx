import { useState, useEffect } from 'react';

// Types text out letter by letter. The invisible copy keeps the bubble's size fixed.
export default function TypeBubble({ text, delay = 0, className = '' }) {
  const [shown, setShown] = useState(0);

  useEffect(() => {
    const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (reduce) { setShown(text.length); return; }
    let timer;
    const start = setTimeout(() => {
      timer = setInterval(() => {
        setShown((n) => {
          if (n >= text.length) { clearInterval(timer); return n; }
          return n + 1;
        });
      }, 35);
    }, delay);
    return () => { clearTimeout(start); clearInterval(timer); };
  }, [text, delay]);

  return (
    <div className={`bubble ${className}`} aria-label={text}>
      <span className="ghost" aria-hidden="true">{text}</span>
      <span className="typed" aria-hidden="true">
        {text.slice(0, shown)}{shown < text.length && <b className="caret">▌</b>}
      </span>
    </div>
  );
}