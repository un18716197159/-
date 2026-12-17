import { useEffect, useState } from "react";
import Loader from "./components/Loader";
import Grain from "./components/Grain";
import Cursor from "./components/Cursor";
import Nav from "./components/Nav";
import Home from "./components/Home";
import Show from "./components/Show";
import Archive from "./components/Archive";
import Index from "./components/Index";
import About from "./components/About";
import Viewer from "./components/Viewer";

// Routes live in the hash (#/archive, #/view/07), so links can be shared and back works
function parseHash() {
  const hash = window.location.hash.replace("#/", "");
  const [view, id] = hash.split("/");
  return { view: view || "home", id: id || null };
}

export default function App() {
  const [loaded, setLoaded] = useState(false);
  const [{ view, id }, setRoute] = useState(parseHash);

  useEffect(() => {
    const onHash = () => setRoute(parseHash());
    window.addEventListener("hashchange", onHash);
    return () => window.removeEventListener("hashchange", onHash);
  }, []);

  useEffect(() => { window.scrollTo(0, 0); }, [view]);

  const go = (v) => { window.location.hash = `/${v}`; };
  const open = (workId) => { window.location.hash = `/view/${workId}`; };

  const full = view === "view" || view === "show";

  return (
    <div className={`app app--${view}`}>
      {!loaded && <Loader onDone={() => setLoaded(true)} />}
      <Grain />
      <Cursor />

      {!full && <Nav view={view} onNavigate={go} />}

      {view === "home" && <Home onNavigate={go} ready={loaded} />}
      {view === "show" && <Show start={id} onExit={() => go("home")} onNavigate={go} />}
      {view === "archive" && <Archive onOpen={open} />}
      {view === "index" && <Index onOpen={open} />}
      {view === "about" && <About onNavigate={go} />}
      {view === "view" && id && <Viewer id={id} onClose={() => go("archive")} onChange={open} />}
    </div>
  );
}
