
import { useEffect, useMemo, useState } from "react";
import { Search } from "lucide-react";
import SectionHeading from "../components/common/SectionHeading";
import ProjectCard from "../components/cards/ProjectCard";
import BackToUniverseButton from "../components/common/BackToUniverseButton";
import useDocumentTitle from "../hooks/useDocumentTitle";
import { getAdminProjects } from "../services/api";

export default function Projects() {
  useDocumentTitle("Projects");

  const [projects, setProjects] = useState([]);
  const [q, setQ] = useState("");
  const [tag, setTag] = useState("All");
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    let active = true;

    const loadProjects = async () => {
      try {
        setLoading(true);
        const response = await getAdminProjects({ limit: 50 });

        if (active) {
          setProjects(
            Array.isArray(response?.data) ? response.data : []
          );
        }
      } catch (err) {
        if (active) {
          setError(err.message || "Unable to load projects.");
        }
      } finally {
        if (active) setLoading(false);
      }
    };

    loadProjects();

    return () => {
      active = false;
    };
  }, []);

  const tags = [
    "All",
    ...new Set(
      projects.flatMap((p) =>
        Array.isArray(p.techStack) ? p.techStack : []
      )
    ),
  ];

  const list = useMemo(
    () =>
      projects
        .filter((p) => {
          const tech = Array.isArray(p.techStack) ? p.techStack : [];

          const matchesTag =
            tag === "All" || tech.includes(tag);

          const searchable = [
            p.projectName,
            p.shortDescription,
            p.category,
            ...tech,
          ]
            .join(" ")
            .toLowerCase();

          return matchesTag && searchable.includes(q.toLowerCase());
        })
        .map((p) => ({
          ...p,
          title: p.projectName,
          summary: p.shortDescription,
          tags: Array.isArray(p.techStack) ? p.techStack : [],
        })),
    [projects, q, tag]
  );

  return (
    <section className="page container">
      <BackToUniverseButton />

      <SectionHeading
        eyebrow="Project Galaxy"
        title="Projects"
      />

      <div className="filters">
        <div className="search">
          <Search size={16} />

          <label className="sr" htmlFor="q">
            Search projects
          </label>

          <input
            id="q"
            value={q}
            onChange={(e) => setQ(e.target.value)}
            placeholder="Search projects..."
          />
        </div>

        <div className="tag-row" role="group" aria-label="Filter by technology">
          {tags.map((t) => (
            <button
              key={t}
              className={`chip-btn ${t === tag ? "on" : ""}`}
              aria-pressed={t === tag}
              onClick={() => setTag(t)}
            >
              {t}
            </button>
          ))}
        </div>
      </div>

      {loading ? (
        <p className="muted">Loading projects...</p>
      ) : error ? (
        <p className="muted" role="alert">{error}</p>
      ) : list.length ? (
        <div className="grid-3">
          {list.map((p) => (
            <ProjectCard key={p.slug} project={p} />
          ))}
        </div>
      ) : (
        <p className="muted" role="status">
          No projects match your search.
        </p>
      )}
    </section>
  );
}
