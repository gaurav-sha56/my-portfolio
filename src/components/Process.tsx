import React from "react";
import { PROCESS_STEPS } from "@/data/portfolio";

export function Process() {
  return (
    <section id="process">
      <h2>How I work</h2>
      <ol className="process-list">
        {PROCESS_STEPS.map((item) => (
          <li key={item.title} data-reveal>
            <h3>{item.title}</h3>
            <p>{item.description}</p>
          </li>
        ))}
      </ol>
    </section>
  );
}
