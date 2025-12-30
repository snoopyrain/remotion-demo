import React from "react";
import { spring, useCurrentFrame, useVideoConfig, interpolate } from "remotion";

interface ButtonProps {
  label: string;
  variant?: "primary" | "secondary" | "success";
  isClicked?: boolean;
  delay?: number;
  size?: "sm" | "md" | "lg";
}

export const Button: React.FC<ButtonProps> = ({
  label,
  variant = "primary",
  isClicked = false,
  delay = 0,
  size = "md",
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

  // Click animation
  const clickProgress = isClicked
    ? spring({
        frame: frame - delay,
        fps,
        config: {
          damping: 8,
          stiffness: 200,
        },
      })
    : 0;

  const scale = interpolate(entranceProgress, [0, 1], [0, 1]) *
    (isClicked ? interpolate(clickProgress, [0, 0.5, 1], [1, 0.95, 1.05]) : 1);

  const opacity = interpolate(entranceProgress, [0, 0.3], [0, 1], {
    extrapolateRight: "clamp",
  });

  const variantStyles = {
    primary: "bg-blue-500 hover:bg-blue-600 text-white",
    secondary: "bg-gray-200 hover:bg-gray-300 text-gray-800",
    success: "bg-green-500 hover:bg-green-600 text-white",
  };

  const sizeStyles = {
    sm: "px-4 py-2 text-sm",
    md: "px-6 py-3 text-base",
    lg: "px-8 py-4 text-lg",
  };

  return (
    <button
      className={`
        ${variantStyles[variant]}
        ${sizeStyles[size]}
        rounded-xl font-semibold shadow-lg
        transition-all duration-200
      `}
      style={{
        transform: `scale(${scale})`,
        opacity,
        boxShadow: isClicked
          ? "0 0 30px rgba(59, 130, 246, 0.5)"
          : "0 4px 15px rgba(0, 0, 0, 0.1)",
      }}
    >
      {label}
    </button>
  );
};
