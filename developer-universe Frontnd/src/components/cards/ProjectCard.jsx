import { Link } from 'react-router-dom';
import GlassCard from '../common/GlassCard';
export default function ProjectCard({ project }) {
  return (
    <GlassCard className="card hover-lift">
      <span className="chip">{project.category}</span>
      <h3>{project.title}</h3><p className="muted">{project.summary}</p>
      <ul className="tags">{project.tags.map((t) => <li key={t}>{t}</li>)}</ul>
      <Link className="link" to={`/projects/${project.slug}`}>View details →</Link>
    </GlassCard>
  );
}
