import React from "react";
import { SKILLS } from "@/data/portfolio";

export function Skills() {
  return (
    <section id="skills">
      <h2>Skills</h2>
      <div className="grid">
        {SKILLS.map((group) => (
          <div key={group.category} data-reveal>
            <h3>{group.category}</h3>
            <ul className="chips">
              {group.items.map((item) => (
                <li key={item}>{item}</li>
              ))}
            </ul>
          </div>
        ))}
      </div>
    </section>
  );
}
