import works from "../data/works";

// An irregular wall of every look; sizes repeat in a loose rhythm so the grid never feels like a catalogue
const SIZES = ["l", "s", "m", "s", "m", "s", "s", "l", "s", "m"];

export default function Archive({ onOpen }) {
  return (
    <main className="archive">
      <div className="archive__head">
        <h1>archive</h1>
        <span>{works.length} looks on record</span>
      </div>
      <div className="archive__grid">
        {works.map((w, i) => (
          <button key={w.id} className={`archive__item archive__item--${SIZES[i % SIZES.length]}`} onClick={() => onOpen(w.id)}>
            <img src={w.thumb} srcSet={`${w.thumb} 360w, ${w.image} 800w`} sizes="(max-width: 700px) 50vw, 30vw" alt={w.title} loading="lazy" />
            <span className="archive__label"><b>{w.look}</b>{w.title}</span>
          </button>
        ))}
      </div>
    </main>
  );
}
