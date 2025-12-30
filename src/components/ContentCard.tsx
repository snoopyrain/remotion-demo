import React from "react";
import { spring, useCurrentFrame, useVideoConfig, interpolate } from "remotion";

interface ContentCardProps {
  title?: string;
  subtitle?: string;
  children?: React.ReactNode;
  delay?: number;
  width?: number;
  height?: number;
}

export const ContentCard: React.FC<ContentCardProps> = ({
  title,
  subtitle,
  children,
  delay = 0,
  width = 800,
  height = 500,
}) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  // Entrance animation
  const entranceProgress = spring({
    frame: frame - delay,
    fps,
    config: {
      damping: 15,
      stiffness: 100,
    },
  });

  const scale = interpolate(entranceProgress, [0, 1], [0.9, 1]);
  const opacity = interpolate(entranceProgress, [0, 0.3], [0, 1], {
    extrapolateRight: "clamp",
  });
  const translateY = interpolate(entranceProgress, [0, 1], [30, 0]);

  return (
    <div
      className="bg-white/90 backdrop-blur-xl rounded-3xl shadow-2xl border border-white/50 overflow-hidden"
      style={{
        width,
        height,
        transform: `scale(${scale}) translateY(${translateY}px)`,
        opacity,
      }}
    >
      {/* Header */}
      {(title || subtitle) && (
        <div className="px-8 py-6 border-b border-gray-100">
          {title && (
            <h3 className="text-2xl font-bold text-gray-800">{title}</h3>
          )}
          {subtitle && (
            <p className="text-gray-500 mt-1">{subtitle}</p>
          )}
        </div>
      )}

      {/* Content */}
      <div className="p-8">{children}</div>
    </div>
  );
};
