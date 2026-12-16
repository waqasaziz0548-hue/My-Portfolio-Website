import { PROFILE } from '../data/universe';
import SectionHeading from '../components/common/SectionHeading';
import GlassCard from '../components/common/GlassCard';
import BackToUniverseButton from '../components/common/BackToUniverseButton';
import useDocumentTitle from '../hooks/useDocumentTitle';
export default function About() {
  useDocumentTitle('About');
  return <section className="page container"><BackToUniverseButton /><SectionHeading eyebrow="Identity Planet" title="About me" text={PROFILE.title} />
    <GlassCard className="card prose">{PROFILE.bio.map((p) => <p key={p}>{p}</p>)}<p className="eyebrow">{PROFILE.university}</p></GlassCard></section>;
}
