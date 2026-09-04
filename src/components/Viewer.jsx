import { useEffect, useCallback } from "react";
import ArtworkCanvas from "./ArtworkCanvas";
import works from "../data/works";

export default function Viewer({ id, onClose, onChange }) {
  const index = works.findIndex((w) => w.id === id);
  const work = works[index];

  const go = useCallback(
    (dir) => {
      const next = (index + dir + works.length) % works.length;
      onChange(works[next].id);
    },
    [index, onChange]
  );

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
    <div className="viewer">
      <button className="viewer__close" onClick={onClose}>
        close
      </button>
      <button className="viewer__nav viewer__nav--prev" onClick={() => go(-1)} aria-label="previous">
        ←
      </button>
      <button className="viewer__nav viewer__nav--next" onClick={() => go(1)} aria-label="next">
        →
      </button>
      <div className="viewer__stage">
        {work.image ? (
          <img src={work.image} alt={work.title} />
        ) : (
          <ArtworkCanvas seed={work.seed} figure={work.figure} />
        )}
      </div>
      <div className="viewer__meta">
        {work.id} — {work.title}
      </div>
    </div>
  );
}
