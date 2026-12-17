import React from "react";
import { PROCESS_STEPS } from "@/data/portfolio";
import { ProximityText } from "@/components/ProximityText";

export function Process() {
  return (
    <section id="process" className="white-section">
      <ProximityText
        text="How I work"
        as="h2"
        className="sec-heading"
        data-reveal
      />
      <ol className="process-grid">
        {PROCESS_STEPS.map((step) => (
          <li key={step.title} className="process-item" data-reveal>
            <h3 className="process-step-title">{step.title}</h3>
            <p className="body-copy process-step-desc">{step.description}</p>
          </li>
        ))}
      </ol>
    </section>
  );
}
