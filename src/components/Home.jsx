import works from "../data/works";

const WALK = 6.5; // seconds each look spends on the runway
const runtime = () => {
  const s = Math.round(works.length * WALK);
  return `${Math.floor(s / 60)}:${String(s % 60).padStart(2, "0")}`;
};

export default function Home({ onNavigate, ready }) {
  const hero = works.find((w) => w.title === "216") || works[0];
  return (
    <main className={`home${ready ? " home--in" : ""}`}>
      <div className="home__bg" aria-hidden="true">
        <img src={hero.image} alt="" />
      </div>
      <div className="home__beam" aria-hidden="true" />
      <p className="home__jp" aria-hidden="true">二百十六</p>

      <p className="home__season">collection 216</p>
      <h1 className="home__title">TAISKI<em>.</em>DES</h1>

      <div className="home__row">
        <p className="home__text">
          Thirty-five looks from the archive of psychosisclub. They walk out one at a
          time, in the order they were made, and then they are gone.
        </p>
        <div className="home__cta">
          <button className="home__enter" onClick={() => onNavigate("show")}>enter the show</button>
          <button className="home__alt" onClick={() => onNavigate("archive")}>archive</button>
        </div>
      </div>

      <dl className="home__facts">
        <div><dt>looks</dt><dd>{works.length}</dd></div>
        <div><dt>runtime</dt><dd>{runtime()}</dd></div>
        <div><dt>seating</dt><dd>dark</dd></div>
      </dl>
    </main>
  );
}
