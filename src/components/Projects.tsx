import React from "react";
import { PROJECTS } from "@/data/portfolio";
import { ProximityText } from "@/components/ProximityText";

export function Projects() {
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
              {project.linkUrl ? (
                <a
                  href={project.linkUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="project-link"
                  data-buddy-react="button"
                >
                  {project.linkLabel ?? "Visit site"}
                </a>
              ) : null}
            </div>
          </li>
        ))}
      </ul>
    </section>
  );
}
