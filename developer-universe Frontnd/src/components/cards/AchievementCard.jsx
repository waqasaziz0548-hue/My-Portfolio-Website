import GlassCard from '../common/GlassCard';
export default function AchievementCard({ item }) { return <GlassCard className="card"><h3>{item.title}</h3><p className="muted">{item.detail}</p></GlassCard>; }
