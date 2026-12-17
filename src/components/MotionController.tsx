"use client";

import React, { useEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

export function MotionController({
  children,
}: {
  children: React.ReactNode;
}) {
  const rootRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const prefersReducedMotion = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;

    if (prefersReducedMotion || !rootRef.current) {
      return;
    }

    const ctx = gsap.context(() => {
      // 1. Hero entrance timeline (~1.4s total), created paused
      const heroEl = document.getElementById("hero");
      const heroLetters = gsap.utils.toArray<HTMLElement>("[data-hero-letter]");
      const heroPhoto =
        document.querySelector<HTMLElement>("[data-hero-photo]");
      const heroParts = gsap.utils.toArray<HTMLElement>("[data-hero-part]");
      const heroNav = document.querySelector<HTMLElement>("[data-hero-nav]");

      const heroTl = gsap.timeline({ paused: true });

      if (heroLetters.length > 0) {
        heroTl.fromTo(
          heroLetters,
          { y: 90, opacity: 0 },
          {
            y: 0,
            opacity: 1,
            duration: 0.55,
            stagger: 0.05,
            ease: "back.out(1.6)",
          }
        );
      }

      if (heroPhoto) {
        heroTl.fromTo(
          heroPhoto,
          { scale: 0.85, y: 60, opacity: 0 },
          {
            scale: 1,
            y: 0,
            opacity: 1,
            duration: 0.6,
            ease: "power3.out",
          },
          0.2
        );
      }

      if (heroParts.length > 0) {
        heroTl.fromTo(
          heroParts,
          { y: 24, opacity: 0 },
          {
            y: 0,
            opacity: 1,
            duration: 0.45,
            stagger: 0.08,
            ease: "power3.out",
          },
          0.45
        );
      }

      if (heroNav) {
        heroTl.fromTo(
          heroNav,
          { opacity: 0, y: -8 },
          {
            opacity: 1,
            y: 0,
            duration: 0.35,
            ease: "power2.out",
          },
          1.05
        );
      }

      if (heroEl) {
        ScrollTrigger.create({
          trigger: heroEl,
          start: "top 60%",
          end: "bottom 40%",
          onEnter: () => heroTl.restart(),
          onEnterBack: () => heroTl.restart(),
        });

        // Reset only once hero is completely off screen
        ScrollTrigger.create({
          trigger: heroEl,
          start: "top bottom",
          end: "bottom top",
          onLeave: () => heroTl.pause(0),
          onLeaveBack: () => heroTl.pause(0),
        });
      }

      if (window.scrollY < 160) {
        heroTl.restart();
      }

      // 2. Slow image scale (1.2 -> 1.15) on scroll
      gsap.utils.toArray<HTMLElement>("[data-bg-zoom]").forEach((img) => {
        const triggerEl = img.closest("section, footer") ?? img;

        gsap.fromTo(
          img,
          { scale: 1.2, transformOrigin: "top left" },
          {
            scale: 1.15,
            duration: 1.1,
            ease: "power2.out",
            scrollTrigger: {
              trigger: triggerEl,
              start: "top 92%",
              end: "bottom 8%",
              toggleActions: "play reverse play reverse",
            },
          }
        );
      });

      // 3. Section content reveals on scroll
      gsap.utils.toArray<HTMLElement>("[data-reveal]").forEach((el) => {
        gsap.fromTo(
          el,
          { y: 22, opacity: 0 },
          {
            y: 0,
            opacity: 1,
            duration: 0.5,
            ease: "power3.out",
            scrollTrigger: {
              trigger: el,
              start: "top 92%",
              end: "bottom 8%",
              toggleActions: "play reverse play reverse",
            },
          }
        );
      });

      // 4. Project rows revealing on scroll
      gsap.utils.toArray<HTMLElement>("[data-project-row]").forEach((row) => {
        gsap.fromTo(
          row,
          { y: 24, opacity: 0 },
          {
            y: 0,
            opacity: 1,
            duration: 0.5,
            ease: "power3.out",
            scrollTrigger: {
              trigger: row,
              start: "top 92%",
              end: "bottom 8%",
              toggleActions: "play reverse play reverse",
            },
          }
        );
      });
    }, rootRef);

    return () => ctx.revert();
  }, []);

  return <div ref={rootRef}>{children}</div>;
}
