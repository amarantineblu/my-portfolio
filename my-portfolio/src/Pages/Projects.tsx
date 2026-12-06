import React, { useEffect, useState } from "react";
import Skeleton from "react-loading-skeleton";
import "react-loading-skeleton/dist/skeleton.css";
import { getProjectsToFrontend } from "../utils/ProjectsData";
import { useNavigate } from "react-router-dom";

type Project = {
  id: string;
  projectName: string;
  projectDescription: string;
  projectCategory: string;
  showOnFrontend: boolean;
  projectMedia?: string[];
  projectHighlights?: string[];
  projectLink?: string;
};

const categoryLabels: Record<string, string> = {
  "ai-automation": "AI Automation",
  "web-development": "Web Development",
  "mobile-development": "Mobile Development",
  "mechanical-design": "Mechanical Design",
  academic: "Academic",
};

const isVideoUrl = (url: string) => /\.(mp4|webm|ogg)$/i.test(url);

const Projects = () => {
  const [projects, setProjects] = useState<Project[]>([]);
  const [loading, setLoading] = useState(true);
  const [activeTab, setActiveTab] = useState("ai-automation");
  const [currentPage, setCurrentPage] = useState(1);
  const projectsPerPage = 3;
  const navigate = useNavigate();

  useEffect(() => {
    const isProjectsPage = location.pathname === "/projects";
    if (isProjectsPage) {
      document.title = "Projects Page - Marcus Lebanon Elioma";
    }

    async function fetchProjects() {
      try {
        setLoading(true);
        const data = await getProjectsToFrontend();
        console.log("Fetched projects:", data);
        setProjects(data as Project[]);
      } finally {
        setLoading(false);
      }
    }

    fetchProjects();
  }, []);

  // group projects by category
  const grouped = projects.reduce(
    (acc, project) => {
      const cat = project.projectCategory;
      if (!acc[cat]) acc[cat] = [];
      acc[cat].push(project);
      return acc;
    },
    {} as Record<string, Project[]>,
  );

  // pagination per category
  const activeProjects = grouped[activeTab] || [];
  const totalPages = Math.ceil(activeProjects.length / projectsPerPage);
  const startIndex = (currentPage - 1) * projectsPerPage;
  const paginatedProjects = activeProjects.slice(
    startIndex,
    startIndex + projectsPerPage,
  );

  return (
    <>
      <section className="hero fade-in">
        <h1 className="big-intro">My Works</h1>
        <i className="bi bi-arrow-down-right-square text-black"></i>
      </section>

      <section className="spotlight fade-in">
        <div className="tabs">
          {Object.keys(categoryLabels).map((cat) => (
            <button
              key={cat}
              className={`tab-btn ${activeTab === cat ? "active" : ""}`}
              onClick={() => {
                setActiveTab(cat);
                setCurrentPage(1);
              }}
              data-tab={cat}
            >
              {categoryLabels[cat]}
            </button>
          ))}
        </div>

        <div className="tab-content active" id={activeTab}>
          <h2>{categoryLabels[activeTab]} Projects</h2>
          <p>
            Selected work in {categoryLabels[activeTab]?.toLowerCase()}.
          </p>

          {loading ? (
            Array.from({ length: projectsPerPage }).map((_, idx) => (
              <div className="row project-card fade-in glass-hover" key={idx}>
                <div className="col">
                  <div className="card">
                    <h2>
                      <Skeleton width={200} />
                    </h2>
                    <p>
                      <Skeleton count={2} />
                    </p>
                  </div>
                </div>
                <div className="col">
                  <div className="img">
                    <Skeleton height={220} />
                  </div>
                </div>
              </div>
            ))
          ) : (
            paginatedProjects.length === 0 ? (
              <div className="card">
                <p>
                  No {categoryLabels[activeTab]?.toLowerCase()} projects are
                  featured yet. Check back soon.
                </p>
              </div>
            ) : paginatedProjects.map((project, idx) => (
            <React.Fragment key={project.id}>
              <div
                className="row project-card fade-in glass-hover"
                onClick={() => navigate(`/project-detail/${project.id}`)}
              >
                {idx % 2 === 0 ? (
                  <>
                    <div className="col">
                      <div className="card">
                        <h2>{project.projectName}</h2>
                        {project.projectHighlights && (
                          <ul>
                            {project.projectHighlights.map((point, i) => (
                              <li key={i}>{point}</li>
                            ))}
                            {project.projectLink && (
                              <li style={{ listStyle: "none" }}>
                                <a
                                  className="text-primary"
                                  href={project.projectLink}
                                  target="_blank"
                                  rel="noopener noreferrer"
                                >
                                  {project.projectLink}
                                </a>
                              </li>
                            )}
                          </ul>
                        )}
                      </div>
                    </div>
                    <div className="col">
                      {project.projectMedia &&
                        project.projectMedia.length > 0 && (
                          <div className="img">
                            {isVideoUrl(project.projectMedia[0]) ? (
                              <video
                                controls
                                muted
                                playsInline
                                preload="metadata"
                              >
                                <source src={project.projectMedia[0]} />
                                Your browser does not support this video.
                              </video>
                            ) : (
                              <img
                                src={project.projectMedia[0]}
                                alt={project.projectName}
                              />
                            )}
                          </div>
                        )}
                    </div>
                  </>
                ) : (
                  <>
                    <div className="col">
                      {project.projectMedia &&
                        project.projectMedia.length > 0 && (
                          <div className="img">
                            {isVideoUrl(project.projectMedia[0]) ? (
                              <video
                                controls
                                muted
                                playsInline
                                preload="metadata"
                              >
                                <source src={project.projectMedia[0]} />
                                Your browser does not support this video.
                              </video>
                            ) : (
                              <img
                                src={project.projectMedia[0]}
                                alt={project.projectName}
                              />
                            )}
                          </div>
                        )}
                    </div>
                    <div className="col">
                      <div className="card">
                        <h2>{project.projectName}</h2>
                        {project.projectHighlights && (
                          <ul>
                            {project.projectHighlights.map((point, i) => (
                              <li key={i}>{point}</li>
                            ))}
                            {project.projectLink && (
                              <li style={{ listStyle: "none" }}>
                                <a
                                  className="text-primary"
                                  href={project.projectLink}
                                  target="_blank"
                                  rel="noopener noreferrer"
                                >
                                  {project.projectLink}
                                </a>
                              </li>
                            )}
                          </ul>
                        )}
                      </div>
                    </div>
                  </>
                )}
              </div>
              {idx < paginatedProjects.length - 1 && (
                <hr className="project-separator" />
              )}
            </React.Fragment>
          )))
        }

          {/* Pagination */}
          {totalPages > 1 && (
            <div className="project-pagination">
              <div className="btn-group">
                <button
                  className={`btn ${currentPage === 1 ? "disabled" : ""}`}
                  disabled={currentPage === 1}
                  onClick={() => setCurrentPage((prev) => prev - 1)}
                >
                  &lt;&lt; Prev
                </button>
                {Array.from({ length: totalPages }, (_, i) => (
                  <button
                    key={i + 1}
                    className={`btn ${currentPage === i + 1 ? "active" : ""}`}
                    onClick={() => setCurrentPage(i + 1)}
                  >
                    {i + 1}
                  </button>
                ))}
                <button
                  className={`btn ${currentPage === totalPages ? "disabled" : ""}`}
                  disabled={currentPage === totalPages}
                  onClick={() => setCurrentPage((prev) => prev + 1)}
                >
                  Next &gt;&gt;
                </button>
              </div>
            </div>
          )}
        </div>
      </section>
    </>
  );
};

export default Projects;
