import { useEffect, useState } from "react";
import works from "../data/works";

// Counts the first looks as they really load, then lifts like house lights going down
export default function Loader({ onDone }) {
  const [done, setDone] = useState(0);
  const [hidden, setHidden] = useState(false);
  const first = works.slice(0, 6);
  const pct = Math.round((done / first.length) * 100);

  useEffect(() => {
    first.forEach((w) => {
      const img = new Image();
      img.onload = img.onerror = () => setDone((n) => n + 1);
      img.src = w.image;
    });
    // never hold the room longer than a few seconds on a slow line
    const t = setTimeout(() => setDone(first.length), 6000);
    return () => clearTimeout(t);
  }, []);

  useEffect(() => {
    if (pct < 100) return;
    const t1 = setTimeout(() => setHidden(true), 700);
    const t2 = setTimeout(() => onDone?.(), 1700);
    return () => { clearTimeout(t1); clearTimeout(t2); };
  }, [pct, onDone]);

  return (
    <div className={`loader${hidden ? " hidden" : ""}`} aria-live="polite">
      <p className="loader__name">TAISKI.DES</p>
      <p className="loader__sub">collection 216 · the show will begin</p>
      <div className="loader__bar"><span style={{ transform: `scaleX(${pct / 100})` }} /></div>
      <p className="loader__pct">{String(pct).padStart(3, "0")}</p>
    </div>
  );
}
