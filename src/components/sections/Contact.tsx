import React from "react";
import { PERSONAL_INFO } from "@/data/personal";

export function Contact() {
  return (
    <footer id="contact">
      <div className="w" data-reveal>
        <h2 style={{ margin: 0 }}>Let’s work together</h2>
        <p className="contact-copy">
          Have an internship or a project in mind? Let’s talk.
        </p>
        <a
          className="btn"
          href={PERSONAL_INFO.githubUrl}
          target="_blank"
          rel="noopener noreferrer"
          data-buddy-react="button"
        >
          GitHub
        </a>
      </div>
    </footer>
  );
}
