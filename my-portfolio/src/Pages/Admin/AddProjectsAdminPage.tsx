import React, { useState } from "react";
import supabase from "../../supabase"; // centralized client
import { v4 as uuid } from "uuid";
import Form, { FormField } from "../../components/Form";
import { collection, addDoc } from "firebase/firestore";
import { db } from "./../../firebase";
import { useNavigate } from "react-router-dom";

const AddProjectsAdminPage: React.FC = () => {
  const navigate = useNavigate();
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitError, setSubmitError] = useState("");

  const fields: FormField[] = [
    {
      name: "projectCategory",
      label: "Project Category",
      type: "select",
      options: [
        { value: "ai-automation", label: "AI Automation" },
        { value: "web-development", label: "Web Development" },
        { value: "mobile-development", label: "Mobile Development" },
        { value: "mechanical-design", label: "Mechanical Design" },
        { value: "academic", label: "Academic" },
        { value: "design", label: "Design" },
      ],
      required: true,
    },
    {
      name: "projectName",
      label: "Project Name",
      type: "text",
      placeholder: "Enter Full Name",
      required: true,
    },
    {
      name: "projectLanguages",
      label: "Project Languages",
      type: "text",
      placeholder: "Enter Project Languages",
      required: true,
    },
    {
      name: "projectStatus",
      label: "Project Status",
      type: "select",
      options: [
        { value: "completed", label: "Completed" },
        { value: "in-progress", label: "In Progress" },
        { value: "on-hold", label: "On Hold" },
      ],
      required: true,
    },
    {
      name: "projectLink",
      label: "Project Link",
      type: "text",
      placeholder: "Enter Project Link",
      required: false,
    },
    {
      name: "projectMedia",
      label: "Project Image or Video",
      type: "file",
      required: true,
    },
    {
      name: "projectHighlights",
      label: "Project Highlights",
      type: "bullets",
      placeholder: "Enter project highlights",
      required: false,
    },
    {
      name: "projectDescription",
      label: "Project Description",
      type: "textarea",
      placeholder: "Enter Project Description",
      required: true,
    },
  ];
  const handleSubmit = async (
    values: Record<string, any>,
    selectedFiles: File[],
    highlights: string[],
  ) => {
    const uploadedPaths: string[] = [];
    try {
      setIsSubmitting(true);
      setSubmitError("");
      const {
        data: { user },
        error: authError,
      } = await supabase.auth.getUser();
      if (authError || !user) {
        throw new Error("Sign in again before uploading project media.");
      }
      if (selectedFiles.length === 0) {
        throw new Error("Select at least one image or video to upload.");
      }

      const validUrls: string[] = [];

      for (const file of selectedFiles) {
        const safeName =
          file.name.replace(/\s+/g, "_").replace(/[^\w.-]/g, "") ||
          "project-media";
        const fileName = `${uuid()}-${safeName}`;
        const { error: uploadError } = await supabase.storage
          .from("projects-images")
          .upload(fileName, file, { contentType: file.type });

        if (uploadError) {
          throw new Error(`Could not upload ${file.name}: ${uploadError.message}`);
        }

        uploadedPaths.push(fileName);
        const { data } = supabase.storage
          .from("projects-images")
          .getPublicUrl(fileName);
        validUrls.push(data.publicUrl);
      }

      await addDoc(collection(db, "projects"), {
        ...values,
        projectMedia: validUrls,
        projectHighlights: highlights,
        createdAt: new Date(),
      });

      navigate("/admin/projects");
    } catch (error) {
      console.error("Error adding project:", error);
      if (uploadedPaths.length > 0) {
        try {
          const { error: cleanupError } = await supabase.storage
            .from("projects-images")
            .remove(uploadedPaths);
          if (cleanupError) {
            console.error(
              "Could not clean up project media after save failure:",
              cleanupError,
            );
          }
        } catch (cleanupError) {
          console.error(
            "Could not clean up project media after save failure:",
            cleanupError,
          );
        }
      }
      setSubmitError(
        error instanceof Error
          ? error.message
          : "Could not save this project. Please try again.",
      );
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <div className="container mt-5">
      <div className="card mb-4">
        <div className="card-header">
          <h1 className="mb-4">Projects Management</h1>
          <i className="fas fa-plus"></i> Add New Project
        </div>
        <div className="card-body">
          {submitError && (
            <div className="alert alert-danger" role="alert">
              {submitError}
            </div>
          )}
          <Form
            fields={fields}
            onSubmit={handleSubmit}
            submitLabel="Add New Project"
            isSubmitting={isSubmitting}
          />
        </div>
      </div>
    </div>
  );
};

export default AddProjectsAdminPage;
