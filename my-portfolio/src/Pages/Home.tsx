import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { getProjectsToFrontend, type Project } from "../utils/ProjectsData";

const isVideoUrl = (url: string) => /\.(mp4|webm|ogg)$/i.test(url);

const Home = () => {
  const [featuredProjects, setFeaturedProjects] = useState<Project[] | null>(
    null,
  );

  useEffect(() => {
    document.title = "Personal Portfolio Website - Marcus Lebanon Elioma";
  }, []);

  useEffect(() => {
    let active = true;

    getProjectsToFrontend()
      .then((projects) => {
        if (active) {
          setFeaturedProjects(projects.slice(0, 3));
        }
      })
      .catch((error: unknown) => {
        console.error("Failed to load homepage projects:", error);
        if (active) {
          setFeaturedProjects([]);
        }
      });

    return () => {
      active = false;
    };
  }, []);

  return (
    <>
      <section className="spotlight home-hero">
        <div className="row">
          <div className="col">
            <div className="home-text">
              <p className="home-eyebrow">Software · Engineering · Design</p>
              <h1>Software Developer &amp; Engineer</h1>
              <p className="home-intro">
                I build useful web and mobile products, automate workflows, and
                bring engineering ideas to life through thoughtful design.
              </p>
              <div className="home-actions">
                <Link className="home-primary-action" to="/projects">
                  View my work
                  <i className="bi bi-arrow-up-right" aria-hidden="true"></i>
                </Link>
                <Link className="home-secondary-action" to="/contact">
                  Get in touch
                </Link>
              </div>
            </div>
          </div>
          <div className="col">
            <div className="hero-img">
              <img
                className="home-img"
                src="https://res.cloudinary.com/xqjwb1sa/image/upload/v1783113128/IMG_7382_wykuka.jpg"
                alt="Marcus Lebanon Elioma"
              />
            </div>
          </div>
        </div>
      </section>

      {featuredProjects && featuredProjects.length > 0 && (
        <section className="home-featured-projects">
          <div className="home-section-heading">
            <div>
              <p className="home-eyebrow">A few things I’ve made</p>
              <h2>Featured projects</h2>
            </div>
            <Link to="/projects" className="home-all-projects">
              All projects
              <i className="bi bi-arrow-up-right" aria-hidden="true"></i>
            </Link>
          </div>

          <div className="featured-project-grid">
            {featuredProjects.map((project) => {
              const media = project.projectMedia?.[0];
              const category =
                project.projectCategory
                  ?.replace(/-/g, " ")
                  .replace(/\b\w/g, (letter) => letter.toUpperCase()) ??
                "Selected work";

              return (
                <Link
                  className="featured-project-card"
                  key={project.id}
                  to={`/project-detail/${project.id}`}
                >
                  <div className="featured-project-media">
                    {media ? (
                      isVideoUrl(media) ? (
                        <video muted playsInline preload="metadata">
                          <source src={media} />
                        </video>
                      ) : (
                        <img
                          src={media}
                          alt={project.projectName ?? "Featured project"}
                          loading="eager"
                          decoding="async"
                        />
                      )
                    ) : (
                      <span>Project preview</span>
                    )}
                  </div>
                  <div className="featured-project-info">
                    <span>{category}</span>
                    <h3>{project.projectName ?? "Untitled project"}</h3>
                    {project.projectDescription && (
                      <p>{project.projectDescription}</p>
                    )}
                  </div>
                </Link>
              );
            })}
          </div>
        </section>
      )}
    </>
  );
};

export default Home;
