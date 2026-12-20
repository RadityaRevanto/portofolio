"use client";

import { useState } from "react";
import ProjectGrid from "./ProjectGrid";
import { projects, projectTypes } from "./data";

const filters = ["All", ...projectTypes] as const;

export default function ProjectCatalog() {
  const [filter, setFilter] = useState<(typeof filters)[number]>("All");
  const visible = projects.filter(
    (project) => filter === "All" || project.type === filter,
  );

  return (
    <>
      <h1>
        All projects<sup>({String(projects.length).padStart(2, "0")})</sup>
      </h1>
      <div
        className="project-filters"
        role="group"
        aria-label="Filter projects"
      >
        {filters.map((type) => (
          <button
            type="button"
            key={type}
            aria-pressed={filter === type}
            onClick={() => setFilter(type)}
          >
            {type}
          </button>
        ))}
      </div>
      <p className="sr-only" role="status">
        {visible.length} {visible.length === 1 ? "project" : "projects"} shown
      </p>
      {visible.length ? (
        <ProjectGrid key={filter} projects={visible} />
      ) : (
        <div className="empty-projects">
          <h2>No {filter.toLowerCase()} projects yet</h2>
          <button
            type="button"
            className="primary"
            onClick={() => setFilter("All")}
          >
            Show all projects
          </button>
        </div>
      )}
    </>
  );
}
