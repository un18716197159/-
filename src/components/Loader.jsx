import { useEffect, useState } from "react";

export default function Loader({ onDone }) {
  const [hidden, setHidden] = useState(false);

  useEffect(() => {
    const t1 = setTimeout(() => setHidden(true), 1600);
    const t2 = setTimeout(() => onDone?.(), 2500);
    return () => {
      clearTimeout(t1);
      clearTimeout(t2);
    };
  }, [onDone]);

  return (
    <div className={`loader${hidden ? " hidden" : ""}`}>
      <div className="loader__mark">
        <span>216</span>
        <div className="loader__bar">
          <span />
        </div>
      </div>
    </div>
  );
}
