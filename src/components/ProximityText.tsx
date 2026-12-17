"use client";

import React, { useCallback, useEffect, useRef } from "react";

interface ProximityTextProps {
  text: string;
  as?: "h1" | "h2" | "h3" | "p" | "div";
  className?: string;
  maxScale?: number;
  maxLift?: number;
  radius?: number;
  popColor?: string;
  grouped?: boolean;
  "data-reveal"?: boolean;
  "data-hero-part"?: boolean;
}

interface CachedChar {
  span: HTMLElement;
  cx: number;
  cy: number;
  radius: number;
  maxScale: number;
  maxLift: number;
  popColor: string;
}

function measureSpans(spans: Iterable<HTMLElement>): CachedChar[] {
  const cached: CachedChar[] = [];
  for (const span of spans) {
    if (!span) continue;
    const rect = span.getBoundingClientRect();
    cached.push({
      span,
      cx: rect.left + rect.width / 2,
      cy: rect.top + rect.height / 2,
      radius: Number(span.dataset.proxRadius || 150),
      maxScale: Number(span.dataset.proxScale || 1.3),
      maxLift: Number(span.dataset.proxLift || 6),
      popColor: span.dataset.proxColor || "#d3121d",
    });
  }
  return cached;
}

function applyProximity(
  cached: CachedChar[],
  clientX: number,
  clientY: number
) {
  for (let i = 0; i < cached.length; i++) {
    const item = cached[i];
    const dx = clientX - item.cx;
    const dy = clientY - item.cy;
    const distSq = dx * dx + dy * dy;
    const rSq = item.radius * item.radius;

    if (distSq >= rSq) {
      if (item.span.style.transform !== "") {
        item.span.style.transform = "";
        item.span.style.color = "";
      }
      continue;
    }

    const dist = Math.sqrt(distSq);
    const linear = 1 - dist / item.radius;
    const influence = linear * linear * (3 - 2 * linear);
    const scale = 1 + (item.maxScale - 1) * influence;
    const lift = item.maxLift * influence;

    item.span.style.transform = `translate3d(0, ${-lift.toFixed(1)}px, 0) scale(${scale.toFixed(3)})`;
    item.span.style.color = influence > 0.35 ? item.popColor : "";
  }
}

function resetCachedSpans(cached: CachedChar[]) {
  for (let i = 0; i < cached.length; i++) {
    const { span } = cached[i];
    span.style.transform = "";
    span.style.color = "";
  }
}

export function ProximityGroup({
  children,
  className = "",
  "data-hero-part": dataHeroPart,
}: {
  children: React.ReactNode;
  className?: string;
  "data-hero-part"?: boolean;
}) {
  const groupRef = useRef<HTMLDivElement>(null);
  const cachedRef = useRef<CachedChar[]>([]);
  const rafRef = useRef<number | null>(null);
  const canAnimateRef = useRef(false);

  useEffect(() => {
    const hoverCapable = window.matchMedia("(hover: hover)").matches;
    const reducedMotion = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;
    canAnimateRef.current = hoverCapable && !reducedMotion;

    const invalidate = () => {
      cachedRef.current = [];
    };
    window.addEventListener("scroll", invalidate, { passive: true });
    window.addEventListener("resize", invalidate, { passive: true });

    return () => {
      window.removeEventListener("scroll", invalidate);
      window.removeEventListener("resize", invalidate);
      if (rafRef.current !== null) cancelAnimationFrame(rafRef.current);
    };
  }, []);

  const handleMouseEnter = useCallback(() => {
    if (!canAnimateRef.current || !groupRef.current) return;
    groupRef.current.classList.add("prox-active");
    const spans = groupRef.current.querySelectorAll<HTMLElement>(".prox-char");
    cachedRef.current = measureSpans(spans);
  }, []);

  const handleMouseMove = useCallback((e: React.MouseEvent<HTMLDivElement>) => {
    if (!canAnimateRef.current || !groupRef.current) return;
    const { clientX, clientY } = e;

    if (cachedRef.current.length === 0) {
      const spans =
        groupRef.current.querySelectorAll<HTMLElement>(".prox-char");
      cachedRef.current = measureSpans(spans);
    }

    if (rafRef.current !== null) return;
    rafRef.current = requestAnimationFrame(() => {
      rafRef.current = null;
      applyProximity(cachedRef.current, clientX, clientY);
    });
  }, []);

  const handleMouseLeave = useCallback(() => {
    if (rafRef.current !== null) {
      cancelAnimationFrame(rafRef.current);
      rafRef.current = null;
    }
    groupRef.current?.classList.remove("prox-active");
    resetCachedSpans(cachedRef.current);
  }, []);

  return (
    <div
      ref={groupRef}
      className={className}
      data-hero-part={dataHeroPart ? "" : undefined}
      onMouseEnter={handleMouseEnter}
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
    >
      {children}
    </div>
  );
}

export function ProximityText({
  text,
  as: Tag = "h2",
  className = "",
  maxScale = 1.3,
  maxLift = 6,
  radius = 150,
  popColor = "#d3121d",
  grouped = false,
  "data-reveal": dataReveal,
  "data-hero-part": dataHeroPart,
}: ProximityTextProps) {
  const containerRef = useRef<HTMLElement>(null);
  const charsRef = useRef<HTMLSpanElement[]>([]);
  const cachedRef = useRef<CachedChar[]>([]);
  const rafRef = useRef<number | null>(null);
  const canAnimateRef = useRef(false);

  useEffect(() => {
    if (grouped) return;
    const hoverCapable = window.matchMedia("(hover: hover)").matches;
    const reducedMotion = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;
    canAnimateRef.current = hoverCapable && !reducedMotion;

    const invalidate = () => {
      cachedRef.current = [];
    };
    window.addEventListener("scroll", invalidate, { passive: true });
    window.addEventListener("resize", invalidate, { passive: true });

    return () => {
      window.removeEventListener("scroll", invalidate);
      window.removeEventListener("resize", invalidate);
      if (rafRef.current !== null) {
        cancelAnimationFrame(rafRef.current);
      }
    };
  }, [grouped]);

  const handleMouseEnter = useCallback(() => {
    if (grouped || !canAnimateRef.current || !containerRef.current) return;
    containerRef.current.classList.add("prox-active");
    cachedRef.current = measureSpans(charsRef.current);
  }, [grouped]);

  const handleMouseMove = useCallback(
    (e: React.MouseEvent<HTMLElement>) => {
      if (grouped || !canAnimateRef.current) return;
      const { clientX, clientY } = e;

      if (cachedRef.current.length === 0) {
        cachedRef.current = measureSpans(charsRef.current);
      }

      if (rafRef.current !== null) return;
      rafRef.current = requestAnimationFrame(() => {
        rafRef.current = null;
        applyProximity(cachedRef.current, clientX, clientY);
      });
    },
    [grouped]
  );

  const handleMouseLeave = useCallback(() => {
    if (grouped) return;
    if (rafRef.current !== null) {
      cancelAnimationFrame(rafRef.current);
      rafRef.current = null;
    }
    containerRef.current?.classList.remove("prox-active");
    resetCachedSpans(cachedRef.current);
  }, [grouped]);

  const lines = text.split("\n");
  let charCounter = 0;

  return (
    <Tag
      ref={containerRef as React.RefObject<never>}
      className={className}
      aria-label={text.replace(/\n/g, " ")}
      data-reveal={dataReveal ? "" : undefined}
      data-hero-part={dataHeroPart ? "" : undefined}
      onMouseEnter={grouped ? undefined : handleMouseEnter}
      onMouseMove={grouped ? undefined : handleMouseMove}
      onMouseLeave={grouped ? undefined : handleMouseLeave}
    >
      {lines.map((line, lineIdx) => {
        const words = line.split(" ");
        return (
          <React.Fragment key={`line-${lineIdx}`}>
            {words.map((word, wIdx) => (
              <React.Fragment key={`${word}-${lineIdx}-${wIdx}`}>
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
                        data-prox-scale={maxScale}
                        data-prox-lift={maxLift}
                        data-prox-radius={radius}
                        data-prox-color={popColor}
                      >
                        {ch}
                      </span>
                    );
                  })}
                </span>
                {wIdx < words.length - 1 ? " " : null}
              </React.Fragment>
            ))}
            {lineIdx < lines.length - 1 ? <br /> : null}
          </React.Fragment>
        );
      })}
    </Tag>
  );
}
