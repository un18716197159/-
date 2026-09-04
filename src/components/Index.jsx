import { useState } from "react";
import ArtworkCanvas from "./ArtworkCanvas";
import works from "../data/works";

export default function Index({ onOpen }) {
  const [hover, setHover] = useState(null);
  const [pos, setPos] = useState({ x: 0, y: 0 });

  const handleMove = (e) => {
    setPos({ x: e.clientX + 24, y: e.clientY - 140 });
  };

  const active = works.find((w) => w.id === hover);

  return (
    <div className="index-page" onMouseMove={handleMove}>
      <h2 className="index-page__title">Index</h2>
      <div className="index-page__list">
        {works.map((w) => (
          <div
            key={w.id}
            className="index-row"
            onMouseEnter={() => setHover(w.id)}
            onMouseLeave={() => setHover(null)}
            onClick={() => onOpen(w.id)}
          >
            <span className="index-row__id">{w.id}</span>
            <span className="index-row__title">{w.title}</span>
            <span className="index-row__view">view →</span>
          </div>
        ))}
      </div>

      <div
        className={`index-preview${active ? " visible" : ""}`}
        style={{ left: pos.x, top: pos.y }}
      >
        {active &&
          (active.image ? (
            <img src={active.image} alt={active.title} />
          ) : (
            <ArtworkCanvas seed={active.seed} figure={active.figure} />
          ))}
      </div>
    </div>
  );
}
