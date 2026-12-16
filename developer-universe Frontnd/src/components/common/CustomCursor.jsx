import { useEffect, useRef } from "react";
import { usePerf } from "../../context/PerformanceContext";
export default function CustomCursor() {
  const ref = useRef(null);
  const { reducedMotion } = usePerf();
  useEffect(() => {
    if (reducedMotion || !window.matchMedia("(pointer: fine)").matches) return;
    let x = 0,
      y = 0,
      cx = 0,
      cy = 0,
      id;
    const move = (e) => {
      x = e.clientX;
      y = e.clientY;
    };
    const loop = () => {
      cx += (x - cx) * 0.18;
      cy += (y - cy) * 0.18;
      if (ref.current)
        ref.current.style.transform = `translate(${cx - 14}px, ${cy - 14}px)`;
      id = requestAnimationFrame(loop);
    };
    window.addEventListener("mousemove", move);
    loop();
    return () => {
      window.removeEventListener("mousemove", move);
      cancelAnimationFrame(id);
    };
  }, [reducedMotion]);
  if (reducedMotion) return null;
  return <div ref={ref} className="cursor" aria-hidden="true" />;
}
