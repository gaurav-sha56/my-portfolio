"use client";

import React, { useEffect, useRef, useState } from "react";

const WALK_FRAMES = [
  "/buddy/walk-1.png",
  "/buddy/walk-2.png",
  "/buddy/walk-3.png",
  "/buddy/walk-4.png",
  "/buddy/walk-5.png",
  "/buddy/walk-6.png",
] as const;

const STAND_IMAGE = "/buddy.png";
const WALK_HEIGHT = 72;
const STAND_HEIGHT = 71;
const WALK_WIDTH = Math.round((123 / 192) * WALK_HEIGHT); // 46px
const STAND_WIDTH = Math.round((288 / 448) * STAND_HEIGHT); // 46px
const DESKTOP_WALK_SPEED = 220;
const MOBILE_WALK_SPEED = 280;
const POINTER_CLEARANCE = 44;

/** Minimum distance from point P to segment AB */
function distPointToSegment(
  px: number,
  py: number,
  ax: number,
  ay: number,
  bx: number,
  by: number
) {
  const abx = bx - ax;
  const aby = by - ay;
  const lenSq = abx * abx + aby * aby;
  if (lenSq === 0) return Math.hypot(px - ax, py - ay);
  const t = Math.max(
    0,
    Math.min(1, ((px - ax) * abx + (py - ay) * aby) / lenSq)
  );
  const projX = ax + t * abx;
  const projY = ay + t * aby;
  return Math.hypot(px - projX, py - projY);
}

/** Pick a target inside the viewport whose path never crosses the pointer */
function pickSafeTargetAround(
  anchorX: number,
  anchorY: number,
  minRadius: number,
  maxRadius: number,
  curPos: { x: number; y: number },
  pointer: { x: number; y: number } | null
): { x: number; y: number } | null {
  const vw = window.innerWidth;
  const vh = window.innerHeight;
  const curCX = curPos.x + WALK_WIDTH / 2;
  const curCY = curPos.y + WALK_HEIGHT / 2;

  for (let attempt = 0; attempt < 18; attempt++) {
    const angle = Math.random() * Math.PI * 2;
    const radius = minRadius + Math.random() * (maxRadius - minRadius);
    const candCX = anchorX + Math.cos(angle) * radius;
    const candCY = anchorY + Math.sin(angle) * radius;

    const x = Math.max(
      12,
      Math.min(vw - WALK_WIDTH - 12, candCX - WALK_WIDTH / 2)
    );
    const y = Math.max(
      12,
      Math.min(vh - WALK_HEIGHT - 12, candCY - WALK_HEIGHT / 2)
    );

    const finalCX = x + WALK_WIDTH / 2;
    const finalCY = y + WALK_HEIGHT / 2;

    if (pointer) {
      const endDist = Math.hypot(finalCX - pointer.x, finalCY - pointer.y);
      const segDist = distPointToSegment(
        pointer.x,
        pointer.y,
        curCX,
        curCY,
        finalCX,
        finalCY
      );
      if (endDist < POINTER_CLEARANCE || segDist < POINTER_CLEARANCE) {
        continue;
      }
    }

    if (Math.hypot(x - curPos.x, y - curPos.y) < 16) continue;
    return { x, y };
  }

  return null;
}

export function Buddy() {
  const [isMobile, setIsMobile] = useState(false);
  const [reducedMotion, setReducedMotion] = useState(false);
  const [isWalking, setIsWalking] = useState(false);
  const [walkFrame, setWalkFrame] = useState(0);
  const [facing, setFacing] = useState<1 | -1>(1);
  const [pos, setPos] = useState({ x: 32, y: 120 });

  const posRef = useRef({ x: 32, y: 120 });
  const targetRef = useRef<{ x: number; y: number } | null>(null);
  const cursorRef = useRef<{ x: number; y: number } | null>(null);
  const walkingRef = useRef(false);
  const tabHiddenRef = useRef(false);
  const pauseTimerRef = useRef<number | null>(null);

  // Preload walking + standing sprites
  useEffect(() => {
    [STAND_IMAGE, ...WALK_FRAMES].forEach((src) => {
      const img = new Image();
      img.src = src;
    });
  }, []);

  // Environment setup: mobile, reduced-motion, resize, tab visibility
  useEffect(() => {
    const mqMotion = window.matchMedia("(prefers-reduced-motion: reduce)");
    const mqMobile = window.matchMedia("(pointer: coarse)");

    const updateEnv = () => {
      const mobile = mqMobile.matches || window.innerWidth < 768;
      setIsMobile(mobile);
      setReducedMotion(mqMotion.matches);

      const startX = mobile
        ? 20
        : Math.max(20, window.innerWidth - WALK_WIDTH - 32);
      const startY = Math.max(16, window.innerHeight - WALK_HEIGHT - 16);

      posRef.current = { x: startX, y: startY };
      targetRef.current = null;
      walkingRef.current = false;
      setIsWalking(false);
      setPos({ x: startX, y: startY });
    };

    const onVisibility = () => {
      tabHiddenRef.current = document.hidden;
      if (document.hidden) {
        targetRef.current = null;
        walkingRef.current = false;
        setIsWalking(false);
      } else {
        window.dispatchEvent(new CustomEvent("buddy:resume"));
      }
    };

    updateEnv();
    mqMotion.addEventListener("change", updateEnv);
    mqMobile.addEventListener("change", updateEnv);
    window.addEventListener("resize", updateEnv);
    document.addEventListener("visibilitychange", onVisibility);

    return () => {
      mqMotion.removeEventListener("change", updateEnv);
      mqMobile.removeEventListener("change", updateEnv);
      window.removeEventListener("resize", updateEnv);
      document.removeEventListener("visibilitychange", onVisibility);
    };
  }, []);

  // Desktop autonomous pace: 160px/s, 90-180px near cursor, 0.6-1.5s pauses, >400px re-pick
  useEffect(() => {
    if (reducedMotion || isMobile) return;

    const clearPauseTimer = () => {
      if (pauseTimerRef.current !== null) {
        window.clearTimeout(pauseTimerRef.current);
        pauseTimerRef.current = null;
      }
    };

    const startWalkTo = (next: { x: number; y: number }) => {
      const dx = next.x - posRef.current.x;
      if (Math.abs(dx) > 2) {
        setFacing(dx < 0 ? -1 : 1);
      }
      targetRef.current = next;
      walkingRef.current = true;
      setIsWalking(true);
    };

    const scheduleAfterPause = () => {
      clearPauseTimer();
      const pauseMs = 600 + Math.random() * 900; // 0.6 - 1.5s
      pauseTimerRef.current = window.setTimeout(() => {
        if (tabHiddenRef.current || walkingRef.current) {
          scheduleAfterPause();
          return;
        }

        const cursor = cursorRef.current;
        if (!cursor) {
          scheduleAfterPause();
          return;
        }

        const cur = posRef.current;
        const buddyCX = cur.x + WALK_WIDTH / 2;
        const buddyCY = cur.y + WALK_HEIGHT / 2;
        const distToCursor = Math.hypot(cursor.x - buddyCX, cursor.y - buddyCY);

        if (distToCursor > 120) {
          const next = pickSafeTargetAround(
            cursor.x,
            cursor.y,
            52,
            100,
            cur,
            cursor
          );
          if (next) {
            startWalkTo(next);
            return;
          }
        } else if (Math.random() < 0.5) {
          // 50% of the time take a short 60-120px stroll nearby
          const next = pickSafeTargetAround(
            buddyCX,
            buddyCY,
            60,
            120,
            cur,
            cursor
          );
          if (next) {
            startWalkTo(next);
            return;
          }
        }

        // Otherwise pause again
        scheduleAfterPause();
      }, pauseMs);
    };

    const onMouseMove = (e: MouseEvent) => {
      if (tabHiddenRef.current) return;
      const cursor = { x: e.clientX, y: e.clientY };
      cursorRef.current = cursor;

      // Turn towards cursor while paused
      if (!walkingRef.current) {
        const buddyCX = posRef.current.x + WALK_WIDTH / 2;
        if (Math.abs(cursor.x - buddyCX) > 4) {
          setFacing(cursor.x < buddyCX ? -1 : 1);
        }
        return;
      }

      // While walking, only re-pick if cursor is >400px away from current target
      const target = targetRef.current;
      if (target) {
        const targetCX = target.x + WALK_WIDTH / 2;
        const targetCY = target.y + WALK_HEIGHT / 2;
        const cursorFromTarget = Math.hypot(
          cursor.x - targetCX,
          cursor.y - targetCY
        );
        if (cursorFromTarget > 400) {
          const next = pickSafeTargetAround(
            cursor.x,
            cursor.y,
            52,
            100,
            posRef.current,
            cursor
          );
          if (next) {
            startWalkTo(next);
          }
        }
      }
    };

    const onArrived = () => {
      scheduleAfterPause();
    };

    // Listen for arrival and tab-resume events
    window.addEventListener("mousemove", onMouseMove, { passive: true });
    window.addEventListener("buddy:arrived", onArrived);
    window.addEventListener("buddy:resume", onArrived);
    scheduleAfterPause();

    return () => {
      clearPauseTimer();
      window.removeEventListener("mousemove", onMouseMove);
      window.removeEventListener("buddy:arrived", onArrived);
      window.removeEventListener("buddy:resume", onArrived);
    };
  }, [isMobile, reducedMotion]);

  // Mobile: walk left and right along the bottom edge, standing 3-6s in between
  useEffect(() => {
    if (reducedMotion || !isMobile) return;

    let timerId: number | null = null;
    let goRight = true;

    const scheduleNext = () => {
      const pauseMs = 3000 + Math.random() * 3000;
      timerId = window.setTimeout(() => {
        if (!tabHiddenRef.current && !walkingRef.current) {
          const vw = window.innerWidth;
          const vh = window.innerHeight;
          const minX = 16;
          const maxX = Math.max(minX + 20, vw - WALK_WIDTH - 16);
          const nextX = goRight
            ? minX + (maxX - minX) * (0.55 + Math.random() * 0.45)
            : minX + (maxX - minX) * (Math.random() * 0.45);
          const fixedY = vh - WALK_HEIGHT - 16;

          const dx = nextX - posRef.current.x;
          if (Math.abs(dx) > 8) {
            setFacing(dx < 0 ? -1 : 1);
            targetRef.current = { x: nextX, y: fixedY };
            walkingRef.current = true;
            setIsWalking(true);
            goRight = !goRight;
          }
        }
        scheduleNext();
      }, pauseMs);
    };

    scheduleNext();
    return () => {
      if (timerId !== null) window.clearTimeout(timerId);
    };
  }, [isMobile, reducedMotion]);

  // Constant-speed movement loop + 100ms frame loop
  useEffect(() => {
    if (reducedMotion) return;

    let rafId = 0;
    let lastTime = performance.now();
    let lastFrameSwitch = lastTime;

    const tick = (now: number) => {
      const dt = Math.min(0.05, (now - lastTime) / 1000);
      lastTime = now;

      const target = targetRef.current;
      if (!tabHiddenRef.current && walkingRef.current && target) {
        const cur = posRef.current;
        const dx = target.x - cur.x;
        const dy = target.y - cur.y;
        const dist = Math.hypot(dx, dy);
        const speed = isMobile ? MOBILE_WALK_SPEED : DESKTOP_WALK_SPEED;
        const step = speed * dt;

        if (dist <= step) {
          posRef.current = target;
          targetRef.current = null;
          walkingRef.current = false;
          setPos(target);
          setIsWalking(false);

          // On desktop, turn towards cursor when stopping
          if (!isMobile && cursorRef.current) {
            const centerX = target.x + WALK_WIDTH / 2;
            if (Math.abs(cursorRef.current.x - centerX) > 4) {
              setFacing(cursorRef.current.x < centerX ? -1 : 1);
            }
          }

          if (!isMobile) {
            window.dispatchEvent(new CustomEvent("buddy:arrived"));
          }
        } else {
          const nx = cur.x + (dx / dist) * step;
          const ny = cur.y + (dy / dist) * step;
          posRef.current = { x: nx, y: ny };
          setPos({ x: nx, y: ny });

          if (now - lastFrameSwitch >= 100) {
            lastFrameSwitch = now;
            setWalkFrame((prev) => (prev + 1) % WALK_FRAMES.length);
          }
        }
      }

      rafId = requestAnimationFrame(tick);
    };

    rafId = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(rafId);
  }, [isMobile, reducedMotion]);

  if (reducedMotion) {
    return (
      <div
        aria-hidden="true"
        className="buddy-layer fixed top-0 left-0 pointer-events-none z-[9999] isolate"
        style={{
          top: "auto",
          left: "auto",
          right: "24px",
          bottom: "24px",
        }}
      >
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img
          src={STAND_IMAGE}
          alt=""
          width={STAND_WIDTH}
          height={STAND_HEIGHT}
          style={{
            height: `${STAND_HEIGHT}px`,
            width: "auto",
            display: "block",
          }}
        />
      </div>
    );
  }

  const src = isWalking ? WALK_FRAMES[walkFrame] : STAND_IMAGE;
  const height = isWalking ? WALK_HEIGHT : STAND_HEIGHT;
  const width = isWalking ? WALK_WIDTH : STAND_WIDTH;

  return (
    <div
      aria-hidden="true"
      className="buddy-layer fixed top-0 left-0 pointer-events-none z-[9999] isolate"
      style={{
        transform: `translate3d(${Math.round(pos.x)}px, ${Math.round(pos.y)}px, 0)`,
      }}
    >
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img
        src={src}
        alt=""
        width={width}
        height={height}
        style={{
          height: `${height}px`,
          width: "auto",
          display: "block",
          transform: `scaleX(${facing})`,
        }}
      />
    </div>
  );
}
