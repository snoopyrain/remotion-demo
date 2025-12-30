import React from "react";
import { spring, useCurrentFrame, useVideoConfig, interpolate } from "remotion";

interface TagProps {
  label: string;
  icon?: string;
  delay?: number;
  fromPosition?: { x: number; y: number };
  toPosition?: { x: number; y: number };
  animationProgress?: number;
}

export const Tag: React.FC<TagProps> = ({
  label,
  icon,
  delay = 0,
  fromPosition,
  toPosition,
  animationProgress = 1,
}) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  // Entrance animation
  const entranceProgress = spring({
    frame: frame - delay,
    fps,
    config: {
      damping: 12,
      stiffness: 100,
    },
  });

  const scale = interpolate(entranceProgress, [0, 1], [0.5, 1]);
  const opacity = interpolate(entranceProgress, [0, 0.5], [0, 1], {
    extrapolateRight: "clamp",
  });

  // Position animation if flying from one position to another
  let x = 0;
  let y = 0;
  if (fromPosition && toPosition) {
    x = interpolate(animationProgress, [0, 1], [fromPosition.x, toPosition.x]);
    y = interpolate(animationProgress, [0, 1], [fromPosition.y, toPosition.y]);
  }

  return (
    <div
      className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-white/90 backdrop-blur-md shadow-lg border border-white/50"
      style={{
        transform: `scale(${scale}) translate(${x}px, ${y}px)`,
        opacity,
      }}
    >
      {icon && <span className="text-lg">{icon}</span>}
      <span className="text-sm font-medium text-gray-700">{label}</span>
    </div>
  );
};
