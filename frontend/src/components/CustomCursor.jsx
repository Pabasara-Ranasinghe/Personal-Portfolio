import { useEffect, useRef } from "react";
import "./CustomCursor.css";

function CustomCursor() {
  const cursorRef = useRef(null);
  const ringRef = useRef(null);

  useEffect(() => {
    const cursor = cursorRef.current;
    const ring = ringRef.current;

    if (!cursor || !ring) return;

    const handleMove = (e) => {
      cursor.style.transform =
        `translate3d(${e.clientX}px, ${e.clientY}px, 0)`;

      ring.style.transform =
        `translate3d(${e.clientX}px, ${e.clientY}px, 0)`;
    };

    const handlePointerOver = (e) => {
      if (e.target.closest("a, button, input, textarea, select")) {
        ring.classList.add("cursor-hover");
      }
    };

    const handlePointerOut = (e) => {
      if (e.target.closest("a, button, input, textarea, select")) {
        ring.classList.remove("cursor-hover");
      }
    };

    window.addEventListener("pointermove", handleMove);
    document.addEventListener("pointerover", handlePointerOver);
    document.addEventListener("pointerout", handlePointerOut);

    return () => {
      window.removeEventListener("pointermove", handleMove);
      document.removeEventListener("pointerover", handlePointerOver);
      document.removeEventListener("pointerout", handlePointerOut);
    };
  }, []);

  return (
    <div className="custom-cursor-container">
      <div ref={ringRef} className="cursor-ring" />
      <div ref={cursorRef} className="cursor-dot" />
    </div>
  );
}

export default CustomCursor;