"use client";

import React, { useEffect, useRef, useState, useSyncExternalStore } from "react";
import gsap from "gsap";
import {
  BuddyCreature,
  type BuddyMood,
} from "@/components/mascot/BuddyExpressions";

const SECTION_MOOD_MAP: Record<string, BuddyMood> = {
  hero: "welcome",
  about: "curious",
  "currently-building": "interested",
  work: "interested",
  experience: "thoughtful",
  contact: "excited",
};

function subscribeToBuddyCapability(callback: () => void) {
  const mqMotion = window.matchMedia("(prefers-reduced-motion: reduce)");
  const mqPointer = window.matchMedia("(pointer: coarse)");
  mqMotion.addEventListener("change", callback);
  mqPointer.addEventListener("change", callback);
  return () => {
    mqMotion.removeEventListener("change", callback);
    mqPointer.removeEventListener("change", callback);
  };
}

function getBuddyCapabilitySnapshot() {
  const isTouch =
    window.matchMedia("(pointer: coarse)").matches ||
    window.matchMedia("(hover: none)").matches;
  const reducedMotion = window.matchMedia(
    "(prefers-reduced-motion: reduce)"
  ).matches;
  return !isTouch && !reducedMotion;
}

export function Buddy() {
  const containerRef = useRef<HTMLDivElement>(null);
  const innerRef = useRef<HTMLDivElement>(null);
  const posRef = useRef({ x: 80, y: 120 });

  const enabled = useSyncExternalStore(
    subscribeToBuddyCapability,
    getBuddyCapabilitySnapshot,
    () => false
  );
  const [visible, setVisible] = useState(false);
  const [mood, setMood] = useState<BuddyMood>("welcome");
  const [pupilOffset, setPupilOffset] = useState({ x: 0, y: 0 });
  const [isBlinking, setIsBlinking] = useState(false);
  const [isHoverReacting, setIsHoverReacting] = useState(false);

  // Cursor following with GSAP quickTo + eye tracking + hover reactions
  useEffect(() => {
    if (!enabled || !containerRef.current || !innerRef.current) return;

    const el = containerRef.current;
    const inner = innerRef.current;

    const xTo = gsap.quickTo(el, "x", { duration: 0.45, ease: "power3.out" });
    const yTo = gsap.quickTo(el, "y", { duration: 0.45, ease: "power3.out" });

    // Gentle idle bob
    const idleTween = gsap.to(inner, {
      y: -4,
      duration: 1.8,
      repeat: -1,
      yoyo: true,
      ease: "sine.inOut",
    });

    const handleMouseMove = (e: MouseEvent) => {
      if (!visible) setVisible(true);

      // Comfortable offset so buddy never covers the cursor or clickable targets
      const targetX = Math.min(
        window.innerWidth - 60,
        Math.max(12, e.clientX + 28)
      );
      const targetY = Math.min(
        window.innerHeight - 64,
        Math.max(12, e.clientY + 26)
      );

      posRef.current = { x: targetX, y: targetY };
      xTo(targetX);
      yTo(targetY);

      // Eye direction toward cursor
      const dx = e.clientX - (targetX + 22);
      const dy = e.clientY - (targetY + 24);
      const dist = Math.hypot(dx, dy) || 1;
      const maxOffset = 1.4;
      setPupilOffset({
        x: (dx / dist) * maxOffset,
        y: (dy / dist) * maxOffset,
      });
    };

    const handleMouseOver = (e: MouseEvent) => {
      const target = e.target as HTMLElement | null;
      const trigger = target?.closest("[data-buddy-react]");
      if (trigger) {
        setIsHoverReacting(true);
        gsap.fromTo(
          inner,
          { scale: 1 },
          {
            scale: 1.12,
            duration: 0.18,
            yoyo: true,
            repeat: 1,
            ease: "power2.out",
          }
        );
      }
    };

    const handleMouseOut = (e: MouseEvent) => {
      const target = e.target as HTMLElement | null;
      if (target?.closest("[data-buddy-react]")) {
        setIsHoverReacting(false);
      }
    };

    const handleMouseLeave = () => setVisible(false);

    window.addEventListener("mousemove", handleMouseMove, { passive: true });
    document.addEventListener("mouseover", handleMouseOver, { passive: true });
    document.addEventListener("mouseout", handleMouseOut, { passive: true });
    document.addEventListener("mouseleave", handleMouseLeave);

    return () => {
      idleTween.kill();
      window.removeEventListener("mousemove", handleMouseMove);
      document.removeEventListener("mouseover", handleMouseOver);
      document.removeEventListener("mouseout", handleMouseOut);
      document.removeEventListener("mouseleave", handleMouseLeave);
    };
  }, [enabled, visible]);

  // Occasional blink
  useEffect(() => {
    if (!enabled) return;

    let timeoutId: number;
    const scheduleBlink = () => {
      const delay = 3000 + Math.random() * 2500;
      timeoutId = window.setTimeout(() => {
        setIsBlinking(true);
        window.setTimeout(() => {
          setIsBlinking(false);
          scheduleBlink();
        }, 140);
      }, delay);
    };

    scheduleBlink();
    return () => window.clearTimeout(timeoutId);
  }, [enabled]);

  // Section-specific reactions
  useEffect(() => {
    if (!enabled) return;

    const sectionIds = Object.keys(SECTION_MOOD_MAP);
    const elements = sectionIds
      .map((id) => document.getElementById(id))
      .filter((el): el is HTMLElement => Boolean(el));

    if (elements.length === 0) return;

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            const nextMood = SECTION_MOOD_MAP[entry.target.id];
            if (nextMood) setMood(nextMood);
          }
        });
      },
      { rootMargin: "-35% 0px -45% 0px", threshold: 0 }
    );

    elements.forEach((el) => observer.observe(el));
    return () => observer.disconnect();
  }, [enabled]);

  if (!enabled) return null;

  return (
    <div
      ref={containerRef}
      aria-hidden="true"
      className={`pointer-events-none fixed top-0 left-0 z-40 transition-opacity duration-200 ${
        visible ? "opacity-100" : "opacity-0"
      }`}
    >
      <div ref={innerRef}>
        <BuddyCreature
          mood={mood}
          pupilOffset={pupilOffset}
          isBlinking={isBlinking}
          isHoverReacting={isHoverReacting}
        />
      </div>
    </div>
  );
}
