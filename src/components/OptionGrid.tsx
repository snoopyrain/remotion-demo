import React from "react";
import { spring, useCurrentFrame, useVideoConfig, interpolate } from "remotion";

interface OptionGridProps {
  options: Array<{ value: string | number; icon?: string }>;
  selectedIndex?: number;
  onSelect?: (index: number) => void;
  columns?: number;
  delay?: number;
  title?: string;
}

export const OptionGrid: React.FC<OptionGridProps> = ({
  options,
  selectedIndex,
  columns = 3,
  delay = 0,
  title,
}) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  // Container entrance animation
  const containerProgress = spring({
    frame: frame - delay,
    fps,
    config: {
      damping: 15,
      stiffness: 100,
    },
  });

  const containerScale = interpolate(containerProgress, [0, 1], [0.8, 1]);
  const containerOpacity = interpolate(containerProgress, [0, 0.3], [0, 1], {
    extrapolateRight: "clamp",
  });

  return (
    <div
      className="bg-white/80 backdrop-blur-xl rounded-3xl p-8 shadow-2xl border border-white/50"
      style={{
        transform: `scale(${containerScale})`,
        opacity: containerOpacity,
      }}
    >
      {title && (
        <h2 className="text-2xl font-semibold text-gray-800 mb-6 text-center">
          {title}
        </h2>
      )}
      <div
        className="grid gap-4"
        style={{
          gridTemplateColumns: `repeat(${columns}, minmax(0, 1fr))`,
        }}
      >
        {options.map((option, index) => {
          // Staggered entrance for each item
          const itemDelay = delay + index * 3;
          const itemProgress = spring({
            frame: frame - itemDelay,
            fps,
            config: {
              damping: 12,
              stiffness: 120,
            },
          });

          const itemScale = interpolate(itemProgress, [0, 1], [0, 1]);
          const itemOpacity = interpolate(itemProgress, [0, 0.5], [0, 1], {
            extrapolateRight: "clamp",
          });

          const isSelected = selectedIndex === index;

          return (
            <div
              key={index}
              className={`
                flex items-center justify-center p-4 rounded-2xl cursor-pointer
                transition-all duration-200
                ${
                  isSelected
                    ? "bg-green-400 text-white shadow-lg shadow-green-200"
                    : "bg-gray-50 text-gray-700 hover:bg-gray-100"
                }
              `}
              style={{
                transform: `scale(${itemScale * (isSelected ? 1.1 : 1)})`,
                opacity: itemOpacity,
              }}
            >
              {option.icon ? (
                <span className="text-3xl">{option.icon}</span>
              ) : (
                <span className="text-xl font-semibold">{option.value}</span>
              )}
            </div>
          );
        })}
      </div>
    </div>
  );
};
