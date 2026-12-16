import SectionHeading from '../components/common/SectionHeading';
import AIChatWindow from '../components/common/AIChatWindow';
import BackToUniverseButton from '../components/common/BackToUniverseButton';
import useDocumentTitle from '../hooks/useDocumentTitle';
export default function Assistant() { useDocumentTitle('AI Assistant'); return <section className="page container narrow"><BackToUniverseButton /><SectionHeading eyebrow="AI Planet" title="AI assistant" text="Ask questions about my skills, projects and background." /><AIChatWindow /></section>; }
