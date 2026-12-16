export default function TimelineItem({ item }) {
  return <li className="timeline-item"><span className="dot" /><div className="glass card"><span className="chip">{item.period}</span><h3>{item.title}</h3><p className="eyebrow">{item.place}</p><p className="muted">{item.text}</p></div></li>;
}
