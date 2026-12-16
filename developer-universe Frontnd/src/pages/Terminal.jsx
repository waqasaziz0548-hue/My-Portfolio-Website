import SectionHeading from "../components/common/SectionHeading";
import TerminalWindow from "../components/common/TerminalWindow";
import BackToUniverseButton from "../components/common/BackToUniverseButton";
import useDocumentTitle from "../hooks/useDocumentTitle";
export default function Terminal() {
  useDocumentTitle("Terminal");
  return (
    <section className="page container narrow">
      <BackToUniverseButton />
      <SectionHeading eyebrow="Developer Terminal" title="Terminal" />
      <TerminalWindow />
    </section>
  );
}
