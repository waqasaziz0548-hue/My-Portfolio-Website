import { Link } from "react-router-dom";
import { Github, Linkedin, Mail } from "lucide-react";
import { SOCIALS } from "../../utils/env";
import { usePerf } from "../../context/PerformanceContext";
import { NAV } from "../../data/universe";
const ICONS = { github: Github, linkedin: Linkedin, email: Mail };
export function SocialLinks() {
  return (
    <ul className="socials">
      {SOCIALS.map((s) => {
        const I = ICONS[s.key];
        return (
          <li key={s.key}>
            <a
              className="icon-btn"
              href={s.url}
              target={s.key === "email" ? undefined : "_blank"}
              rel="noreferrer noopener"
              aria-label={s.label}
            >
              <I size={18} />
            </a>
          </li>
        );
      })}
    </ul>
  );
}
export default function Footer() {
  const { toggle2D, forced2D } = usePerf();
  return (
    <footer className="footer">
      <div className="footer-inner">
        <p>© {new Date().getFullYear()} Waqas Aziz — Developer Universe</p>
        <ul className="footer-links">
          {NAV.slice(1).map((n) => (
            <li key={n.to}>
              <Link to={n.to}>{n.label}</Link>
            </li>
          ))}
        </ul>
        <div className="footer-right">
          <SocialLinks />
          <button className="link-btn" onClick={toggle2D}>
            {forced2D ? "Enable 3D view" : "Use simplified view"}
          </button>
        </div>
      </div>
    </footer>
  );
}
