import {
  lazy,
  Suspense,
  useCallback,
  useEffect,
  useRef,
  useState,
} from "react";
import { Link, useNavigate } from "react-router-dom";
import { PLANETS } from "../data/universe";
import { usePerf } from "../context/PerformanceContext";
import useDocumentTitle from "../hooks/useDocumentTitle";
import LoadingScreen from "../components/common/LoadingScreen";
const UniverseScene = lazy(() => import("../scenes/UniverseScene"));
export function PlanetGrid() {
  return (
    <ul className="planet-grid">
      {PLANETS.map((p) => (
        <li key={p.id}>
          <Link to={p.path} className="glass card hover-lift planet-link">
            <span
              className="dot-planet"
              style={{
                background: `radial-gradient(circle at 30% 30%, ${p.c1}, ${p.c2})`,
              }}
            />
            <strong>{p.name}</strong>
            <span className="muted">
              {p.section} — {p.desc}
            </span>
          </Link>
        </li>
      ))}
    </ul>
  );
}
export default function Universe() {
  useDocumentTitle("Universe");
  const { use3D, mobile, reducedMotion } = usePerf();
  const nav = useNavigate();
  const [sel, setSel] = useState(null);
  const [target, setTarget] = useState(null);
  const timer = useRef();
  const go = useCallback(
    (p, pos) => {
      if (timer.current) return;
      setSel(p);
      if (pos) setTarget(pos);
      timer.current = setTimeout(
        () => nav(p.path),
        reducedMotion || !pos ? 0 : 1000,
      );
    },
    [nav, reducedMotion],
  );
  useEffect(() => {
    const k = (e) => {
      const i = Number(e.key);
      if (i >= 1 && i <= PLANETS.length && !e.target.closest("input,textarea"))
        go(PLANETS[i - 1], null);
    };
    window.addEventListener("keydown", k);
    return () => {
      window.removeEventListener("keydown", k);
      clearTimeout(timer.current);
    };
  }, [go]);
  if (!use3D)
    return (
      <section className="page container">
        <h1>Explore the Universe</h1>
        <p className="muted">Choose a planet to continue.</p>
        <PlanetGrid />
      </section>
    );
  return (
    <section className="universe-page">
      <Suspense fallback={<LoadingScreen />}>
        <UniverseScene
          selected={sel}
          target={target}
          onSelect={go}
          mobile={mobile}
        />
      </Suspense>
      <div className="universe-hud">
        <h1>Explore the Universe</h1>
        <p className="muted">
          {sel
            ? `Travelling to ${sel.name}…`
            : mobile
              ? "Tap a planet to explore it."
              : "Click a planet, or press 1–8, to explore."}
        </p>
        <nav aria-label="Planets" className="hud-list">
          {PLANETS.map((p, i) => (
            <button key={p.id} className="chip-btn" onClick={() => go(p, null)}>
              <kbd>{i + 1}</kbd> {p.section}
            </button>
          ))}
        </nav>
      </div>
    </section>
  );
}
