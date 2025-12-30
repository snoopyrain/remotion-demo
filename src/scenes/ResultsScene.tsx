import React from "react";
import {
  useCurrentFrame,
  useVideoConfig,
  spring,
  interpolate,
  AbsoluteFill,
} from "remotion";
import { ContentCard } from "../components/ContentCard";
import { Tag } from "../components/Tag";

export const ResultsScene: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  // Animated score counter
  const scoreProgress = spring({
    frame: frame - 10,
    fps,
    config: {
      damping: 20,
      stiffness: 80,
    },
  });

  const displayScore = Math.round(interpolate(scoreProgress, [0, 1], [0, 95]));

  // Circular progress animation
  const circumference = 2 * Math.PI * 80;
  const strokeDashoffset = circumference * (1 - (displayScore / 100));

  const badges = [
    { icon: "🏆", label: "Physics Master", delay: 30 },
    { icon: "🛹", label: "Skate Scholar", delay: 40 },
    { icon: "⚡", label: "Quick Learner", delay: 50 },
  ];

  return (
    <AbsoluteFill className="flex items-center justify-center">
      {/* Left side tags */}
      <div className="absolute left-12 top-1/2 -translate-y-1/2 flex flex-col gap-3">
        <Tag label="Grade level: 7" delay={0} />
        <Tag label="Interest: Skateboarding" icon="🛹" delay={5} />
      </div>

      <ContentCard title="Your Results" delay={0} width={900}>
        <div className="flex gap-12">
          {/* Score circle */}
          <div className="relative flex items-center justify-center">
            <svg width="200" height="200" className="-rotate-90">
              {/* Background circle */}
              <circle
                cx="100"
                cy="100"
                r="80"
                fill="none"
                stroke="#e5e7eb"
                strokeWidth="12"
              />
              {/* Progress circle */}
              <circle
                cx="100"
                cy="100"
                r="80"
                fill="none"
                stroke="url(#gradient)"
                strokeWidth="12"
                strokeLinecap="round"
                strokeDasharray={circumference}
                strokeDashoffset={strokeDashoffset}
              />
              <defs>
                <linearGradient id="gradient" x1="0%" y1="0%" x2="100%" y2="0%">
                  <stop offset="0%" stopColor="#10b981" />
                  <stop offset="100%" stopColor="#34d399" />
                </linearGradient>
              </defs>
            </svg>
            <div className="absolute flex flex-col items-center">
              <span className="text-5xl font-bold text-gray-800">
                {displayScore}%
              </span>
              <span className="text-gray-500">Score</span>
            </div>
          </div>

          {/* Stats and badges */}
          <div className="flex-1 space-y-6">
            {/* Stats */}
            <div className="grid grid-cols-3 gap-4">
              {[
                { label: "Questions", value: "10/10" },
                { label: "Time", value: "4:32" },
                { label: "Streak", value: "7 🔥" },
              ].map((stat, i) => {
                const statProgress = spring({
                  frame: frame - 20 - i * 5,
                  fps,
                  config: { damping: 12, stiffness: 100 },
                });

                return (
                  <div
                    key={i}
                    className="bg-gray-50 rounded-xl p-4 text-center"
                    style={{
                      transform: `scale(${interpolate(statProgress, [0, 1], [0.8, 1])})`,
                      opacity: interpolate(statProgress, [0, 0.3], [0, 1], {
                        extrapolateRight: "clamp",
                      }),
                    }}
                  >
                    <p className="text-2xl font-bold text-gray-800">
                      {stat.value}
                    </p>
                    <p className="text-sm text-gray-500">{stat.label}</p>
                  </div>
                );
              })}
            </div>

            {/* Badges */}
            <div>
              <p className="text-sm font-medium text-gray-500 mb-3">
                Achievements Unlocked
              </p>
              <div className="flex gap-3">
                {badges.map((badge, i) => {
                  const badgeProgress = spring({
                    frame: frame - badge.delay,
                    fps,
                    config: { damping: 8, stiffness: 150 },
                  });

                  return (
                    <div
                      key={i}
                      className="flex items-center gap-2 bg-yellow-50 border border-yellow-200 rounded-full px-4 py-2"
                      style={{
                        transform: `scale(${interpolate(badgeProgress, [0, 1], [0, 1])})`,
                        opacity: interpolate(badgeProgress, [0, 0.3], [0, 1], {
                          extrapolateRight: "clamp",
                        }),
                      }}
                    >
                      <span className="text-xl">{badge.icon}</span>
                      <span className="text-sm font-medium text-yellow-800">
                        {badge.label}
                      </span>
                    </div>
                  );
                })}
              </div>
            </div>

            {/* Review button */}
            <div
              style={{
                opacity: interpolate(
                  spring({ frame: frame - 60, fps, config: { damping: 15 } }),
                  [0, 1],
                  [0, 1]
                ),
              }}
            >
              <button className="w-full py-3 bg-blue-500 text-white rounded-xl font-semibold hover:bg-blue-600 transition-colors">
                Review Answers
              </button>
            </div>
          </div>
        </div>
      </ContentCard>
    </AbsoluteFill>
  );
};
