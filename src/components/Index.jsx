import { useState } from "react";
import works from "../data/works";

export default function Index({ onOpen }) {
  const [hover, setHover] = useState(null);
  const [pos, setPos] = useState({ x: 0, y: 0 });
  const active = works.find((w) => w.id === hover);

  return (
    <main className="index-page" onMouseMove={(e) => setPos({ x: e.clientX + 28, y: e.clientY - 150 })}>
      <h1 className="index-page__title">index</h1>
      <ol className="index-page__list">
        {works.map((w) => (
          <li key={w.id}>
            <button className="index-row" onMouseEnter={() => setHover(w.id)} onMouseLeave={() => setHover(null)} onFocus={() => setHover(w.id)} onBlur={() => setHover(null)} onClick={() => onOpen(w.id)}>
              <span className="index-row__id">{w.look}</span>
              <span className="index-row__title">{w.title}</span>
              <span className="index-row__post">№{w.post}</span>
            </button>
          </li>
        ))}
      </ol>
      <div className={`index-preview${active ? " visible" : ""}`} style={{ left: pos.x, top: pos.y }} aria-hidden="true">
        {active && <img src={active.image} alt="" />}
      </div>
    </main>
  );
}
