import Ouroboros from "./Ouroboros";

export default function Home({ onNavigate, ready }) {
  return (
    <main className={`home${ready ? " home--in" : ""}`}>
      <div className="home__bg">
        <Ouroboros />
      </div>
      <p className="home__jp" aria-hidden="true">二百十六</p>

      <p className="home__season">collection 216</p>
      <h1 className="home__title">TAISKI<em>.</em>DES</h1>

      <div className="home__row">
        <p className="home__text">
          Thirty-five works from the archive of psychosisclub, kept as they were found:
          untitled, out of sequence, in the dark.
        </p>
        <button className="home__go" onClick={() => onNavigate("archive")}>
          go to archive <span aria-hidden="true">→</span>
        </button>
      </div>
    </main>
  );
}
