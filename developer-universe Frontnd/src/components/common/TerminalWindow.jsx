import { useEffect, useRef, useState } from "react";
import { useNavigate } from "react-router-dom";
import { PROFILE, SKILLS, PROJECTS, NAV, PLANETS } from "../../data/universe";
import { CV_URL, EMAIL, SOCIALS } from "../../utils/env";
const ROUTES = Object.fromEntries([
  ...NAV.map((n) => [n.label.toLowerCase().replace(" ", ""), n.to]),
  ["terminal", "/terminal"],
  ["universe", "/universe"],
]);
export default function TerminalWindow() {
  const nav = useNavigate();
  const [lines, setLines] = useState([
    { t: "out", v: 'Developer Terminal v1.0 — type "help" to begin.' },
  ]);
  const [val, setVal] = useState("");
  const [hist, setHist] = useState([]);
  const [hi, setHi] = useState(-1);
  const end = useRef();
  const input = useRef();
  useEffect(() => {
    end.current?.scrollIntoView({ block: "nearest" });
  }, [lines]);
  const run = (raw) => {
    const [cmd, ...args] = raw.trim().split(/\s+/);
    const a = args.join(" ").toLowerCase();
    let out = [];
    switch (cmd?.toLowerCase()) {
      case "":
        return [];
      case "help":
        out = [
          "Commands: about, skills, projects, education, contact, planets, socials, cv, goto <page>, clear, help",
          "Pages for goto: " + Object.keys(ROUTES).join(", "),
        ];
        break;
      case "about":
        out = [PROFILE.name, PROFILE.title, PROFILE.university, PROFILE.status];
        break;
      case "skills":
        out = SKILLS.map((s) => `${s.group.padEnd(11)} ${s.name}`);
        break;
      case "projects":
        out = PROJECTS.map((p) => `${p.slug} — ${p.title}`);
        break;
      case "education":
        out = ["BS Software Engineering — UET Lahore (2025 — present)"];
        break;
      case "planets":
        out = PLANETS.map((p) => `${p.name} → ${p.path}`);
        break;
      case "contact":
        out = [
          EMAIL ? `Email: ${EMAIL}` : "Use the contact form: goto contact",
        ];
        break;
      case "socials":
        out = SOCIALS.length
          ? SOCIALS.map((s) => `${s.label}: ${s.url}`)
          : ["No social links configured."];
        break;
      case "cv": {
        const l = document.createElement("a");
        l.href = CV_URL;
        l.download = "";
        l.click();
        out = ["Downloading CV…"];
        break;
      }
      case "clear":
        setLines([]);
        return null;
      case "goto":
      case "open":
        if (ROUTES[a.replace(" ", "")]) {
          out = [`Navigating to ${a}…`];
          setTimeout(() => nav(ROUTES[a.replace(" ", "")]), 500);
        } else
          out = [`Unknown page "${a}". Try: ${Object.keys(ROUTES).join(", ")}`];
        break;
      default:
        out = [`command not found: ${cmd}. Type "help".`];
    }
    return out.map((v) => ({ t: "out", v }));
  };
  const submit = (e) => {
    e.preventDefault();
    const r = run(val);
    setHist((h) => [val, ...h]);
    setHi(-1);
    if (r) setLines((l) => [...l, { t: "in", v: val }, ...r]);
    setVal("");
  };
  const key = (e) => {
    if (e.key === "ArrowUp" && hist.length) {
      e.preventDefault();
      const n = Math.min(hi + 1, hist.length - 1);
      setHi(n);
      setVal(hist[n]);
    }
    if (e.key === "ArrowDown") {
      e.preventDefault();
      const n = hi - 1;
      setHi(n);
      setVal(n < 0 ? "" : hist[n]);
    }
  };
  return (
    <div className="terminal glass" onClick={() => input.current?.focus()}>
      <div className="term-bar">
        <i />
        <i />
        <i />
        <span>waqas@universe: ~</span>
      </div>
      <div className="term-body" role="log" aria-live="polite">
        {lines.map((l, i) => (
          <p key={i} className={l.t}>
            {l.t === "in" ? "$ " : ""}
            {l.v}
          </p>
        ))}
        <form onSubmit={submit} className="term-line">
          <label htmlFor="cmd" className="sr">
            Command
          </label>
          <span>$</span>
          <input
            id="cmd"
            ref={input}
            value={val}
            onChange={(e) => setVal(e.target.value)}
            onKeyDown={key}
            autoComplete="off"
            spellCheck={false}
            autoFocus
          />
        </form>
        <div ref={end} />
      </div>
    </div>
  );
}
