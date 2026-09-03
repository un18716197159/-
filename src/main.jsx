import React, { useEffect, useMemo, useRef, useState } from "react";
import { createRoot } from "react-dom/client";
import "./styles.css";

const FIGURE = "/figure-reference.png";

const works = Array.from({ length: 216 }, (_, i) => {
  const n = i + 1;
  const titles = ["UNTITLED", "STUDY IN ABSENCE", "FORM / MEMORY", "BLACK ROOM", "NO SUBJECT", "TRACE", "AFTER IMAGE", "OBJECT 216"];
  return {
    id: n,
    title: titles[(n * 7) % titles.length],
    year: n < 184 ? "2026" : "2027",
    figure: [67, 177].includes(n),
    seed: n * 991,
  };
});

function Noise() {
  return <div className="noise" aria-hidden="true" />;
}

function Figure({ className = "", opacity = 1 }) {
  return (
    <img
      className={`figure ${className}`}
      src={FIGURE}
      alt=""
      aria-hidden="true"
      style={{ opacity }}
      draggable="false"
    />
  );
}

function ProceduralArt({ work, large = false }) {
  const ref = useRef(null);
  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const canvas = el;
    const dpr = Math.min(window.devicePixelRatio || 1, 2);
    const draw = () => {
      const rect = canvas.getBoundingClientRect();
      const w = Math.max(1, rect.width);
      const h = Math.max(1, rect.height);
      canvas.width = w * dpr;
      canvas.height = h * dpr;
      const c = canvas.getContext("2d");
      c.scale(dpr, dpr);
      c.fillStyle = "#111110";
      c.fillRect(0, 0, w, h);

      const seed = work.seed;
      const rand = (k) => {
        const x = Math.sin(seed + k * 12.9898) * 43758.5453;
        return x - Math.floor(x);
      };

      // Editorial composition: fields, hairlines, voids and one "wrong" element.
      const bg = ["#10100f", "#151514", "#0d0d0c", "#191918"][work.id % 4];
      c.fillStyle = bg;
      c.fillRect(0, 0, w, h);

      const left = rand(1) * w * .65;
      const top = rand(2) * h * .55;
      const blockW = w * (.18 + rand(3) * .62);
      const blockH = h * (.16 + rand(4) * .65);

      c.save();
      c.globalAlpha = .96;
      c.fillStyle = work.id % 5 === 0 ? "#050505" : "#20201e";
      c.fillRect(left, top, blockW, blockH);
      c.restore();

      c.strokeStyle = "#3b3a36";
      c.lineWidth = Math.max(.55, w / 900);
      const lines = 6 + (work.id % 15);
      for (let j = 0; j < lines; j++) {
        c.beginPath();
        const y = (j / lines) * h + rand(j + 10) * 20;
        c.moveTo(-10, y);
        c.lineTo(w + 10, y + (rand(j + 20) - .5) * h * .4);
        c.stroke();
      }

      const rings = 2 + (work.id % 5);
      c.globalAlpha = .55;
      for (let r = 0; r < rings; r++) {
        c.beginPath();
        c.arc(w * (.15 + rand(r + 40) * .7), h * (.15 + rand(r + 60) * .7), Math.min(w,h) * (.06 + rand(r+80)*.22), 0, Math.PI*2);
        c.stroke();
      }
      c.globalAlpha = 1;

      if (work.id % 9 === 0) {
        c.fillStyle = "#4a151b";
        c.fillRect(w * .08, h * .72, w * .18, Math.max(2, h * .012));
      }
      if (work.id % 13 === 0) {
        c.fillStyle = "#111110";
        c.fillRect(w * .52, h * .08, w * .32, h * .32);
      }
    };
    draw();
    const ro = new ResizeObserver(draw);
    ro.observe(el);
    return () => ro.disconnect();
  }, [work]);
  return (
    <div className={`art-surface ${large ? "art-large" : ""}`}>
      <canvas ref={ref} />
      {work.figure && <Figure className="figure-art" opacity={work.id % 2 ? .48 : .78} />}
      <span className="art-grain" />
    </div>
  );
}

function Meta({ work, compact = false }) {
  return (
    <div className={`meta ${compact ? "meta-compact" : ""}`}>
      <span>{String(work.id).padStart(3, "0")} / 216</span>
      <span>{work.title}</span>
      <span>TAISKI.DES</span>
      <span>{work.year}</span>
    </div>
  );
}

function Cursor() {
  const [state, setState] = useState("NORMAL");
  const pos = useRef({ x: -100, y: -100 });
  const cursor = useRef(null);

  useEffect(() => {
    const move = e => {
      pos.current = { x: e.clientX, y: e.clientY };
      if (cursor.current) {
        cursor.current.style.transform = `translate3d(${e.clientX}px, ${e.clientY}px, 0)`;
      }
    };
    const onOver = e => {
      const t = e.target.closest("[data-cursor]");
      setState(t?.dataset.cursor || "NORMAL");
    };
    window.addEventListener("pointermove", move);
    window.addEventListener("pointerover", onOver);
    return () => {
      window.removeEventListener("pointermove", move);
      window.removeEventListener("pointerover", onOver);
    };
  }, []);

  return (
    <div ref={cursor} className={`cursor cursor-${state.toLowerCase()}`} aria-hidden="true">
      <span>{state === "NORMAL" ? "" : state}</span>
    </div>
  );
}

function Loading({ done }) {
  const [pct, setPct] = useState(0);
  useEffect(() => {
    let start = performance.now();
    let raf;
    const tick = now => {
      const p = Math.min(100, (now - start) / 850 * 100);
      setPct(p);
      if (p < 100) raf = requestAnimationFrame(tick);
      else setTimeout(done, 220);
    };
    raf = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(raf);
  }, [done]);
  return (
    <div className="loader">
      <div className="loader-top"><span>TAISKI.DES</span><span>ARCHIVE / 216</span></div>
      <div className="loader-center">
        <div className="loader-number">216</div>
        <div className="loader-line"><i style={{ width: `${pct}%` }} /></div>
        <div className="loader-small">ARCHIVE INITIALIZATION — {String(Math.round(pct)).padStart(3, "0")}</div>
      </div>
      <div className="loader-bottom"><span>EST. 2026</span><span>NO INDEX / NO EXPLANATION</span></div>
    </div>
  );
}

function Nav({ page, setPage }) {
  return (
    <header className="nav">
      <button className="wordmark" onClick={() => setPage("home")} data-cursor="OPEN">
        <span className="nav-index">216</span>
        <span>TAISKI.DES</span>
      </button>
      <nav>
        {["archive", "index", "about"].map(item => (
          <button key={item} className={page === item ? "active" : ""} onClick={() => setPage(item)} data-cursor="OPEN">
            {item.toUpperCase()}
          </button>
        ))}
      </nav>
      <div className="nav-status"><span className="dot" /> DIGITAL EXHIBITION</div>
    </header>
  );
}

function Reveal({ children, className = "" }) {
  const ref = useRef(null);
  useEffect(() => {
    const node = ref.current;
    if (!node) return;
    const obs = new IntersectionObserver(([entry]) => {
      if (entry.isIntersecting) {
        node.classList.add("is-visible");
        obs.disconnect();
      }
    }, { threshold: .08 });
    obs.observe(node);
    return () => obs.disconnect();
  }, []);
  return <div ref={ref} className={`reveal ${className}`}>{children}</div>;
}

function Home({ setPage, openWork }) {
  const heroRef = useRef(null);
  useEffect(() => {
    const onScroll = () => {
      if (!heroRef.current) return;
      const y = window.scrollY;
      heroRef.current.style.setProperty("--parallax", `${Math.min(y * .16, 90)}px`);
    };
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <main>
      <section className="hero" ref={heroRef}>
        <div className="hero-grid">
          <div className="hero-kicker">DIGITAL ARCHIVE / 2026<br />PRIVATE CATALOGUE / EST. 2026</div>
          <div className="hero-title">
            <span className="serif">216</span>
            <span className="hero-name">TAISKI.DES</span>
          </div>
          <div className="hero-side">A COLLECTION WITHOUT A KEY<br />VIEWER / ARCHIVE / INDEX</div>
          <Figure className="hero-figure" opacity={.42} />
          <div className="hero-rule" />
          <div className="hero-bottom">
            <span>216 WORKS</span>
            <button onClick={() => setPage("archive")} data-cursor="OPEN">ENTER ARCHIVE ↓</button>
            <span>EST. 2026</span>
          </div>
        </div>
      </section>

      <section className="statement">
        <Reveal className="statement-inner">
          <div className="tiny">01 — PRESENCE</div>
          <p className="statement-text">An archive of forms, absences, repetitions and things that remain after the image is gone.</p>
          <div className="statement-aside">TAISKI.DES / 216</div>
        </Reveal>
      </section>

      <section className="feature-grid">
        <Reveal className="feature feature-a">
          <button className="art-button" data-cursor="VIEW" onClick={() => openWork(11)}>
            <ProceduralArt work={works[10]} />
            <Meta work={works[10]} />
          </button>
        </Reveal>
        <Reveal className="feature feature-b">
          <button className="art-button" data-cursor="VIEW" onClick={() => openWork(19)}>
            <ProceduralArt work={works[18]} />
            <Meta work={works[18]} />
          </button>
        </Reveal>
        <Reveal className="feature-note">
          <span>IMAGE 019</span>
          <span>THE FIGURE DOES NOT REPEAT ITSELF.</span>
        </Reveal>
      </section>

      <section className="manifest">
        <div className="manifest-number">II / VI</div>
        <div className="manifest-copy">
          <div className="tiny">02 — CATALOGUE</div>
          <p>Fragments.<br />Entries.<br />Only the works.</p>
          <button onClick={() => setPage("index")} data-cursor="OPEN">OPEN INDEX ↗</button>
        </div>
        <Figure className="manifest-figure" opacity={.22} />
      </section>

      <section className="footer-plate">
        <span>TAISKI.DES</span>
        <span>216 / 216</span>
        <span>ARCHIVE CLOSED</span>
      </section>
    </main>
  );
}

function Archive({ openWork }) {
  const featured = useMemo(() => {
    const order = [];
    const positions = [
      [0, "wide"], [3, "tall"], [7, "small"], [12, "mid"], [18, "hero"],
      [24, "small"], [31, "wide"], [42, "tall"], [53, "mid"], [67, "hero"],
      [81, "small"], [91, "wide"], [108, "tall"], [131, "hero"], [156, "mid"],
      [177, "small"], [203, "wide"], [215, "hero"]
    ];
    positions.forEach(([i, cls]) => order.push({ work: works[i], cls }));
    return order;
  }, []);

  return (
    <main className="archive-page">
      <section className="archive-head">
        <div>
          <div className="tiny">DIGITAL EXHIBITION</div>
          <h1>ARCHIVE</h1>
        </div>
        <div className="archive-count">001—216<br /><span>DIGITAL INDEX</span></div>
      </section>

      <div className="gallery">
        {featured.map(({ work, cls }, i) => (
          <Reveal key={work.id} className={`gallery-item ${cls} item-${i}`}>
            <button className="art-button" data-cursor="VIEW" onClick={() => openWork(work.id)}>
              <ProceduralArt work={work} large={cls === "hero"} />
              <Meta work={work} compact />
            </button>
          </Reveal>
        ))}
      </div>
    </main>
  );
}

function IndexPage({ openWork }) {
  const [hover, setHover] = useState(null);
  return (
    <main className="index-page">
      <section className="index-head">
        <div className="tiny">ARCHIVE / INDEX</div>
        <h1>001—216</h1>
        <p>Sequence without chronology.<br />Entries without commentary.</p>
      </section>
      <div className="index-list">
        {works.map(work => (
          <button
            key={work.id}
            className={`index-row ${hover === work.id ? "hovered" : ""}`}
            onMouseEnter={() => setHover(work.id)}
            onMouseLeave={() => setHover(null)}
            onFocus={() => setHover(work.id)}
            onBlur={() => setHover(null)}
            onClick={() => openWork(work.id)}
            data-cursor="VIEW"
          >
            <span>{String(work.id).padStart(3, "0")}</span>
            <span>{work.title}</span>
            <span>{work.year}</span>
            <span>TAISKI.DES</span>
            {hover === work.id && <div className="index-thumb"><ProceduralArt work={work} /></div>}
          </button>
        ))}
      </div>
    </main>
  );
}

function About() {
  return (
    <main className="about-page">
      <section className="about-intro">
        <div className="tiny">TAISKI.DES / 216</div>
        <h1><span className="serif">A</span>n archive<br />without a key.</h1>
        <Figure className="about-figure" opacity={.32} />
      </section>
      <section className="about-columns">
        <div className="tiny">03 — NOTES</div>
        <div className="about-copy">
          <p>TAISKI.DES / DIGITAL ARCHIVE</p>
          <p>Images, studies, fragments.<br />A sequence assembled without a public key.</p>
          <p>2026 — ongoing.</p>
          <div className="about-rule" />
          <p className="muted">EST. 2026<br />DIGITAL / INDEPENDENT<br />ALL WORKS / 001—216</p>
        </div>
      </section>
      <section className="about-last">
        <div className="giant-word">TAISKI</div>
        <div className="tiny">END OF STATEMENT / 216</div>
      </section>
    </main>
  );
}

function Viewer({ workId, close, openWork }) {
  const work = works[workId - 1];
  useEffect(() => {
    const key = e => {
      if (e.key === "Escape") close();
      if (e.key === "ArrowRight") openWork(work.id === 216 ? 1 : work.id + 1);
      if (e.key === "ArrowLeft") openWork(work.id === 1 ? 216 : work.id - 1);
    };
    document.body.classList.add("viewer-open");
    window.addEventListener("keydown", key);
    return () => {
      document.body.classList.remove("viewer-open");
      window.removeEventListener("keydown", key);
    };
  }, [work, close, openWork]);

  return (
    <div className="viewer" role="dialog" aria-modal="true">
      <div className="viewer-top"><span>TAISKI.DES</span><span>IMAGE {String(work.id).padStart(3, "0")} / 216</span><button onClick={close} data-cursor="OPEN">ESC / CLOSE ×</button></div>
      <div className="viewer-art"><ProceduralArt work={work} large /></div>
      <div className="viewer-bottom">
        <Meta work={work} />
        <div className="viewer-nav">
          <button onClick={() => openWork(work.id === 1 ? 216 : work.id - 1)} data-cursor="OPEN">← PREVIOUS</button>
          <button onClick={() => openWork(work.id === 216 ? 1 : work.id + 1)} data-cursor="OPEN">NEXT →</button>
        </div>
      </div>
    </div>
  );
}

function App() {
  const [loading, setLoading] = useState(true);
  const [page, setPage] = useState("home");
  const [viewer, setViewer] = useState(null);

  useEffect(() => {
    document.documentElement.classList.toggle("loaded", !loading);
  }, [loading]);

  useEffect(() => {
    window.scrollTo({ top: 0, behavior: "instant" });
  }, [page]);

  const openWork = id => setViewer(id);

  return (
    <>
      {loading && <Loading done={() => setLoading(false)} />}
      <div className={`site ${loading ? "site-hidden" : ""}`}>
        <Noise />
        <Cursor />
        <Nav page={page} setPage={setPage} />
        {page === "home" && <Home setPage={setPage} openWork={openWork} />}
        {page === "archive" && <Archive openWork={openWork} />}
        {page === "index" && <IndexPage openWork={openWork} />}
        {page === "about" && <About />}
        <footer className="site-footer"><span>© 2026 TAISKI.DES</span><span>216</span><span>ALL WORKS RESERVED</span></footer>
      </div>
      {viewer && <Viewer workId={viewer} close={() => setViewer(null)} openWork={openWork} />}
    </>
  );
}

createRoot(document.getElementById("root")).render(<App />);
