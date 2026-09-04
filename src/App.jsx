import { useEffect, useState } from "react";
import Loader from "./components/Loader";
import Grain from "./components/Grain";
import Cursor from "./components/Cursor";
import Nav from "./components/Nav";
import Home from "./components/Home";
import Archive from "./components/Archive";
import Index from "./components/Index";
import About from "./components/About";
import Viewer from "./components/Viewer";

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

  const navigate = (v) => {
    window.location.hash = `/${v}`;
  };

  const openWork = (workId) => {
    window.location.hash = `/view/${workId}`;
  };

  const closeViewer = () => {
    window.location.hash = "/archive";
  };

  const changeWork = (workId) => {
    window.location.hash = `/view/${workId}`;
  };

  return (
    <div className="app">
      {!loaded && <Loader onDone={() => setLoaded(true)} />}
      <Grain />
      <Cursor />

      {view !== "view" && <Nav view={view} onNavigate={navigate} />}

      {view === "home" && <Home onNavigate={navigate} />}
      {view === "archive" && <Archive onOpen={openWork} />}
      {view === "index" && <Index onOpen={openWork} />}
      {view === "about" && <About />}
      {view === "view" && id && (
        <Viewer id={id} onClose={closeViewer} onChange={changeWork} />
      )}

      {view !== "view" && <div className="footer-mark">216</div>}
    </div>
  );
}
