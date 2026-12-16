
import { useEffect, useState } from "react";
import { Link, useParams } from "react-router-dom";
import GlassCard from "../components/common/GlassCard";
import useDocumentTitle from "../hooks/useDocumentTitle";
import NotFound from "./NotFound";
import { getPublicProjectBySlug } from "../services/api";
import { API_URL } from "../utils/env";

const API_ORIGIN = API_URL.replace(/\/api\/v1\/?$/, "");

const getImageUrl = (path) => {
  if (!path) return "";
  if (path.startsWith("http")) return path;

  return `${API_ORIGIN}${path.startsWith("/") ? "" : "/"}${path}`;
};

export default function ProjectDetail() {
  const { slug } = useParams();

  const [project, setProject] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useDocumentTitle(project?.projectName || "Project");

  useEffect(() => {
    let active = true;

    const loadProject = async () => {
      try {
        setLoading(true);
        setError("");

        const response = await getPublicProjectBySlug(slug);

        if (active) {
          setProject(response?.data || null);
        }
      } catch (err) {
        if (active) {
          setError(err.message || "Unable to load project.");
        }
      } finally {
        if (active) {
          setLoading(false);
        }
      }
    };

    loadProject();

    return () => {
      active = false;
    };
  }, [slug]);

  if (loading) {
    return (
      <section className="page container">
        <p className="muted">Loading project details...</p>
      </section>
    );
  }

  if (!project) {
    if (error.toLowerCase().includes("not found")) {
      return <NotFound />;
    }

    return (
      <section className="page container">
        <Link to="/projects" className="btn btn-ghost back">
          ← All projects
        </Link>

        <p className="muted" role="alert">
          {error || "Project not found."}
        </p>
      </section>
    );
  }

  const technologies = Array.isArray(project.techStack)
    ? project.techStack
    : [];

  const images = Array.isArray(project.images)
    ? project.images
    : [];

  return (
    <section className="page container">
      <Link to="/projects" className="btn btn-ghost back">
        ← All projects
      </Link>

      <GlassCard className="card prose">
        <span className="chip">{project.category}</span>

        <h1>{project.projectName}</h1>

        <p>{project.fullDescription || project.shortDescription}</p>

        {project.thumbnailPath && (
          <img
            src={getImageUrl(project.thumbnailPath)}
            alt={project.projectName}
            className="project-detail-thumbnail"
          />
        )}

        {project.problemStatement && (
          <>
            <h3>Problem Statement</h3>
            <p>{project.problemStatement}</p>
          </>
        )}

        {project.solution && (
          <>
            <h3>Solution</h3>
            <p>{project.solution}</p>
          </>
        )}

        {technologies.length > 0 && (
          <>
            <h3>Technologies Used</h3>
            <ul className="tags">
              {technologies.map((technology) => (
                <li key={technology}>{technology}</li>
              ))}
            </ul>
          </>
        )}

        {(project.githubUrl || project.liveDemoUrl) && (
          <>
            <h3>Project Links</h3>

            <div className="project-detail-links">
              {project.githubUrl && (
                <a
                  className="link"
                  href={project.githubUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  GitHub Repository →
                </a>
              )}

              {project.liveDemoUrl && (
                <a
                  className="link"
                  href={project.liveDemoUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  Live Demo →
                </a>
              )}
            </div>
          </>
        )}
      </GlassCard>

      {images.length > 0 && (
        <section className="project-detail-gallery">
          <h2>Project Gallery</h2>

          <div className="grid-3">
            {images.map((image) => (
              <GlassCard
                className="card"
                key={image.imageId}
              >
                <img
                  src={getImageUrl(image.imagePath)}
                  alt={image.caption || project.projectName}
                  loading="lazy"
                  className="project-detail-gallery-image"
                />

                {image.caption && (
                  <p className="muted">{image.caption}</p>
                )}
              </GlassCard>
            ))}
          </div>
        </section>
      )}
    </section>
  );
}
