import { render, screen } from "@testing-library/react";
import "@testing-library/jest-dom";
import { MemoryRouter } from "react-router-dom";
import { beforeEach, expect, test, vi } from "vitest";
import Home from "../Pages/Home";
import { getProjectsToFrontend } from "../utils/ProjectsData";

vi.mock("../utils/ProjectsData", () => ({
  getProjectsToFrontend: vi.fn(),
}));

beforeEach(() => {
  vi.mocked(getProjectsToFrontend).mockResolvedValue([
    {
      id: "project-one",
      projectName: "Featured demo",
      projectCategory: "web-development",
      projectMedia: ["https://example.com/featured-demo.jpg"],
    },
  ]);
});

test("renders a concise introduction and a featured project from the projects feed", async () => {
  render(
    <MemoryRouter>
      <Home />
    </MemoryRouter>,
  );

  expect(
    screen.getByRole("heading", { name: "Software Developer & Engineer" }),
  ).toBeInTheDocument();

  const projectLink = await screen.findByRole("link", {
    name: /Featured demo/,
  });

  expect(projectLink).toHaveAttribute("href", "/project-detail/project-one");
  expect(screen.getByAltText("Featured demo")).toHaveAttribute(
    "src",
    "https://example.com/featured-demo.jpg",
  );
});
