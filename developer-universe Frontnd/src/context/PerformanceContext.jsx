import { createContext, useContext, useMemo, useState } from "react";
const Ctx = createContext(null);
const hasWebGL = () => {
  try {
    const c = document.createElement("canvas");
    return !!(c.getContext("webgl2") || c.getContext("webgl"));
  } catch {
    return false;
  }
};
export function PerformanceProvider({ children }) {
  const reducedMotion = window.matchMedia(
    "(prefers-reduced-motion: reduce)",
  ).matches;
  const mobile = window.matchMedia("(max-width: 768px)").matches;
  const weak =
    (navigator.hardwareConcurrency || 4) <= 2 ||
    (navigator.deviceMemory || 4) <= 2;
  const [forced2D, setForced2D] = useState(
    () => localStorage.getItem("du-2d") === "1",
  );
  const value = useMemo(
    () => ({
      reducedMotion,
      mobile,
      forced2D,
      use3D: hasWebGL() && !weak && !forced2D && !reducedMotion,
      toggle2D: () =>
        setForced2D((v) => {
          localStorage.setItem("du-2d", v ? "0" : "1");
          return !v;
        }),
    }),
    [reducedMotion, mobile, weak, forced2D],
  );
  return <Ctx.Provider value={value}>{children}</Ctx.Provider>;
}
export const usePerf = () => useContext(Ctx);
