const LINKS = [
  { id: "home", label: "home" },
  { id: "archive", label: "archive" },
  { id: "index", label: "index" },
  { id: "about", label: "about" },
];

export default function Nav({ view, onNavigate }) {
  return (
    <nav className="nav">
      <button className="nav__mark" onClick={() => onNavigate("home")}>
        TAISKI.DES
      </button>
      <div className="nav__links">
        {LINKS.map((l) => (
          <button
            key={l.id}
            className={view === l.id ? "active" : ""}
            onClick={() => onNavigate(l.id)}
          >
            {l.label}
          </button>
        ))}
      </div>
    </nav>
  );
}
