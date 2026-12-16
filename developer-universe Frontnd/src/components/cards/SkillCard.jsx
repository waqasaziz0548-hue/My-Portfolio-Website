import GlassCard from '../common/GlassCard';
export default function SkillCard({ skill }) { return <GlassCard className="card"><span className="chip">{skill.group}</span><h3>{skill.name}</h3><p className="muted">{skill.blurb}</p></GlassCard>; }
