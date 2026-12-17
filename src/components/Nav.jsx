const LINKS = [
  { id: "show", label: "show" },
  { id: "archive", label: "archive" },
  { id: "index", label: "index" },
  { id: "about", label: "about" },
];

export default function Nav({ view, onNavigate }) {
  return (
    <nav className="nav" aria-label="Main">
      <button className="nav__mark" onClick={() => onNavigate("home")}>TAISKI.DES</button>
      <div className="nav__links">
        {LINKS.map((l) => (
          <button key={l.id} className={view === l.id ? "active" : ""} aria-current={view === l.id ? "page" : undefined} onClick={() => onNavigate(l.id)}>
            {l.label}
          </button>
        ))}
      </div>
    </nav>
  );
}
