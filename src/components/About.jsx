import works, { CHANNEL, SOUND } from "../data/works";

export default function About({ onNavigate }) {
  return (
    <main className="about">
      <p className="about__kicker">show notes</p>
      <div className="about__body">
        <p>This archive is kept, not curated. The looks arrive without dates, some without titles. What is shown here is what was found.</p>
        <p><strong>216</strong> is not a count. It has no explanation attached, and none is owed to a visitor.</p>
        <p>The show runs once, from the first look to the last. Sit in the dark, or walk the archive in any order you like.</p>
      </div>
      <dl className="about__credits">
        <div><dt>works</dt><dd><a href={CHANNEL}>psychosisclub</a></dd></div>
        <div><dt>sound</dt><dd><a href={SOUND}>taiski.des</a></dd></div>
        <div><dt>looks</dt><dd>{works.length}</dd></div>
      </dl>
      <button className="home__go about__go" onClick={() => onNavigate("archive")}>
        go to archive <span aria-hidden="true">→</span>
      </button>
    </main>
  );
}
