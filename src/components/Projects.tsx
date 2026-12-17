import React from "react";
import { PROJECTS } from "@/data/portfolio";

export function Projects() {
  return (
    <section id="work">
      <h2>Projects</h2>
      <ul>
        {PROJECTS.map((project) => (
          <li
            key={project.id}
            className="p"
            data-reveal
            data-buddy-react="project"
          >
            <div className="th" aria-hidden="true">
              {project.title}
            </div>
            <div>
              <h3>{project.title}</h3>
              <p>{project.description}</p>
              <small>{project.category}</small>
            </div>
            {project.liveUrl ? (
              <a
                href={project.liveUrl}
                target="_blank"
                rel="noopener noreferrer"
                data-buddy-react="button"
              >
                Visit site
              </a>
            ) : (
              <span />
            )}
          </li>
        ))}
      </ul>
    </section>
  );
}
