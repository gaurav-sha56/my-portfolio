import React from "react";
import { MotionController } from "@/components/MotionController";
import { Buddy } from "@/components/mascot/Buddy";
import { Nav } from "@/components/Nav";
import { Hero } from "@/components/Hero";
import { About } from "@/components/sections/About";
import { Projects } from "@/components/Projects";
import { Experience } from "@/components/sections/Experience";
import { Process } from "@/components/Process";
import { Skills } from "@/components/Skills";
import { Contact } from "@/components/sections/Contact";

export default function HomePage() {
  return (
    <MotionController>
      <Buddy />
      <Nav />
      <Hero />
      <main>
        <About />
        <Projects />
        <Experience />
        <Process />
        <Skills />
      </main>
      <Contact />
    </MotionController>
  );
}
