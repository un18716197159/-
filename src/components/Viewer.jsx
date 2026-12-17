import { useCallback, useEffect } from "react";
import works, { CHANNEL } from "../data/works";

export default function Viewer({ id, onClose, onChange }) {
  const index = works.findIndex((w) => w.id === id);
  const work = works[index];

  const go = useCallback((dir) => {
    onChange(works[(index + dir + works.length) % works.length].id);
  }, [index, onChange]);

  useEffect(() => {
    const handler = (e) => {
      if (e.key === "Escape") onClose();
      if (e.key === "ArrowRight") go(1);
      if (e.key === "ArrowLeft") go(-1);
    };
    window.addEventListener("keydown", handler);
    return () => window.removeEventListener("keydown", handler);
  }, [go, onClose]);

  if (!work) return null;

  return (
    <main className="viewer">
      <button className="viewer__close" onClick={onClose}>close</button>
      <button className="viewer__nav viewer__nav--prev" onClick={() => go(-1)} aria-label="Previous look">prev</button>
      <button className="viewer__nav viewer__nav--next" onClick={() => go(1)} aria-label="Next look">next</button>
      <div className="viewer__stage" key={work.id}>
        <img src={work.image} alt={work.title} />
      </div>
      <div className="viewer__meta">
        <span>{work.look}</span>
        <span className="viewer__title">{work.title}</span>
        <a href={`${CHANNEL}/${work.post}`}>№{work.post}</a>
      </div>
    </main>
  );
}
