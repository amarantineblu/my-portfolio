import React, { useEffect, useState } from "react";
import Skeleton from "react-loading-skeleton";
import "react-loading-skeleton/dist/skeleton.css";
import { useParams } from "react-router-dom";
import { getProjectById, Project as ProjectType } from "../utils/ProjectsData";

// Reuse the shared project type to ensure consistent typing.
type Project = ProjectType;

const ProjectDetail = () => {
  const { id } = useParams();
  const [project, setProject] = useState<Project | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    if (!id) {
      setError("Project ID is missing from the URL.");
      setLoading(false);
      return;
    }

    const loadProject = async () => {
      try {
        const data = await getProjectById(id);
        if (!data) {
          setError("Project not found.");
        } else {
          setProject(data as Project);
          document.title = `${data.projectName || "Project Detail"} | Marcus Lebanon Elioma`;
        }
      } catch (err) {
        console.error(err);
        setError("There was a problem loading the project.");
      } finally {
        setLoading(false);
      }
    };

    loadProject();
  }, [id]);

  const renderMediaItem = (media: string, index: number) => {
    const isVideo = /\.(mp4|webm|ogg)$/i.test(media);
    return (
      <div key={index} className="media-item">
        {isVideo ? (
          <video controls preload="metadata">
            <source src={media} />
            Your browser does not support this video.
          </video>
        ) : (
          <img
            src={media}
            alt={project?.projectName || `Project media ${index + 1}`}
          />
        )}
      </div>
    );
  };

  if (loading) {
    return (
      <section className="spotlight project-detail">
        <div className="detail-grid">
          <div className="summary-card">
            <div>
              <Skeleton width={140} />
            </div>

            <div className="project-summary-block">
              <h1>
                <Skeleton width={320} />
              </h1>
              <p className="project-description">
                <Skeleton count={4} />
              </p>
            </div>

            <div>
              <Skeleton width={180} />
            </div>
          </div>

          <div className="media-section">
            <h2>
              <Skeleton width={120} />
            </h2>
            <div className="media-grid">
              {Array.from({ length: 3 }).map((_, i) => (
                <div key={i} className="media-item">
                  <Skeleton height={220} />
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>
    );
  }

  if (error || !project) {
    return (
      <section className="spotlight project-detail">
        <div className="card">
          <h2>{error || "Project detail unavailable."}</h2>
          <p>Please go back and choose another project.</p>
        </div>
      </section>
    );
  }

  return (
    <section className="spotlight project-detail">
      <div className="detail-grid">
        <div className="summary-card">
          <div>
            <span className="meta-badge">
              {project.projectCategory || "Uncategorized"}
            </span>
            {project.projectStatus && (
              <span className="meta-badge">{project.projectStatus}</span>
            )}
          </div>

          <div className="project-summary-block">
            <h1>{project.projectName || "Project Detail"}</h1>
            <p className="project-description">
              {project.projectDescription ||
                "This project entry does not include a full description yet, but it is part of the showcase and contains media, status, and highlights."}
            </p>
          </div>

          {project.projectLanguages && (
            <div>
              <h3>Technologies</h3>
              <p>{project.projectLanguages}</p>
            </div>
          )}

          {project.projectHighlights &&
            project.projectHighlights.length > 0 && (
              <div>
                <h3>Project Highlights</h3>
                <ul className="project-highlights">
                  {project.projectHighlights.map((item, index) => (
                    <li key={index}>{item}</li>
                  ))}
                </ul>
              </div>
            )}

          {project.projectLink && (
            <div>
              <h3>Live Link</h3>
              <a
                className="project-link"
                href={project.projectLink}
                target="_blank"
                rel="noreferrer"
              >
                {project.projectLink}
              </a>
            </div>
          )}
        </div>

        <div className="media-section">
          <div>
            <h2> Media</h2>
          </div>

          {project.projectMedia && project.projectMedia.length > 0 ? (
            <div className="media-grid">
              {project.projectMedia.map(renderMediaItem)}
            </div>
          ) : (
            <div className="card">
              <p>No media is available for this project yet.</p>
            </div>
          )}
        </div>
      </div>
    </section>
  );
};

export default ProjectDetail;
