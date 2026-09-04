import ArtworkCanvas from "./ArtworkCanvas";
import works from "../data/works";

export default function Archive({ onOpen }) {
  return (
    <div className="archive">
      <div className="archive__head">
        <span>archive</span>
        <span>{works.length} entries on record</span>
      </div>
      <div className="archive__grid">
        {works.map((w) => (
          <button key={w.id} className="archive__item" onClick={() => onOpen(w.id)}>
            {w.image ? (
              <img src={w.image} alt={w.title} loading="lazy" />
            ) : (
              <ArtworkCanvas seed={w.seed} figure={w.figure} />
            )}
            <span className="archive__label">{w.id} — {w.title}</span>
          </button>
        ))}
      </div>
    </div>
  );
}
