import { NavLink } from "react-router-dom";
import { AnimatePresence, motion } from "framer-motion";
import { Download } from "lucide-react";
import { NAV } from "../../data/universe";
import { CV_URL } from "../../utils/env";
export default function MobileNavigation({ open, onClose }) {
  return (
    <AnimatePresence>
      {open && (
        <motion.div
          className="mobile-nav"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          onKeyDown={(e) => e.key === "Escape" && onClose()}
        >
          <ul>
            {NAV.map((n) => (
              <li key={n.to}>
                <NavLink to={n.to} end={n.end} onClick={onClose}>
                  {n.label}
                </NavLink>
              </li>
            ))}
          </ul>
          <a className="btn btn-primary" href={CV_URL} download>
            <Download size={16} /> Download CV
          </a>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
