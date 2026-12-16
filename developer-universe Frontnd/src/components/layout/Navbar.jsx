import { useEffect, useState } from "react";
import { Link, NavLink, useLocation } from "react-router-dom";
import { Download, Menu, X } from "lucide-react";
import { motion } from "framer-motion";
import { NAV } from "../../data/universe";
import { CV_URL } from "../../utils/env";
import MobileNavigation from "./MobileNavigation";
export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);
  const { pathname } = useLocation();
  useEffect(() => {
    const f = () => setScrolled(window.scrollY > 24);
    f();
    window.addEventListener("scroll", f, { passive: true });
    return () => window.removeEventListener("scroll", f);
  }, []);
  useEffect(() => {
    setOpen(false);
    window.scrollTo(0, 0);
  }, [pathname]);
  return (
    <>
      <header className={`navbar ${scrolled ? "scrolled" : ""}`}>
        <nav aria-label="Primary">
          <Link to="/" className="logo" aria-label="WAQAS.DEV home">
            <span className="mini-planet" aria-hidden="true" />
            WAQAS.DEV
          </Link>
          <ul className="nav-links">
            {NAV.map((n) => (
              <li key={n.to}>
                <NavLink
                  to={n.to}
                  end={n.end}
                  className={({ isActive }) => (isActive ? "active" : "")}
                >
                  {({ isActive }) => (
                    <>
                      {n.label}
                      {isActive && (
                        <motion.span
                          layoutId="nav-underline"
                          className="underline"
                        />
                      )}
                    </>
                  )}
                </NavLink>
              </li>
            ))}
          </ul>
          <div className="nav-right">
            <a className="btn btn-ghost sm" href={CV_URL} download>
              <Download size={15} /> <span>Download CV</span>
            </a>
            <button
              className="icon-btn menu-btn"
              aria-label={open ? "Close menu" : "Open menu"}
              aria-expanded={open}
              onClick={() => setOpen((o) => !o)}
            >
              {open ? <X /> : <Menu />}
            </button>
          </div>
        </nav>
      </header>
      <MobileNavigation open={open} onClose={() => setOpen(false)} />
    </>
  );
}
