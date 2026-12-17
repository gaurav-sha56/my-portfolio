"use client";

import React, { useCallback, useEffect, useRef } from "react";

interface ProximityTextProps {
  text: string;
  as?: "h2" | "h3" | "p";
  className?: string;
  maxScale?: number;
  maxLift?: number;
  radius?: number;
  popColor?: string;
  "data-reveal"?: boolean;
}

export function ProximityText({
  text,
  as: Tag = "h2",
  className = "",
  maxScale = 1.3,
  maxLift = 6,
  radius = 150,
  popColor = "#d3121d",
  "data-reveal": dataReveal,
}: ProximityTextProps) {
  const containerRef = useRef<HTMLElement>(null);
  const charsRef = useRef<HTMLSpanElement[]>([]);
  const rafRef = useRef<number | null>(null);
  const canAnimateRef = useRef(false);

  useEffect(() => {
    const hoverCapable = window.matchMedia("(hover: hover)").matches;
    const reducedMotion = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;
    canAnimateRef.current = hoverCapable && !reducedMotion;

    return () => {
      if (rafRef.current !== null) {
        cancelAnimationFrame(rafRef.current);
      }
    };
  }, []);

  const handleMouseMove = useCallback(
    (e: React.MouseEvent<HTMLElement>) => {
      if (!canAnimateRef.current) return;
      const clientX = e.clientX;
      const clientY = e.clientY;

      if (rafRef.current !== null) {
        cancelAnimationFrame(rafRef.current);
      }

      rafRef.current = requestAnimationFrame(() => {
        charsRef.current.forEach((span) => {
          if (!span) return;
          const rect = span.getBoundingClientRect();
          const cx = rect.left + rect.width / 2;
          const cy = rect.top + rect.height / 2;
          const dist = Math.hypot(clientX - cx, clientY - cy);

          if (dist >= radius) {
            span.style.transform = "";
            span.style.color = "";
            return;
          }

          const linear = 1 - dist / radius;
          // Smooth bell-like falloff
          const influence = linear * linear * (3 - 2 * linear);
          const scale = 1 + (maxScale - 1) * influence;
          const lift = maxLift * influence;

          span.style.transform = `translateY(${-lift.toFixed(2)}px) scale(${scale.toFixed(3)})`;
          span.style.color = influence > 0.35 ? popColor : "";
        });
      });
    },
    [maxLift, maxScale, popColor, radius]
  );

  const handleMouseLeave = useCallback(() => {
    if (rafRef.current !== null) {
      cancelAnimationFrame(rafRef.current);
      rafRef.current = null;
    }
    charsRef.current.forEach((span) => {
      if (!span) return;
      span.style.transform = "";
      span.style.color = "";
    });
  }, []);

  const words = text.split(" ");
  let charCounter = 0;

  return (
    <Tag
      ref={containerRef as React.RefObject<never>}
      className={className}
      aria-label={text}
      data-reveal={dataReveal ? "" : undefined}
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
    >
      {words.map((word, wIdx) => (
        <React.Fragment key={`${word}-${wIdx}`}>
          <span className="prox-word" aria-hidden="true">
            {Array.from(word).map((ch) => {
              const idx = charCounter++;
              return (
                <span
                  key={idx}
                  ref={(el) => {
                    if (el) charsRef.current[idx] = el;
                  }}
                  className="prox-char"
                >
                  {ch}
                </span>
              );
            })}
          </span>
          {wIdx < words.length - 1 ? " " : null}
        </React.Fragment>
      ))}
    </Tag>
  );
}
