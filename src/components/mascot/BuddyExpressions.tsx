import React from "react";

export type BuddyMood =
  | "welcome"
  | "curious"
  | "interested"
  | "thoughtful"
  | "excited";

interface BuddyCreatureProps {
  mood: BuddyMood;
  pupilOffset: { x: number; y: number };
  isBlinking: boolean;
  isHoverReacting: boolean;
}

/**
 * Custom minimal 2D vermilion-red studio creature with dark obsidian details.
 */
export function BuddyCreature({
  mood,
  pupilOffset,
  isBlinking,
  isHoverReacting,
}: BuddyCreatureProps) {
  const eyeScaleY = isBlinking ? 0.12 : 1;

  return (
    <svg
      width="36"
      height="40"
      viewBox="0 0 44 48"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className="drop-shadow-[0_6px_14px_rgba(9,9,9,0.55)]"
      aria-hidden="true"
    >
      {/* Subtle dark shadow base */}
      <ellipse cx="22" cy="44" rx="11" ry="2.5" fill="rgba(9,9,9,0.55)" />

      {/* Little waving arm on welcome / excited */}
      {(mood === "welcome" || mood === "excited" || isHoverReacting) && (
        <path
          d="M36 27 C41 23, 42 18, 39 16"
          stroke="#A82B2B"
          strokeWidth="3.2"
          strokeLinecap="round"
        />
      )}

      {/* Distinctive silhouette: rounded-angular creature with twin ear-horns */}
      <path
        d="M11 16 L8 7 L16 12 C18 11, 26 11, 28 12 L36 7 L33 16 C36 20, 37 26, 35 33 C33 39, 28 41, 22 41 C16 41, 11 39, 9 33 C7 26, 8 20, 11 16 Z"
        fill="#D3121D"
        stroke="#070506"
        strokeWidth="1.5"
      />

      {/* Subtle dark chest / collar detail */}
      <path
        d="M14 36 C17 38, 27 38, 30 36"
        stroke="#191919"
        strokeWidth="2"
        strokeLinecap="round"
        opacity="0.7"
      />

      {/* Left Eye */}
      <g
        transform={`translate(16, 23) scale(1, ${eyeScaleY})`}
        style={{ transformOrigin: "0 0" }}
      >
        <circle cx="0" cy="0" r="3.8" fill="#F5F3EF" />
        <circle
          cx={pupilOffset.x}
          cy={pupilOffset.y}
          r={mood === "interested" || mood === "excited" ? 2.1 : 1.8}
          fill="#090909"
        />
      </g>

      {/* Right Eye */}
      <g
        transform={`translate(28, 23) scale(1, ${eyeScaleY})`}
        style={{ transformOrigin: "0 0" }}
      >
        <circle cx="0" cy="0" r="3.8" fill="#F5F3EF" />
        <circle
          cx={pupilOffset.x}
          cy={pupilOffset.y}
          r={mood === "interested" || mood === "excited" ? 2.1 : 1.8}
          fill="#090909"
        />
      </g>

      {/* Curious / Thoughtful brow */}
      {mood === "curious" && (
        <path
          d="M12.5 17.5 L19 16.5"
          stroke="#090909"
          strokeWidth="1.6"
          strokeLinecap="round"
        />
      )}
      {mood === "thoughtful" && (
        <>
          <path
            d="M13 18 L18.5 18"
            stroke="#090909"
            strokeWidth="1.5"
            strokeLinecap="round"
          />
          <path
            d="M25.5 18 L31 18"
            stroke="#090909"
            strokeWidth="1.5"
            strokeLinecap="round"
          />
        </>
      )}

      {/* Expressive Mouth */}
      {mood === "excited" || mood === "welcome" || isHoverReacting ? (
        <path
          d="M18 30.5 Q22 34.5 26 30.5"
          stroke="#090909"
          strokeWidth="1.8"
          strokeLinecap="round"
          fill="none"
        />
      ) : mood === "curious" ? (
        <circle cx="22" cy="31.5" r="1.7" fill="#090909" />
      ) : mood === "thoughtful" ? (
        <path
          d="M19 31.5 L25 31"
          stroke="#090909"
          strokeWidth="1.7"
          strokeLinecap="round"
        />
      ) : (
        <path
          d="M19 30.5 Q22 32.8 25 30.5"
          stroke="#090909"
          strokeWidth="1.7"
          strokeLinecap="round"
          fill="none"
        />
      )}
    </svg>
  );
}
