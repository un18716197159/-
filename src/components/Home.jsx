import works from "../data/works";

const WALK = 6.5; // seconds each look spends on the runway
const runtime = () => {
  const s = Math.round(works.length * WALK);
  return `${Math.floor(s / 60)}:${String(s % 60).padStart(2, "0")}`;
};

export default function Home({ onNavigate, ready }) {
  const base = import.meta.env.BASE_URL;
  return (
    <main className={`home${ready ? " home--in" : ""}`}>
      <div className="home__bg" aria-hidden="true">
        <video src={`${base}hero.mp4`} poster={`${base}hero.jpg`} autoPlay muted loop playsInline preload="auto" />
      </div>
      <p className="home__jp" aria-hidden="true">二百十六</p>

      <p className="home__season">collection 216</p>
      <h1 className="home__title">TAISKI<em>.</em>DES</h1>

      <div className="home__row">
        <p className="home__text">
          Thirty-five looks from the archive of psychosisclub, kept as they were found:
          untitled, out of sequence, in the dark.
        </p>
        <button className="home__go" onClick={() => onNavigate("archive")}>
          go to archive <span aria-hidden="true">→</span>
        </button>
      </div>

      <dl className="home__facts">
        <div><dt>looks</dt><dd>{works.length}</dd></div>
        <div><dt>runtime</dt><dd>{runtime()}</dd></div>
        <div><dt>seating</dt><dd>dark</dd></div>
      </dl>
    </main>
  );
}
