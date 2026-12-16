export default function SectionHeading({ eyebrow, title, text }) {
  return <header className="section-heading">{eyebrow && <span className="eyebrow">{eyebrow}</span>}<h2>{title}</h2>{text && <p className="muted">{text}</p>}</header>;
}
