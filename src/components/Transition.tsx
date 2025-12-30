import React from "react";
import {
  useCurrentFrame,
  useVideoConfig,
  spring,
  interpolate,
  AbsoluteFill,
} from "remotion";

interface FadeTransitionProps {
  children: React.ReactNode;
  durationInFrames?: number;
}

export const FadeTransition: React.FC<FadeTransitionProps> = ({
  children,
  durationInFrames = 15,
}) => {
  const frame = useCurrentFrame();
  const { fps, durationInFrames: totalDuration } = useVideoConfig();

  // Fade in at start
  const fadeIn = interpolate(frame, [0, durationInFrames], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

  // Fade out at end
  const fadeOut = interpolate(
    frame,
    [totalDuration - durationInFrames, totalDuration],
    [1, 0],
    {
      extrapolateLeft: "clamp",
      extrapolateRight: "clamp",
    }
  );

  return (
    <AbsoluteFill style={{ opacity: Math.min(fadeIn, fadeOut) }}>
      {children}
    </AbsoluteFill>
  );
};

interface SlideTransitionProps {
  children: React.ReactNode;
  direction?: "left" | "right" | "up" | "down";
  durationInFrames?: number;
}

export const SlideTransition: React.FC<SlideTransitionProps> = ({
  children,
  direction = "up",
  durationInFrames = 20,
}) => {
  const frame = useCurrentFrame();
  const { fps, durationInFrames: totalDuration } = useVideoConfig();

  // Entrance animation
  const entranceProgress = spring({
    frame,
    fps,
    config: {
      damping: 15,
      stiffness: 100,
    },
    durationInFrames,
  });

  // Exit animation
  const exitProgress = spring({
    frame: Math.max(0, frame - (totalDuration - durationInFrames)),
    fps,
    config: {
      damping: 15,
      stiffness: 100,
    },
    durationInFrames,
  });

  const getTranslate = () => {
    const enterValue = interpolate(entranceProgress, [0, 1], [100, 0]);
    const exitValue = interpolate(exitProgress, [0, 1], [0, -100]);

    const value = frame < totalDuration - durationInFrames ? enterValue : exitValue;

    switch (direction) {
      case "left":
        return `translateX(${-value}%)`;
      case "right":
        return `translateX(${value}%)`;
      case "up":
        return `translateY(${value}%)`;
      case "down":
        return `translateY(${-value}%)`;
    }
  };

  const opacity =
    frame < totalDuration - durationInFrames
      ? entranceProgress
      : 1 - exitProgress;

  return (
    <AbsoluteFill
      style={{
        transform: getTranslate(),
        opacity,
      }}
    >
      {children}
    </AbsoluteFill>
  );
};

interface ScaleTransitionProps {
  children: React.ReactNode;
  durationInFrames?: number;
}

export const ScaleTransition: React.FC<ScaleTransitionProps> = ({
  children,
  durationInFrames = 20,
}) => {
  const frame = useCurrentFrame();
  const { fps, durationInFrames: totalDuration } = useVideoConfig();

  const entranceProgress = spring({
    frame,
    fps,
    config: {
      damping: 12,
      stiffness: 100,
    },
    durationInFrames,
  });

  const exitProgress = spring({
    frame: Math.max(0, frame - (totalDuration - durationInFrames)),
    fps,
    config: {
      damping: 12,
      stiffness: 100,
    },
    durationInFrames,
  });

  const scale =
    frame < totalDuration - durationInFrames
      ? interpolate(entranceProgress, [0, 1], [0.8, 1])
      : interpolate(exitProgress, [0, 1], [1, 0.8]);

  const opacity =
    frame < totalDuration - durationInFrames
      ? entranceProgress
      : 1 - exitProgress;

  return (
    <AbsoluteFill
      style={{
        transform: `scale(${scale})`,
        opacity,
      }}
    >
      {children}
    </AbsoluteFill>
  );
};
