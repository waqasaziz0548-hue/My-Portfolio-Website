import { ACHIEVEMENTS } from '../data/universe';
import SectionHeading from '../components/common/SectionHeading';
import AchievementCard from '../components/cards/AchievementCard';
import BackToUniverseButton from '../components/common/BackToUniverseButton';
import useDocumentTitle from '../hooks/useDocumentTitle';
export default function Achievements() { useDocumentTitle('Achievements'); return <section className="page container"><BackToUniverseButton /><SectionHeading eyebrow="Achievement Constellation" title="Achievements" /><div className="grid-3">{ACHIEVEMENTS.map((a) => <AchievementCard key={a.title} item={a} />)}</div></section>; }
