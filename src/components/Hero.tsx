"use client";

import React, { useState } from "react";
import { PERSONAL_INFO } from "@/data/personal";

export function Hero() {
  const [imgFailed, setImgFailed] = useState(false);

  return (
    <header id="hero" className="hero">
      <svg className="big" viewBox="0 0 1000 285" aria-hidden="true">
        <defs>
          <linearGradient id="g" x1="0" y1="0" x2="0" y2="1">
            <stop offset=".45" stopColor="#d3121d" />
            <stop offset="1" stopColor="#3a0509" />
          </linearGradient>
        </defs>
        <text
          x="0"
          y="270"
          textLength="1000"
          lengthAdjust="spacingAndGlyphs"
          fontFamily="var(--font-anton), Impact, sans-serif"
          fontSize="300"
          fill="url(#g)"
        >
          PORTFOLIO
        </text>
      </svg>
      <div className="photo">
        {imgFailed ? (
          PERSONAL_INFO.monogram
        ) : (
          // eslint-disable-next-line @next/next/no-img-element
          <img
            src={PERSONAL_INFO.portraitPath}
            alt={PERSONAL_INFO.name}
            onError={() => setImgFailed(true)}
          />
        )}
      </div>
      <div className="intro w">
        <div className="hi">Hello, I’m</div>
        <h1>
          GAURAV
          <br />
          SHARMA
        </h1>
        <p className="role">{PERSONAL_INFO.role}</p>
        <p>{PERSONAL_INFO.heroHeadline}</p>
      </div>
    </header>
  );
}
