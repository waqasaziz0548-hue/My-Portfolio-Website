import { lazy, Suspense, useLayoutEffect, useRef } from "react";
import { Link } from "react-router-dom";
import { Download, Rocket } from "lucide-react";
import gsap from "gsap";
import { PROFILE, PROJECTS, SKILLS, TIMELINE } from "../data/universe";
import { CV_URL } from "../utils/env";
import { usePerf } from "../context/PerformanceContext";
import { SocialLinks } from "../components/layout/Footer";
import SectionHeading from "../components/common/SectionHeading";
import ProjectCard from "../components/cards/ProjectCard";
import TimelineItem from "../components/cards/TimelineItem";
import useDocumentTitle from "../hooks/useDocumentTitle";
const HeroScene = lazy(() => import("../scenes/HeroScene"));
export default function Home() {
  useDocumentTitle();
  const root = useRef();
  const { use3D, mobile, reducedMotion } = usePerf();
  useLayoutEffect(() => {
    if (reducedMotion) return;
    const c = gsap.context(
      () =>
        gsap.from(".hero-anim", {
          y: 28,
          opacity: 0,
          duration: 0.8,
          stagger: 0.12,
          ease: "power3.out",
        }),
      root,
    );
    return () => c.revert();
  }, [reducedMotion]);
  return (
    <div ref={root}>
      <section className="hero container">
        <div className="hero-copy">
          <p className="status hero-anim">
            <i /> {PROFILE.status}
          </p>
          <h1 className="hero-anim">
            Exploring Technology.{" "}
            <span className="grad">Building the Future.</span>
          </h1>
          <p className="lead hero-anim">
            I'm Waqas Aziz, a Software Engineering student and developer
            passionate about creating interactive digital experiences and
            practical software solutions.
          </p>
          <div className="actions hero-anim">
            <Link to="/universe" className="btn btn-primary">
              <Rocket size={17} /> Explore My Universe
            </Link>
            <a href={CV_URL} download className="btn btn-ghost">
              <Download size={17} /> Download My CV
            </a>
          </div>
          <div className="hero-anim">
            <SocialLinks />
          </div>
        </div>
        <div className="hero-visual">
          {use3D ? (
            <Suspense fallback={null}>
              <HeroScene mobile={mobile} />
            </Suspense>
          ) : (
            <div
              className="avatar-fallback"
              role="img"
              aria-label="Developer illustration"
            >
              <span>WA</span>
            </div>
          )}
        </div>
      </section>
      <section className="container section">
        <SectionHeading
          eyebrow="Featured"
          title="Selected projects"
          text="A few things I have built and designed."
        />
        <div className="grid-3">
          {PROJECTS.slice(0, 3).map((p) => (
            <ProjectCard key={p.slug} project={p} />
          ))}
        </div>
        <p className="center">
          <Link className="link" to="/projects">
            See all projects →
          </Link>
        </p>
      </section>
      <section className="container section">
        <SectionHeading eyebrow="Stack" title="Technology overview" />
        <ul className="tech-cloud">
          {SKILLS.map((s) => (
            <li key={s.name} className="glass">
              {s.name}
            </li>
          ))}
        </ul>
        <p className="center">
          <Link className="link" to="/skills">
            Explore skills →
          </Link>
        </p>
      </section>
      <section className="container section">
        <SectionHeading eyebrow="Journey" title="Education & development" />
        <ol className="timeline">
          {TIMELINE.map((t) => (
            <TimelineItem key={t.title} item={t} />
          ))}
        </ol>
      </section>
      <section className="container section">
        <div className="glass cta">
          <h2>Let's build something together</h2>
          <p className="muted">
            Recruiters, clients and collaborators — I would love to hear from
            you.
          </p>
          <Link to="/contact" className="btn btn-primary">
            Get in touch
          </Link>
        </div>
      </section>
    </div>
  );
}
