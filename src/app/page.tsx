import React from "react";
import Image from "next/image";
import { MotionController } from "@/components/MotionController";
import { Buddy } from "@/components/mascot/Buddy";
import { Nav } from "@/components/Nav";
import { Hero } from "@/components/Hero";
import { About } from "@/components/sections/About";
import { Experience } from "@/components/sections/Experience";
import { Projects } from "@/components/Projects";
import { Skills } from "@/components/Skills";
import { Process } from "@/components/Process";
import { Contact } from "@/components/sections/Contact";

export default function HomePage() {
  return (
    <MotionController>
      <Buddy />
      <Nav />
      <Hero />
      <About />
      <main className="w">
        <Experience />
        <Projects />
      </main>
      <div className="full-photo-band" data-clip-reveal>
        <div className="photo-frame">
          <Image
            src="/desk.png"
            alt="Developer workspace desk setup"
            fill
            sizes="100vw"
            style={{ objectFit: "cover", objectPosition: "top" }}
          />
        </div>
      </div>
      <div className="w">
        <Skills />
        <Process />
        <div className="full-photo-band" data-clip-reveal>
          <div className="photo-frame">
            <Image
              src="/headphone.png"
              alt="Over-ear headphones on a dark studio surface"
              fill
              sizes="(max-width: 1060px) 100vw, 1060px"
              style={{ objectFit: "cover", objectPosition: "top" }}
            />
          </div>
        </div>
      </div>
      <Contact />
    </MotionController>
  );
}
