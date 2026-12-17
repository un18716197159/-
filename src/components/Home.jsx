export default function Home({ onNavigate, ready }) {
  const base = import.meta.env.BASE_URL;
  return (
    <main className={`home${ready ? " home--in" : ""}`}>
      <p className="home__jp" aria-hidden="true">二百十六</p>

      <div className="home__sigil" aria-hidden="true">
        <video src={`${base}ouroboros.mp4`} poster={`${base}ouroboros.jpg`} autoPlay muted loop playsInline preload="auto" />
      </div>

      <p className="home__season">collection 216</p>
      <h1 className="home__title">TAISKI<em>.</em>DES</h1>
      <p className="home__text">
        Thirty-five works from the archive of psychosisclub, kept as they were found:
        untitled, out of sequence, in the dark.
      </p>
      <button className="home__go" onClick={() => onNavigate("archive")}>
        go to archive <span aria-hidden="true">→</span>
      </button>
    </main>
  );
}
