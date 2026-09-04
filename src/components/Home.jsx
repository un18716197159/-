import ArtworkCanvas from "./ArtworkCanvas";

export default function Home({ onNavigate }) {
  return (
    <div className="home">
      <div className="home__field">
        <ArtworkCanvas
          seed={216}
          figure
          className="home__bg"
          style={{ position: "absolute", inset: 0, width: "100%", height: "100%", opacity: 0.35 }}
        />
      </div>
      <h1 className="home__title">
        TAISKI<em>.</em>DES
      </h1>
      <div className="home__row">
        <p className="home__text">
          An internal archive. Entries are kept as they were found — untitled,
          out of sequence, some without record of who made them.
        </p>
        <button className="home__enter" onClick={() => onNavigate("archive")}>
          enter archive
        </button>
      </div>
    </div>
  );
}
