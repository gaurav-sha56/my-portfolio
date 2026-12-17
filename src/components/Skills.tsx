import React from "react";
import Image from "next/image";
import { SKILLS } from "@/data/portfolio";
import { ProximityText } from "@/components/ProximityText";

export function Skills() {
  return (
    <section id="skills" className="image-section skills-section">
      <div className="bg-media">
        <Image
          src="/desk.png"
          alt="Dual-screen coding setup with a red desk lamp and mechanical keyboard"
          fill
          sizes="100vw"
          className="bg-img"
          data-bg-zoom
          style={{ objectFit: "cover", objectPosition: "42% 45%" }}
        />
      </div>
      <div className="bg-overlay" aria-hidden="true" />

      <div className="image-content skills-content">
        <ProximityText
          text="Skills"
          as="h2"
          className="sec-heading"
          data-reveal
        />
        <div className="skills-lines">
          {SKILLS.map((group) => (
            <p key={group.category} className="skill-line" data-reveal>
              <span className="skill-cat">{group.category}</span>
              <span className="skill-items">{group.items}</span>
            </p>
          ))}
        </div>
      </div>
    </section>
  );
}
