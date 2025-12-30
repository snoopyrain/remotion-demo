import React from "react";
import {
  useCurrentFrame,
  useVideoConfig,
  spring,
  interpolate,
  AbsoluteFill,
} from "remotion";
import { OptionGrid } from "../components/OptionGrid";
import { Cursor } from "../components/Cursor";
import { Tag } from "../components/Tag";

interface InterestSelectionProps {
  showCursor?: boolean;
  gradeTag?: boolean;
}

export const InterestSelection: React.FC<InterestSelectionProps> = ({
  showCursor = true,
  gradeTag = true,
}) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const interests = [
    { value: "", icon: "🛹" },
    { value: "", icon: "📚" },
    { value: "", icon: "🎮" },
    { value: "", icon: "🎵" },
    { value: "", icon: "⚽" },
    { value: "", icon: "🎨" },
    { value: "", icon: "🔬" },
    { value: "", icon: "🌍" },
    { value: "", icon: "🎬" },
  ];

  // Cursor animation - moves to skateboard emoji
  const cursorStartX = 1200;
  const cursorStartY = 600;
  const cursorEndX = 880;
  const cursorEndY = 480;

  const cursorProgress = spring({
    frame: frame - 15,
    fps,
    config: {
      damping: 20,
      stiffness: 80,
    },
  });

  const cursorX = interpolate(cursorProgress, [0, 1], [cursorStartX, cursorEndX]);
  const cursorY = interpolate(cursorProgress, [0, 1], [cursorStartY, cursorEndY]);

  const isClicking = frame >= 40 && frame <= 50;
  const currentSelectedInterest = frame >= 40 ? 0 : undefined;

  return (
    <AbsoluteFill className="flex items-center justify-center">
      {/* Left side tags */}
      {gradeTag && (
        <div className="absolute left-12 top-1/2 -translate-y-1/2 flex flex-col gap-3">
          <Tag label="Grade level: 7" delay={0} />
        </div>
      )}

      {/* Main grid */}
      <OptionGrid
        options={interests}
        columns={3}
        selectedIndex={currentSelectedInterest}
        title="What are your interests?"
        delay={5}
      />

      {showCursor && (
        <Cursor x={cursorX} y={cursorY} isClicking={isClicking} />
      )}
    </AbsoluteFill>
  );
};
