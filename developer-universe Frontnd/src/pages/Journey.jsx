import { TIMELINE } from '../data/universe';
import SectionHeading from '../components/common/SectionHeading';
import TimelineItem from '../components/cards/TimelineItem';
import BackToUniverseButton from '../components/common/BackToUniverseButton';
import useDocumentTitle from '../hooks/useDocumentTitle';
export default function Journey() { useDocumentTitle('Journey'); return <section className="page container"><BackToUniverseButton /><SectionHeading eyebrow="Knowledge Planet" title="Education & journey" /><ol className="timeline">{TIMELINE.map((t) => <TimelineItem key={t.title} item={t} />)}</ol></section>; }
