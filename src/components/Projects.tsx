"use client";

import React, { useEffect, useRef, useState } from "react";
import { ExternalLink, X } from "lucide-react";
import { PROJECTS, type ProjectItem } from "@/data/portfolio";
import { ProximityText } from "@/components/ProximityText";

interface LenisLike {
  stop?: () => void;
  start?: () => void;
}

export function Projects() {
  const [selectedProject, setSelectedProject] = useState<ProjectItem | null>(
    null
  );
  const closeBtnRef = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    if (!selectedProject) return;

    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";

    const win = window as unknown as { lenis?: LenisLike };
    win.lenis?.stop?.();

    closeBtnRef.current?.focus();

    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        setSelectedProject(null);
      }
    };

    window.addEventListener("keydown", onKeyDown);

    return () => {
      window.removeEventListener("keydown", onKeyDown);
      document.body.style.overflow = prevOverflow;
      win.lenis?.start?.();
    };
  }, [selectedProject]);

  const handleRowKeyDown = (
    e: React.KeyboardEvent<HTMLLIElement>,
    project: ProjectItem
  ) => {
    if (e.key === "Enter" || e.key === " ") {
      e.preventDefault();
      setSelectedProject(project);
    }
  };

  return (
    <section id="work" className="white-section projects-section">
      <ProximityText
        text="Projects"
        as="h2"
        className="sec-heading projects-heading"
        data-reveal
      />
      <ul className="projects-list">
        {PROJECTS.map((project) => (
          <li
            key={project.id}
            className="project-row"
            data-project-row
            data-project-id={project.id}
            tabIndex={0}
            role="button"
            aria-label={`Open case study for ${project.title}`}
            onClick={() => setSelectedProject(project)}
            onKeyDown={(e) => handleRowKeyDown(e, project)}
          >
            <ProximityText
              text={project.title}
              as="h3"
              className="project-title"
              maxScale={1.3}
              maxLift={6}
              radius={140}
              popColor="#ffffff"
            />

            <div className="project-details">
              <p className="body-copy project-hook">{project.hook}</p>
              <ProximityText
                text={project.description}
                as="p"
                className="body-copy project-desc"
                maxScale={1.15}
                maxLift={2.5}
                radius={85}
                popColor="#ffffff"
              />
              <p className="body-copy project-tech">{project.tech}</p>
              <div className="project-row-actions">
                <span className="project-case-cue">View case study →</span>
                {project.linkUrl ? (
                  <a
                    href={project.linkUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="project-link"
                    data-buddy-react="button"
                    onClick={(e) => e.stopPropagation()}
                  >
                    {project.linkLabel ?? "Visit site"}
                  </a>
                ) : null}
              </div>
            </div>
          </li>
        ))}
      </ul>

      {selectedProject ? (
        <div
          className="case-drawer-backdrop"
          onClick={() => setSelectedProject(null)}
          role="presentation"
        >
          <aside
            className="case-drawer-panel"
            role="dialog"
            aria-modal="true"
            aria-labelledby="case-drawer-title"
            data-lenis-prevent
            onClick={(e) => e.stopPropagation()}
          >
            <div className="case-drawer-header">
              <div>
                <h3 id="case-drawer-title" className="case-drawer-title">
                  {selectedProject.title}
                </h3>
                <p className="case-drawer-hook">{selectedProject.hook}</p>
              </div>
              <button
                ref={closeBtnRef}
                type="button"
                className="case-drawer-close"
                aria-label="Close case study"
                onClick={() => setSelectedProject(null)}
                data-buddy-react="button"
              >
                <X size={20} />
              </button>
            </div>

            <div className="case-drawer-body">
              <div className="case-drawer-block">
                <h4 className="case-drawer-label">The Problem</h4>
                <p className="body-copy case-drawer-text">
                  {selectedProject.caseStudy.problem}
                </p>
              </div>

              <div className="case-drawer-block">
                <h4 className="case-drawer-label">Architecture &amp; Stack</h4>
                <ul className="case-drawer-bullets">
                  {selectedProject.caseStudy.architecture.map((bullet) => (
                    <li key={bullet} className="body-copy case-drawer-bullet">
                      {bullet}
                    </li>
                  ))}
                </ul>
                <div className="case-drawer-tags">
                  {selectedProject.caseStudy.tags.map((tag) => (
                    <span key={tag} className="case-drawer-tag">
                      {tag}
                    </span>
                  ))}
                </div>
              </div>
            </div>

            <div className="case-drawer-actions">
              {selectedProject.caseStudy.liveUrl ? (
                <a
                  href={selectedProject.caseStudy.liveUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="primary-btn case-drawer-btn"
                  data-buddy-react="button"
                >
                  <ExternalLink size={16} aria-hidden="true" />
                  <span>Live Demo</span>
                </a>
              ) : null}
              {selectedProject.caseStudy.githubUrl ? (
                <a
                  href={selectedProject.caseStudy.githubUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="case-drawer-secondary-btn"
                  data-buddy-react="button"
                >
                  <svg
                    width="16"
                    height="16"
                    viewBox="0 0 24 24"
                    fill="currentColor"
                    aria-hidden="true"
                  >
                    <path d="M12 0C5.37 0 0 5.37 0 12c0 5.31 3.435 9.795 8.205 11.385.6.105.825-.255.825-.57 0-.285-.015-1.23-.015-2.235-3.015.555-3.795-.735-4.035-1.41-.135-.345-.72-1.41-1.23-1.695-.42-.225-1.02-.78-.015-.795.945-.015 1.62.87 1.845 1.23 1.08 1.815 2.805 1.305 3.495.99.105-.78.42-1.305.765-1.605-2.67-.3-5.46-1.335-5.46-5.925 0-1.305.465-2.385 1.23-3.225-.12-.3-.54-1.53.12-3.18 0 0 1.005-.315 3.3 1.23.96-.27 1.98-.405 3-.405s2.04.135 3 .405c2.295-1.56 3.3-1.23 3.3-1.23.66 1.65.24 2.88.12 3.18.765.84 1.23 1.905 1.23 3.225 0 4.605-2.805 5.625-5.475 5.925.435.375.81 1.095.81 2.22 0 1.605-.015 2.895-.015 3.3 0 .315.225.69.825.57A12.02 12.02 0 0 0 24 12c0-6.63-5.37-12-12-12z" />
                  </svg>
                  <span>GitHub Repo</span>
                </a>
              ) : null}
            </div>
          </aside>
        </div>
      ) : null}
    </section>
  );
}
