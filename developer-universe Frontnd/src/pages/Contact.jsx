import SectionHeading from '../components/common/SectionHeading';
import ContactForm from '../components/common/ContactForm';
import { SocialLinks } from '../components/layout/Footer';
import BackToUniverseButton from '../components/common/BackToUniverseButton';
import useDocumentTitle from '../hooks/useDocumentTitle';
export default function Contact() { useDocumentTitle('Contact'); return <section className="page container narrow"><BackToUniverseButton /><SectionHeading eyebrow="Communication Planet" title="Contact" text="Open to internships, collaborations and freelance projects." /><ContactForm /><SocialLinks /></section>; }
