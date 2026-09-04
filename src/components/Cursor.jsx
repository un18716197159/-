import { useEffect, useRef } from "react";

export default function Cursor() {
  const ref = useRef(null);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;

    const move = (e) => {
      el.style.transform = `translate(${e.clientX}px, ${e.clientY}px) translate(-50%, -50%)`;
    };

    const over = (e) => {
      if (e.target.closest("a, button, .archive__item, .index-row")) {
        el.classList.add("hover");
      }
    };
    const out = (e) => {
      if (e.target.closest("a, button, .archive__item, .index-row")) {
        el.classList.remove("hover");
      }
    };

    window.addEventListener("pointermove", move);
    document.addEventListener("pointerover", over);
    document.addEventListener("pointerout", out);
    return () => {
      window.removeEventListener("pointermove", move);
      document.removeEventListener("pointerover", over);
      document.removeEventListener("pointerout", out);
    };
  }, []);

  return <div ref={ref} className="cursor" />;
}
