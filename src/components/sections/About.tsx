import React from "react";
import Image from "next/image";
import { PERSONAL_INFO } from "@/data/personal";
import { ProximityText } from "@/components/ProximityText";

function renderWithKurioLink(text: string) {
  const target = "Kurio & Co.";
  if (!text.includes(target)) return text;

  const parts = text.split(target);
  return parts.map((part, idx) => (
    <React.Fragment key={idx}>
      {part}
      {idx < parts.length - 1 && (
        <a
          href="https://kurioandco.in"
          target="_blank"
          rel="noopener noreferrer"
          className="about-kurio-link"
          data-buddy-react="button"
        >
          {target}
        </a>
      )}
    </React.Fragment>
  ));
}

export function About() {
  return (
    <section id="about" className="image-section about-section">
      <div className="bg-media">
        <Image
          src="/notebook.png"
          alt="Hand-drawn system architecture diagrams in an open notebook beside coffee on a dark desk"
          fill
          sizes="100vw"
          className="bg-img"
          data-bg-zoom
          style={{ objectFit: "cover", objectPosition: "32% 45%" }}
        />
      </div>
      <div className="bg-overlay" aria-hidden="true" />

      <div className="image-content about-content">
        <ProximityText
          text="About"
          as="h2"
          className="sec-heading"
          data-reveal
        />
        <p className="about-lead" data-reveal>
          {renderWithKurioLink(PERSONAL_INFO.aboutLead)}
        </p>
        {PERSONAL_INFO.aboutParagraphs.map((para) => (
          <p key={para} className="body-copy about-body" data-reveal>
            {renderWithKurioLink(para)}
          </p>
        ))}
        <div className="body-copy about-meta" data-reveal>
          <p>{PERSONAL_INFO.aboutEducation}</p>
        </div>
      </div>
    </section>
  );
}
