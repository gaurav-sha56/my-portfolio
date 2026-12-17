import React from "react";
import Image from "next/image";
import { PERSONAL_INFO } from "@/data/personal";
import { ProximityText } from "@/components/ProximityText";

export function Contact() {
  return (
    <footer id="contact" className="image-section contact-section">
      <div className="bg-media">
        <Image
          src="/headphone.png"
          alt="Over-ear headphones and a mug on a dark windowsill looking out at city lights"
          fill
          sizes="100vw"
          className="bg-img"
          data-bg-zoom
          style={{ objectFit: "cover", objectPosition: "42% 55%" }}
        />
      </div>
      <div className="bg-overlay" aria-hidden="true" />

      <div className="image-content contact-content">
        <ProximityText
          text="Let’s work together"
          as="h2"
          className="sec-heading"
          data-reveal
        />
        <div className="contact-actions" data-reveal>
          <a
            href={`mailto:${PERSONAL_INFO.email}`}
            className="primary-btn"
            data-buddy-react="button"
          >
            {PERSONAL_INFO.email}
          </a>
          <a
            href={PERSONAL_INFO.linkedinUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="contact-link"
            data-buddy-react="button"
          >
            LinkedIn
          </a>
          <a
            href={PERSONAL_INFO.githubUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="contact-link"
            data-buddy-react="button"
          >
            GitHub
          </a>
          <a
            href={PERSONAL_INFO.resumePath}
            download="Gaurav-Sharma-Resume.pdf"
            className="contact-link"
            data-buddy-react="button"
          >
            Resume
          </a>
        </div>
      </div>
    </footer>
  );
}
