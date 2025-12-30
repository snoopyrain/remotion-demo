import React from "react";
import { useCurrentFrame, useVideoConfig, interpolate } from "remotion";

export const Background: React.FC = () => {
  const frame = useCurrentFrame();
  const { durationInFrames } = useVideoConfig();

  // Animate gradient position for flowing effect
  const gradientPosition = interpolate(
    frame,
    [0, durationInFrames],
    [0, 100],
    {
      extrapolateRight: "clamp",
    }
  );

  return (
    <div
      className="absolute inset-0 w-full h-full"
      style={{
        background: `linear-gradient(
          ${135 + Math.sin(frame / 60) * 15}deg,
          hsl(${340 + Math.sin(frame / 100) * 10}, 80%, 90%) 0%,
          hsl(${45 + Math.cos(frame / 80) * 10}, 90%, 88%) 50%,
          hsl(${200 + Math.sin(frame / 120) * 15}, 75%, 85%) 100%
        )`,
        backgroundSize: "400% 400%",
        backgroundPosition: `${gradientPosition}% ${50 + Math.sin(frame / 50) * 20}%`,
      }}
    />
  );
};
