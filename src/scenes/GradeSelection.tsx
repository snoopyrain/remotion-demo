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

interface GradeSelectionProps {
  showCursor?: boolean;
  selectedGrade?: number;
}

export const GradeSelection: React.FC<GradeSelectionProps> = ({
  showCursor = true,
  selectedGrade,
}) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const grades = [
    { value: 4 },
    { value: 5 },
    { value: 6 },
    { value: 7 },
    { value: 8 },
    { value: 9 },
    { value: 10 },
    { value: 11 },
    { value: 12 },
    { value: "Undergrad" },
  ];

  // Cursor animation - moves to grade 7 position
  const cursorStartX = 1200;
  const cursorStartY = 600;
  const cursorEndX = 960; // Center where grade 7 is
  const cursorEndY = 540;

  const cursorProgress = spring({
    frame: frame - 20,
    fps,
    config: {
      damping: 20,
      stiffness: 80,
    },
  });

  const cursorX = interpolate(cursorProgress, [0, 1], [cursorStartX, cursorEndX]);
  const cursorY = interpolate(cursorProgress, [0, 1], [cursorStartY, cursorEndY]);

  // Determine if clicking (around frame 45)
  const isClicking = frame >= 45 && frame <= 55;

  // Selected grade based on frame
  const currentSelectedGrade = frame >= 45 ? 3 : selectedGrade; // Index 3 = grade 7

  return (
    <AbsoluteFill className="flex items-center justify-center">
      <OptionGrid
        options={grades}
        columns={5}
        selectedIndex={currentSelectedGrade}
        title="What grade are you in?"
        delay={0}
      />

      {showCursor && (
        <Cursor x={cursorX} y={cursorY} isClicking={isClicking} />
      )}
    </AbsoluteFill>
  );
};
