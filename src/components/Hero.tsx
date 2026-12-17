"use client";

import React, { useState } from "react";
import { PERSONAL_INFO } from "@/data/personal";
import { ProximityGroup, ProximityText } from "@/components/ProximityText";

const PORTFOLIO_LETTERS = [
  { char: "P", x: 0, width: 118 },
  { char: "O", x: 120, width: 124 },
  { char: "R", x: 246, width: 118 },
  { char: "T", x: 366, width: 108 },
  { char: "F", x: 476, width: 104 },
  { char: "O", x: 582, width: 124 },
  { char: "L", x: 708, width: 100 },
  { char: "I", x: 810, width: 56 },
  { char: "O", x: 868, width: 132 },
] as const;

export function Hero() {
  const [imgFailed, setImgFailed] = useState(false);

  return (
    <header id="hero" className="hero">
      <svg className="big" viewBox="0 0 1000 285" aria-hidden="true">
        <defs>
          <linearGradient
            id="g"
            x1="0"
            y1="0"
            x2="0"
            y2="285"
            gradientUnits="userSpaceOnUse"
          >
            <stop offset=".45" stopColor="#d3121d" />
            <stop offset="1" stopColor="#3a0509" />
          </linearGradient>
        </defs>
        {PORTFOLIO_LETTERS.map((item, idx) => (
          <text
            key={`${item.char}-${idx}`}
            data-hero-letter
            x={item.x}
            y="270"
            textLength={item.width}
            lengthAdjust="spacingAndGlyphs"
            fontFamily="var(--font-anton), Impact, sans-serif"
            fontSize="300"
            fill="url(#g)"
          >
            {item.char}
          </text>
        ))}
      </svg>
      <div className="photo" data-hero-photo>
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
        <ProximityGroup className="hero-greeting" data-hero-part>
          <ProximityText
            text="Hello, I’m"
            as="div"
            className="hi"
            maxScale={1.25}
            maxLift={5}
            radius={150}
            grouped
          />
          <ProximityText
            text={"GAURAV\nSHARMA"}
            as="h1"
            maxScale={1.3}
            maxLift={6}
            radius={150}
            grouped
          />
        </ProximityGroup>
        <ProximityText
          text={PERSONAL_INFO.role}
          as="p"
          className="role"
          maxScale={1.15}
          maxLift={2.5}
          radius={85}
          popColor="#f3eeee"
          data-hero-part
        />
        <ProximityText
          text={PERSONAL_INFO.heroHeadline}
          as="p"
          maxScale={1.15}
          maxLift={2.5}
          radius={85}
          data-hero-part
        />
      </div>
    </header>
  );
}
