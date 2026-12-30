import { useEffect, useRef, useState } from "react";
import "./ProgressTimeline.css";

// One line, short names above and below it. Pointing at a moment (or tabbing
// or tapping to it) shows its story in space already kept free, so nothing
// moves. Narrow screens get a plain vertical list with every story open.
export default function ProgressTimeline({ milestones }) {
  const ref = useRef(null);
  const [seen, setSeen] = useState(false);

  useEffect(() => {
    const watcher = new IntersectionObserver(([entry]) => {
      if (entry.isIntersecting) { setSeen(true); watcher.disconnect(); }
    }, { threshold: 0.2 });
    watcher.observe(ref.current);
    return () => watcher.disconnect();
  }, []);

  return <ol ref={ref} className={`ab-path${seen ? " is-seen" : ""}`} style={{ "--count": milestones.length - 1 }}>
    {milestones.map((m, i) => <li key={m.title} style={{ "--i": i }}>
      <button type="button" aria-describedby={`ab-story-${i}`}>
        <span className="ab-path-title">{m.title}</span>
        <span className="ab-path-date">{m.date}</span>
      </button>
      <span className="ab-path-mark" aria-hidden="true" />
      <p className="ab-path-story" id={`ab-story-${i}`}>{m.text}</p>
    </li>)}
  </ol>;
}
