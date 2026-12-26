"use client";

import { Fragment, useState } from "react";
import { portfolioData } from "../data/portfolio";
import ProjectDialog from "./ProjectDialog";
import SectionHead from "./SectionHead";

export type Project = (typeof portfolioData.projects)[number];

const PROJECTS_PER_PAGE = 3;
const projects = portfolioData.projects;
const categories = ["All", ...new Set(projects.map((p) => p.category))];

function Artwork({ project }: { project: Project }) {
  if (project.showcase === "none") return null;
  return (
    <div className="project-art" aria-hidden="true">
      {project.covers.map((src) => (
        // eslint-disable-next-line @next/next/no-img-element
        <img key={src} src={src} alt="" loading="lazy" />
      ))}
    </div>
  );
}

export default function Projects() {
  const [selected, setSelected] = useState<Project | null>(null);
  const [category, setCategory] = useState("All");
  const [page, setPage] = useState(1);

  const filtered =
    category === "All"
      ? projects
      : projects.filter((p) => p.category === category);
  const totalPages = Math.ceil(filtered.length / PROJECTS_PER_PAGE);
  const start = (page - 1) * PROJECTS_PER_PAGE;
  const visible = filtered.slice(start, start + PROJECTS_PER_PAGE);

  const goToPage = (next: number) => {
    setPage(next);
    document.getElementById("project")?.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <section id="project" className="sec">
      <div className="wrap">
        <SectionHead
          title="Featured projects"
          intro="A showcase of full-stack web applications, mobile apps, and modern UI solutions."
        />

        {categories.length > 2 && (
          <div
            className="filters"
            role="group"
            aria-label="Filter projects by category"
          >
            {categories.map((c) => (
              <button
                key={c}
                type="button"
                aria-pressed={c === category}
                onClick={() => {
                  setCategory(c);
                  setPage(1);
                }}
              >
                {c}
              </button>
            ))}
          </div>
        )}

        <div className="projects">
          {visible.map((p) => (
            <article
              key={p.title}
              className={`project-panel project-${p.showcase}`}
            >
              <div className="project-text">
                <div className="project-id">
                  {p.logo ? (
                    // eslint-disable-next-line @next/next/no-img-element
                    <img src={p.logo} alt="" loading="lazy" />
                  ) : (
                    <i className={`bi ${p.icon}`} aria-hidden="true"></i>
                  )}
                  <span>{p.category}</span>
                </div>
                <h3>
                  {/* Keep hyphenated words such as "e-Commerce" on one line */}
                  {p.title.split(" ").map((word, i) => (
                    <Fragment key={i}>
                      {i > 0 && " "}
                      <span>{word}</span>
                    </Fragment>
                  ))}
                </h3>
                <p>{p.description}</p>
                <p className="stack">{p.technologies.join(", ")}</p>
                <div className="actions">
                  <button
                    type="button"
                    className="btn btn-solid"
                    onClick={() => setSelected(p)}
                    aria-label={`View details of ${p.title}`}
                  >
                    View details
                  </button>
                  {p.view && p.view !== "#" && (
                    <a
                      className="btn"
                      href={p.view}
                      target="_blank"
                      rel="noopener noreferrer"
                    >
                      Live site
                      <i className="bi bi-arrow-up-right" aria-hidden="true"></i>
                    </a>
                  )}
                  {p.github && (
                    <a
                      className="btn"
                      href={p.github}
                      target="_blank"
                      rel="noopener noreferrer"
                    >
                      GitHub
                      <i className="bi bi-arrow-up-right" aria-hidden="true"></i>
                    </a>
                  )}
                </div>
              </div>
              <Artwork project={p} />
            </article>
          ))}
        </div>

        {totalPages > 1 && (
          <nav className="pager" aria-label="Projects pagination">
            <button
              type="button"
              className="btn"
              disabled={page === 1}
              onClick={() => goToPage(page - 1)}
            >
              Previous
            </button>
            <span>
              Page {page} of {totalPages}
            </span>
            <button
              type="button"
              className="btn"
              disabled={page === totalPages}
              onClick={() => goToPage(page + 1)}
            >
              Next
            </button>
          </nav>
        )}
      </div>

      {selected && (
        <ProjectDialog project={selected} onClose={() => setSelected(null)} />
      )}
    </section>
  );
}
