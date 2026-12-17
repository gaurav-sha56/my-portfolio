import React from "react";
import Image from "next/image";
import { EXPERIENCE_ITEMS } from "@/data/experience";

export function Experience() {
  return (
    <section id="experience">
      <h2>Work experience</h2>

      <div className="exp-media" data-clip-reveal>
        <div className="photo-frame">
          <Image
            src="/hands.png"
            alt="Hands typing code on a laptop keyboard"
            fill
            sizes="(max-width: 1060px) 100vw, 1060px"
            style={{ objectFit: "cover", objectPosition: "top" }}
          />
        </div>
      </div>

      <div className="timeline">
        {EXPERIENCE_ITEMS.map((item) => (
          <article
            key={item.id}
            data-reveal
            className={`timeline-item ${item.id === "kurio-client" ? "current" : ""}`}
          >
            <div className="timeline-type">{item.type}</div>
            <h3>{item.organization}</h3>
            <p className="timeline-role">{item.role}</p>
            {item.description && (
              <p className="timeline-desc">{item.description}</p>
            )}
          </article>
        ))}
      </div>
    </section>
  );
}
