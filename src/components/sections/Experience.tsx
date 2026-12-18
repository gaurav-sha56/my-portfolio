import React from "react";
import Image from "next/image";
import { EXPERIENCE_ITEMS } from "@/data/experience";
import { ProximityText } from "@/components/ProximityText";

export function Experience() {
  return (
    <section id="experience" className="image-section experience-section">
      <div className="bg-media">
        <Image
          src="/hands.png"
          alt="Hands typing on a black mechanical keyboard"
          fill
          sizes="100vw"
          className="bg-img"
          data-bg-zoom
          style={{ objectFit: "cover", objectPosition: "45% 40%" }}
        />
      </div>
      <div className="bg-overlay" aria-hidden="true" />

      <div className="image-content experience-content">
        <ProximityText
          text="Experience"
          as="h2"
          className="sec-heading"
          data-reveal
        />
        <div className="exp-entries">
          {EXPERIENCE_ITEMS.map((item) => (
            <div key={item.id} className="exp-entry" data-reveal>
              <h3 className="exp-name">{item.organization}</h3>
              <p className="body-copy exp-role">{item.role}</p>
              {item.description ? (
                <p className="body-copy exp-desc">{item.description}</p>
              ) : null}
              {item.linkUrl ? (
                <a
                  href={item.linkUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="exp-link"
                  data-buddy-react="button"
                >
                  Visit site
                </a>
              ) : null}
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
