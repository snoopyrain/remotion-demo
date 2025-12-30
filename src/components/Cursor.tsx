import React from "react";
import { spring, useCurrentFrame, useVideoConfig, interpolate } from "remotion";

interface CursorProps {
  x: number;
  y: number;
  isClicking?: boolean;
  size?: number;
}

export const Cursor: React.FC<CursorProps> = ({
  x,
  y,
  isClicking = false,
  size = 64,
}) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  // Click animation
  const clickProgress = isClicking
    ? spring({
        frame: frame % 15,
        fps,
        config: {
          damping: 8,
          stiffness: 150,
        },
      })
    : 0;

  const cursorScale = isClicking
    ? interpolate(clickProgress, [0, 0.5, 1], [1, 0.85, 1])
    : 1;

  return (
    <div
      className="absolute pointer-events-none z-50"
      style={{
        left: x,
        top: y,
        transform: `scale(${cursorScale})`,
        filter: "drop-shadow(4px 6px 12px rgba(0,0,0,0.35))",
      }}
    >
      {/* Standard Arrow Cursor SVG */}
      <svg
        width={size}
        height={size}
        viewBox="0 0 24 24"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
      >
        {/* Black outline */}
        <path
          d="M4 1L4 18L8.5 13.5L12 21L15 19.5L11.5 12.5L18 12.5L4 1Z"
          fill="black"
          stroke="black"
          strokeWidth="1"
          strokeLinejoin="round"
        />
        {/* White fill */}
        <path
          d="M5.5 3.5L5.5 15.5L9 12L12.5 19L13.5 18.5L10 11.5L16 11.5L5.5 3.5Z"
          fill="white"
        />
      </svg>

      {/* Click ripple effect */}
      {isClicking && (
        <>
          {/* Inner ripple */}
          <div
            className="absolute rounded-full"
            style={{
              left: size * 0.15,
              top: size * 0.15,
              width: size * 1.2,
              height: size * 1.2,
              background: "radial-gradient(circle, rgba(59, 130, 246, 0.4) 0%, transparent 70%)",
              opacity: 1 - clickProgress,
              transform: `scale(${0.5 + clickProgress * 1.5})`,
            }}
          />
          {/* Outer ripple */}
          <div
            className="absolute rounded-full border-3"
            style={{
              left: size * 0.15 - 10,
              top: size * 0.15 - 10,
              width: size * 1.2 + 20,
              height: size * 1.2 + 20,
              borderColor: `rgba(59, 130, 246, ${0.6 - clickProgress * 0.6})`,
              borderWidth: 3,
              transform: `scale(${0.8 + clickProgress * 0.8})`,
            }}
          />
        </>
      )}
    </div>
  );
};

// Helper function to interpolate cursor position along a path
export const interpolateCursorPath = (
  frame: number,
  startFrame: number,
  endFrame: number,
  startPos: { x: number; y: number },
  endPos: { x: number; y: number },
  fps: number
) => {
  const progress = spring({
    frame: Math.max(0, frame - startFrame),
    fps,
    config: {
      damping: 20,
      stiffness: 80,
    },
    durationInFrames: endFrame - startFrame,
  });

  return {
    x: startPos.x + (endPos.x - startPos.x) * progress,
    y: startPos.y + (endPos.y - startPos.y) * progress,
  };
};
