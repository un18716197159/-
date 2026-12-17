import { useCallback, useEffect, useRef, useState } from "react";
import works, { CHANNEL } from "../data/works";

// The runway. Each look appears far away in the dark, walks toward you under a single
// light, holds, and passes. Space pauses, arrows skip, Esc leaves.
export default function Show({ start, onExit, onNavigate }) {
  const first = Math.max(0, works.findIndex((w) => w.id === start));
  const [i, setI] = useState(first);
  const [playing, setPlaying] = useState(true);
  const [finale, setFinale] = useState(false);
  const still = useRef(matchMedia("(prefers-reduced-motion: reduce)").matches);

  const go = useCallback((d) => {
    setFinale(false);
    setI((n) => {
      const next = n + d;
      if (next >= works.length) { setFinale(true); return n; }
      return Math.max(0, next);
    });
  }, []);

  // reduced motion: no walking, just a calm slideshow
  useEffect(() => {
    if (!still.current || !playing || finale) return;
    const t = setTimeout(() => go(1), 5000);
    return () => clearTimeout(t);
  }, [i, playing, finale, go]);

  useEffect(() => {
    const key = (e) => {
      if (e.key === "Escape") onExit();
      else if (e.key === " ") { e.preventDefault(); setPlaying((p) => !p); }
      else if (e.key === "ArrowRight" || e.key === "ArrowDown") go(1);
      else if (e.key === "ArrowLeft" || e.key === "ArrowUp") go(-1);
    };
    window.addEventListener("keydown", key);
    return () => window.removeEventListener("keydown", key);
  }, [go, onExit]);

  useEffect(() => {
    [1, 2].forEach((d) => { const w = works[i + d]; if (w) new Image().src = w.image; });
    history.replaceState(null, "", `#/show/${works[i].id}`);
  }, [i]);

  const w = works[i];

  if (finale) {
    return (
      <main className="show show--finale">
        <button className="show__exit" onClick={onExit}>leave</button>
        <div className="finale__line" aria-hidden="true">
          <div className="finale__track">
            {[...works, ...works].map((x, k) => <img key={k} src={x.thumb} alt="" />)}
          </div>
        </div>
        <div className="finale__text">
          <p className="finale__kicker">finale</p>
          <h2>thank you for staying in the dark.</h2>
          <div className="finale__links">
            <button onClick={() => { setFinale(false); setI(0); setPlaying(true); }}>watch again</button>
            <button onClick={() => onNavigate("archive")}>archive</button>
            <a href={CHANNEL}>psychosisclub</a>
          </div>
        </div>
      </main>
    );
  }

  return (
    <main className={`show${playing ? "" : " show--paused"}`}>
      <div className="show__light" aria-hidden="true" />
      <div className="show__floor" aria-hidden="true" />

      <figure className="runway" key={w.id} onAnimationEnd={(e) => { if (e.animationName === "walk") go(1); }}>
        <img className="runway__look" src={w.image} alt={`${w.look}, ${w.title}`} />
        <img className="runway__mirror" src={w.image} alt="" aria-hidden="true" />
      </figure>

      <button className="show__exit" onClick={onExit}>leave</button>
      <p className="show__brand">TAISKI.DES <span>216</span></p>

      <div className="show__caption" key={`c${w.id}`}>
        <p className="show__look">{w.look}</p>
        <p className="show__title"><a href={`${CHANNEL}/${w.post}`}>{w.title}</a></p>
      </div>

      <div className="show__controls">
        <button onClick={() => go(-1)} aria-label="Previous look">prev</button>
        <button onClick={() => setPlaying((p) => !p)} aria-pressed={!playing}>{playing ? "pause" : "play"}</button>
        <button onClick={() => go(1)} aria-label="Next look">next</button>
        <span>{w.id} / {works.length}</span>
      </div>

      <ol className="show__ticks" aria-hidden="true">
        {works.map((x, k) => <li key={x.id} className={k < i ? "done" : k === i ? "now" : ""} />)}
      </ol>
    </main>
  );
}
