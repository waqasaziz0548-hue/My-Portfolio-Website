import { SKILLS } from "../data/universe";
import SectionHeading from "../components/common/SectionHeading";
import SkillCard from "../components/cards/SkillCard";
import BackToUniverseButton from "../components/common/BackToUniverseButton";
import useDocumentTitle from "../hooks/useDocumentTitle";
export default function Skills() {
  useDocumentTitle("Skills");
  const groups = [...new Set(SKILLS.map((s) => s.group))];
  return (
    <section className="page container">
      <BackToUniverseButton />
      <SectionHeading
        eyebrow="Technology Planet"
        title="Skills"
        text="Languages, frameworks and tools."
      />
      {groups.map((g) => (
        <div key={g}>
          <h3 className="group">{g}</h3>
          <div className="grid-3">
            {SKILLS.filter((s) => s.group === g).map((s) => (
              <SkillCard key={s.name} skill={s} />
            ))}
          </div>
        </div>
      ))}
    </section>
  );
}
