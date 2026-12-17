import React from "react";
import Image from "next/image";
import { PERSONAL_INFO } from "@/data/personal";

export function About() {
  return (
    <section id="about" className="about-band">
      <div className="w">
        <div className="about">
          <div data-reveal>
            <h2>About me</h2>
            {PERSONAL_INFO.aboutParagraphs.map((para) => (
              <p key={para}>{para}</p>
            ))}
          </div>

          <dl data-reveal>
            {PERSONAL_INFO.aboutHighlights.map((item) => (
              <div key={item.label}>
                <dt>{item.label}</dt>
                <dd>{item.detail}</dd>
              </div>
            ))}
          </dl>
        </div>

        <div className="about-media" data-clip-reveal>
          <div className="photo-frame">
            <Image
              src="/notebook.png"
              alt="Open engineering notebook on a dark desk"
              fill
              sizes="(max-width: 1060px) 100vw, 1060px"
              style={{ objectFit: "cover", objectPosition: "top" }}
            />
          </div>
        </div>
      </div>
    </section>
  );
}
