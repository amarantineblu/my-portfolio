import React, { useState, useEffect } from "react";
import { v4 as uuid } from "uuid";
import { useParams } from "react-router-dom";
import { getProjectById } from "./../../utils/ProjectsData";
import { doc, updateDoc } from "firebase/firestore";
import { db } from "./../../firebase";
import supabase from "../../supabase";
import { toggleShowOnFrontend } from "../../utils/ShowProjectOnFrontEnd";
import { toggleStarred } from "../../utils/StarredProject";

type Project = {
id?:string;
projectMedia?: string[];
projectName?: string;
projectCategory?: string;
projectStatus?: string;
projectLanguages?: string;
projectDescription?: string;
projectHighlights?: string[];
projectLink?: string;
starred: boolean;
showOnFrontend:boolean;
};

const SingleProjectPage: React.FC = () => {
const { id } = useParams();
const [showModal, setShowModal] = useState(false);
  const [uploadError, setUploadError] = useState("");
  const [isUploading, setIsUploading] = useState(false);
  const [projectLinkDraft, setProjectLinkDraft] = useState("");
  const [highlightSaveError, setHighlightSaveError] = useState("");

const [activeField, setActiveField] = useState<string | null>(null);
  const [project, setProject] = useState<Project | null>(null);

  const deleteImage = async (projectId:string,publicUrl:string,project:Project) => {

    const bucketName = "projects-images";
    const parts = publicUrl.split(`${bucketName}/`);
    const filePath = parts[1]; // e.g. "6NTLzFxO6kVqX6I1XVMf/image1.png"
    const { error } = await supabase.storage
    .from(bucketName) // bucket name
    .remove([filePath]);
    if (error) {
      console.error("Error deleting image:", error);
      return;
    }
  
    console.log("Image deleted:", filePath);

    
    // Update Firestore to remove the deleted URL
    const projectRef = doc(db, "projects", projectId);
    const newMedia = (project.projectMedia || []).filter((url) => url !== publicUrl);
    await updateDoc(projectRef, { projectMedia: newMedia });
  }

  const addNewImage = async (files: File[], projectId: string, project: Project) => {
    const bucketName = "projects-images";
    const uploadedPaths: string[] = [];
    const uploadedUrls: string[] = [];

    if (files.length === 0) return;

    try {
      setIsUploading(true);
      setUploadError("");
      for (const file of files) {
        const safeName =
          file.name.replace(/\s+/g, "_").replace(/[^\w.-]/g, "") ||
          "project-media";
        const filePath = `${projectId}/${uuid()}-${safeName}`;
        const { error } = await supabase.storage
          .from(bucketName)
          .upload(filePath, file, { contentType: file.type });

        if (error) {
          throw new Error(`Could not upload ${file.name}: ${error.message}`);
        }

        uploadedPaths.push(filePath);
        const { data } = supabase.storage.from(bucketName).getPublicUrl(filePath);
        uploadedUrls.push(data.publicUrl);
      }

      const projectRef = doc(db, "projects", projectId);
      const projectMedia = [...(project.projectMedia || []), ...uploadedUrls];
      await updateDoc(projectRef, { projectMedia });
      setProject((current) =>
        current ? { ...current, projectMedia } : current,
      );
      setShowModal(false);
      setActiveField(null);
    } catch (error) {
      console.error("Error uploading project media:", error);
      setUploadError(
        error instanceof Error
          ? error.message
          : "Could not upload project media. Please try again.",
      );
      if (uploadedPaths.length > 0) {
        try {
          const { error: cleanupError } = await supabase.storage
            .from(bucketName)
            .remove(uploadedPaths);
          if (cleanupError) {
            console.error("Could not clean up partially uploaded media:", cleanupError);
          }
        } catch (cleanupError) {
          console.error("Could not clean up partially uploaded media:", cleanupError);
        }
      }
    } finally {
      setIsUploading(false);
    }
  };
    const handleClose = () => {
    setShowModal(false);
    setActiveField(null);
    };

    const handleClick = (field: string) => {
    if (field === "projectLink") {
      setProjectLinkDraft(project?.projectLink || "");
    }
    if (field === "highlights") {
      setHighlightSaveError("");
    }
    setActiveField(field);
    setShowModal(true);
    };

    const saveField = async (field: string, value: string) => {
      if (!id) return;

      try {
        await updateDoc(doc(db, "projects", id), { [field]: value });
        setProject((previous) =>
          previous ? { ...previous, [field]: value } : previous,
        );
        setShowModal(false);
        setActiveField(null);
      } catch (error) {
        console.error(`Error updating ${field}:`, error);
      }
    };

    const saveHighlights = async (highlights: string[]) => {
      if (!id) return false;

      try {
        setHighlightSaveError("");
        await updateDoc(doc(db, "projects", id), {
          projectHighlights: highlights,
        });
        setProject((previous) =>
          previous ? { ...previous, projectHighlights: highlights } : previous,
        );
        return true;
      } catch (error) {
        console.error("Error updating project highlights:", error);
        setHighlightSaveError("Could not save project highlights. Please try again.");
        return false;
      }
    };

    const handleKeyDown = async (
    e: React.KeyboardEvent<
      HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement
    >,
      field: string
      ) => {
      if (e.key === "Enter") {
      e.preventDefault();
      if (!id) return;

      
      const value = (
        e.target as HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement
      ).value;
      await saveField(field, value);
      }
      };

      useEffect(() => {
      const fetchProject = async () => {
      const data = await getProjectById(id!);
      setProject(data as Project | null);
      };
      fetchProject();
      }, [id]);

      if (!project) {
      return <p>Loading project...</p>;
      }

      return (
      <>
        {/* Modal */}
        {showModal && (
        <>
          <div className="modal d-block bg-body-secondary p-4 py-md-5">
            <div className="modal-dialog modal-dialog-centered">
              <div className="modal-content rounded-4 shadow">
                <div className="modal-header p-5 pb-4 border-bottom-0">
                  <h1 className="fw-bold mb-0 fs-2">
                    Edit{" "}
                    {activeField === "projectLink"
                      ? "Project URL"
                      : activeField?.toUpperCase()}
                  </h1>
                  <button type="button" className="btn-close" aria-label="Close" onClick={handleClose}></button>
                </div>

                <div className="modal-body p-5 pt-0">
                  <form
                    onSubmit={(event) => {
                      if (activeField === "projectLink") {
                        event.preventDefault();
                        void saveField("projectLink", projectLinkDraft);
                      }
                    }}
                  >
                  {/* Category */}
{activeField === "projectCategory" && (
  <div className="form-floating mb-3">
    <select
      className="form-select rounded-3"
      defaultValue={project?.projectCategory}
      onKeyDown={(e) => handleKeyDown(e, "projectCategory")}
    >
      <option value="ai-automation">AI Automation</option>
      <option value="web-development">Web</option>
      <option value="mobile-development">Mobile</option>
      <option value="mechanical-design">Mechanical Design</option>
      <option value="academic">Academic</option>
      <option value="design">Design</option>
      <option value="other">Other</option>
    </select>
    <label htmlFor="editCategory">Category</label>
  </div>
)}

{/* Status */}
{activeField === "projectStatus" && (
  <div className="form-floating mb-3">
    <select
      className="form-select rounded-3"
      defaultValue={project?.projectStatus}
      onKeyDown={(e) => handleKeyDown(e, "projectStatus")}
    >
      <option value="completed">Completed</option>
      <option value="in-progress">In Progress</option>
      <option value="pending">Pending</option>
      <option value="on-hold">On Hold</option>

    </select>
    <label htmlFor="editStatus">Status</label>
  </div>
)}

                    {/* Languages */}
                    {activeField === "languages" && (
                    <div className="form-floating mb-3">
                      <input type="text" className="form-control rounded-3" id="editLanguages"
                        defaultValue={project?.projectLanguages} onKeyDown={(e)=>
                      handleKeyDown(e, "projectLanguages")
                      }
                      />
                      <label htmlFor="editLanguages">Languages</label>
                    </div>
                    )}

 {/* Images */}
                    {activeField === "project-image" && (
                    <div className="form-floating mb-3">
                      {uploadError && (
                        <div className="alert alert-danger" role="alert">
                          {uploadError}
                        </div>
                      )}
                      <input
                        type="file"
                        multiple
                        accept="image/*,video/*"
                        className="form-control rounded-3"
                        id="addImage"
                        disabled={isUploading}
                        onChange={(e) => {
                          if (e.target.files && id) {
                            void addNewImage(
                              Array.from(e.target.files),
                              id,
                              project,
                            );
                            e.target.value = "";
                          }
                        }}
                      />
                      <label htmlFor="addImage">
                        {isUploading ? "Uploading media..." : "Add project images or videos"}
                      </label>
                    </div>
                    )}

                    {/* Description */}
                    {activeField === "description" && (
                    <div className="form-floating mb-3">
                      <textarea className="form-control rounded-3" id="editDescription"
                        defaultValue={project?.projectDescription} onKeyDown={(e)=>
                            handleKeyDown(e, "projectDescription")
                          }
                        />
                        <label htmlFor="editDescription">Description</label>
                      </div>
                    )}

                    {activeField === "projectLink" && (
                      <div className="mb-3">
                        <div className="form-floating">
                          <input
                            type="url"
                            className="form-control rounded-3"
                            id="editProjectLink"
                            placeholder="https://example.com"
                            value={projectLinkDraft}
                            onChange={(event) =>
                              setProjectLinkDraft(event.target.value)
                            }
                          />
                          <label htmlFor="editProjectLink">Project URL</label>
                        </div>
                        <button
                          type="submit"
                          className="btn btn-success mt-3"
                        >
                          Save URL
                        </button>
                      </div>
                    )}

                    {/* Highlights */}
                    {activeField === "highlights" && (
                      <div className="mb-3">
                        <label className="form-label">Highlights</label>
                        {highlightSaveError && (
                          <div className="alert alert-danger" role="alert">
                            {highlightSaveError}
                          </div>
                        )}
                        <button
                          type="button"
                          className="btn btn-sm btn-outline-success mb-3"
                          aria-label="Add highlight"
                          onClick={async (event) => {
                            const inputs = Array.from(
                              event.currentTarget.form?.querySelectorAll<HTMLInputElement>(
                                ".admin-project-highlight-input",
                              ) ?? [],
                            );
                            const highlights = [
                              ...inputs.map((input) => input.value),
                              "",
                            ];
                            await saveHighlights(highlights);
                          }}
                        >
                          <i className="bi bi-plus-circle-fill" aria-hidden="true"></i>
                        </button>

                        {project?.projectHighlights?.map((highlight, index) => (
                          <div
                            key={`${index}-${highlight}`}
                            className="d-flex align-items-center gap-2 mb-2"
                          >
                            <input
                              type="text"
                              className="form-control admin-project-highlight-input"
                              defaultValue={highlight}
                              onKeyDown={async (event) => {
                                if (event.key === "Enter") {
                                  event.preventDefault();
                                  const inputs = Array.from(
                                    event.currentTarget.form?.querySelectorAll<HTMLInputElement>(
                                      ".admin-project-highlight-input",
                                    ) ?? [],
                                  );
                                  const saved = await saveHighlights(
                                    inputs.map((input) => input.value),
                                  );
                                  if (saved) setShowModal(false);
                                }
                              }}
                            />
                            <button
                              type="button"
                              className="btn btn-outline-danger"
                              aria-label={`Delete highlight ${index + 1}`}
                              onClick={async (event) => {
                                const inputs = Array.from(
                                  event.currentTarget.form?.querySelectorAll<HTMLInputElement>(
                                    ".admin-project-highlight-input",
                                  ) ?? [],
                                );
                                const highlights = inputs
                                  .filter((_, inputIndex) => inputIndex !== index)
                                  .map((input) => input.value);
                                await saveHighlights(highlights);
                              }}
                            >
                              <i className="bi bi-trash3" aria-hidden="true"></i>
                            </button>
                          </div>
                        ))}
                      </div>
                    )}
                  </form>
                </div>
              </div>
            </div>
          </div>
          <div className="modal-backdrop fade show"></div>
        </>
      )}

      {/* Card */}
      <div className="container admin-single-project">
        <h1 className="mb-4">Project Details</h1>
      <div className="card admin-project-detail">
        <div className="card-header admin-project-detail-header" style={{ display: "flex" }}>
          <h2>{project.projectName}</h2>
          <button
            onClick={() => project.id && toggleShowOnFrontend(project.id, !project.showOnFrontend)}
            className="btn btn-sm clickable"
          >
            <i className={`bi bi-${!project.showOnFrontend ? 'eye' : 'eye-slash'}-fill`}></i>
          </button>
          <button
            onClick={() => project.id && toggleStarred(project.id, !project.starred)}
            className="btn btn-sm clickable"
          >
            <i className="bi bi-fire"></i>
          </button>
        </div>
        <div className="card-body">
          {/* Category & Status */}
          <div style={{ display: "flex", gap: "10px", marginBottom: "12px" }}>
          {/* Category */}
<span
  className="clickable"
  onClick={() => handleClick("projectCategory")}
  style={{
    background: "#007bff",
    color: "#fff",
    padding: "4px 10px",
    borderRadius: "4px",
    fontSize: "0.9rem",
  }}
>
  {project.projectCategory}
</span>

{/* Status */}
<span
  className="clickable"
  onClick={() => handleClick("projectStatus")}
  style={{
    background:
      project.projectStatus === "completed"
        ? "#28a745"
        : project.projectStatus === "in-progress"
        ? "#ffc107"
        : "#6c757d",
    color: "#fff",
    padding: "4px 10px",
    borderRadius: "4px",
    fontSize: "0.9rem",
  }}
>
  {project.projectStatus}
</span>

          </div>

          {/* Media */}
          <div
            style={{
              display: "flex",
              flexDirection: "row",
              overflowX: "auto",
              gap: ".5rem",
            }}
          >
            <div  className="d-flex align-items-center justify-content-center">
              <button style={{borderRadius:'50%'}} onClick={() => handleClick('project-image')} className=" clickable btn btn-l btn-success"><i className="bi bi-folder-plus text-white"></i></button>
            </div>
            {project.projectMedia?.map((media, index) => (
              <div key={index} style={{ gap: ".25rem" }}>
                <button type="button" className="btn" onClick={() => deleteImage(id!,media, project)} 
                style={{position: 'relative'}}>
                  <i className="bi bi-bookmark-x-fill text-danger"></i>
                </button>
                {/\.(mp4|webm|ogg)(\?.*)?$/i.test(media) ? (
                  <video
                    controls
                    preload="metadata"
                    style={{
                      width: "auto",
                      height: "250px",
                      borderRadius: "6px",
                      marginBottom: "12px",
                    }}
                  >
                    <source src={media} />
                    Your browser does not support this video.
                  </video>
                ) : (
                  <img
                    src={media}
                    alt={project.projectName}
                    style={{
                      width: "auto",
                      height: "250px",
                      objectFit: "cover",
                      borderRadius: "6px",
                      marginBottom: "12px",
                    }}
                  />
                )}
              </div>
            ))}
          </div>

          {/* Languages */}
          <p className="clickable" onClick={() => handleClick("languages")}>
            <strong>Languages:</strong> {project.projectLanguages}
          </p>

          <div className="admin-project-url">
            <strong>Project URL:</strong>
            {project.projectLink ? (
              <a
                href={project.projectLink}
                target="_blank"
                rel="noopener noreferrer"
              >
                {project.projectLink}
              </a>
            ) : (
              <span>No URL added</span>
            )}
            <button
              type="button"
              className="btn btn-sm btn-outline-success"
              aria-label="Edit project URL"
              onClick={() => handleClick("projectLink")}
            >
              <i className="bi bi-pencil"></i>
            </button>
          </div>

          {/* Description */}
          <p
            className="clickable"
            onClick={() => handleClick("description")}
            style={{ marginTop: "12px" }}
          >
            {project.projectDescription}
          </p>

          {/* Highlights */}
          {project.projectHighlights && project.projectHighlights.length > 0 && (
            <div
              className="clickable"
              onClick={() => handleClick("highlights")}
              style={{ marginTop: "12px" }}
            >
              <h4>Highlights:</h4>
              <ul>
                {project.projectHighlights.map((highlight, index) => (
                  <li key={index}>{highlight}</li>
                ))}
              </ul>
            </div>
          )}
        </div>
      </div>
      </div>
    </>
  );
};

export default SingleProjectPage;