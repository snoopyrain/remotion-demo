import React from "react";
import {
  useCurrentFrame,
  useVideoConfig,
  spring,
  interpolate,
  AbsoluteFill,
  Sequence,
} from "remotion";
import { ContentCard } from "../components/ContentCard";
import { Tag } from "../components/Tag";

const FeatureTab: React.FC<{
  icon: string;
  label: string;
  isActive: boolean;
  delay: number;
}> = ({ icon, label, isActive, delay }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const progress = spring({
    frame: frame - delay,
    fps,
    config: { damping: 12, stiffness: 100 },
  });

  return (
    <div
      className={`
        flex items-center gap-2 px-4 py-2 rounded-lg transition-all
        ${isActive ? "bg-blue-500 text-white" : "bg-gray-100 text-gray-600"}
      `}
      style={{
        transform: `scale(${interpolate(progress, [0, 1], [0.8, 1])})`,
        opacity: interpolate(progress, [0, 0.3], [0, 1], {
          extrapolateRight: "clamp",
        }),
      }}
    >
      <span>{icon}</span>
      <span className="font-medium">{label}</span>
    </div>
  );
};

interface FeatureShowcaseProps {
  activeFeature?: "text" | "video" | "audio" | "mindmap";
}

export const FeatureShowcase: React.FC<FeatureShowcaseProps> = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  // Determine active feature based on frame
  const getActiveFeature = () => {
    if (frame < 90) return "text";
    if (frame < 180) return "video";
    if (frame < 270) return "audio";
    return "mindmap";
  };

  const activeFeature = getActiveFeature();

  const features = [
    { id: "text", icon: "📝", label: "Text" },
    { id: "video", icon: "🎬", label: "Video" },
    { id: "audio", icon: "🎧", label: "Audio" },
    { id: "mindmap", icon: "🧠", label: "Mindmap" },
  ];

  return (
    <AbsoluteFill className="flex items-center justify-center">
      {/* Left side tags */}
      <div className="absolute left-12 top-1/2 -translate-y-1/2 flex flex-col gap-3">
        <Tag label="Grade level: 7" delay={0} />
        <Tag label="Interest: Skateboarding" icon="🛹" delay={5} />
      </div>

      {/* Main content */}
      <ContentCard delay={0}>
        {/* Feature tabs */}
        <div className="flex gap-3 mb-6">
          {features.map((feature, index) => (
            <FeatureTab
              key={feature.id}
              icon={feature.icon}
              label={feature.label}
              isActive={activeFeature === feature.id}
              delay={index * 5}
            />
          ))}
        </div>

        {/* Feature content */}
        <div className="relative h-80">
          {activeFeature === "text" && <TextFeature />}
          {activeFeature === "video" && <VideoFeature />}
          {activeFeature === "audio" && <AudioFeature />}
          {activeFeature === "mindmap" && <MindmapFeature />}
        </div>
      </ContentCard>
    </AbsoluteFill>
  );
};

const TextFeature: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const progress = spring({
    frame,
    fps,
    config: { damping: 15, stiffness: 100 },
  });

  return (
    <div
      className="space-y-4"
      style={{
        opacity: interpolate(progress, [0, 0.3], [0, 1], {
          extrapolateRight: "clamp",
        }),
        transform: `translateY(${interpolate(progress, [0, 1], [20, 0])}px)`,
      }}
    >
      <h3 className="text-xl font-bold text-gray-800">
        Newton's Third Law & Skateboarding
      </h3>
      <p className="text-gray-600 leading-relaxed">
        When you push your foot against the ground to propel your skateboard,
        the ground pushes back with an equal force. This is why you move
        forward!
      </p>
      <div className="flex items-center gap-4 p-4 bg-blue-50 rounded-xl">
        <span className="text-4xl">🛹</span>
        <div>
          <p className="font-medium">Ollie Physics</p>
          <p className="text-sm text-gray-500">
            The tail hits the ground, ground pushes back, and you fly!
          </p>
        </div>
      </div>
    </div>
  );
};

const VideoFeature: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const progress = spring({
    frame,
    fps,
    config: { damping: 15, stiffness: 100 },
  });

  return (
    <div
      className="flex items-center justify-center h-full"
      style={{
        opacity: interpolate(progress, [0, 0.3], [0, 1], {
          extrapolateRight: "clamp",
        }),
        transform: `scale(${interpolate(progress, [0, 1], [0.9, 1])})`,
      }}
    >
      <div className="relative w-full h-64 bg-gradient-to-br from-purple-500 to-blue-500 rounded-2xl overflow-hidden">
        <div className="absolute inset-0 flex items-center justify-center">
          <div className="w-20 h-20 bg-white/30 backdrop-blur rounded-full flex items-center justify-center">
            <div className="w-0 h-0 border-t-8 border-t-transparent border-l-12 border-l-white border-b-8 border-b-transparent ml-1" />
          </div>
        </div>
        <div className="absolute bottom-4 left-4 text-white">
          <p className="font-bold">Pro Skaters Explain Physics</p>
          <p className="text-sm opacity-80">3:24</p>
        </div>
      </div>
    </div>
  );
};

const AudioFeature: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const progress = spring({
    frame,
    fps,
    config: { damping: 15, stiffness: 100 },
  });

  // Audio waveform animation
  const bars = Array.from({ length: 40 }, (_, i) => {
    const height = 20 + Math.sin((frame + i * 5) / 10) * 30 + Math.random() * 20;
    return height;
  });

  return (
    <div
      className="space-y-6"
      style={{
        opacity: interpolate(progress, [0, 0.3], [0, 1], {
          extrapolateRight: "clamp",
        }),
      }}
    >
      <div className="flex items-center gap-4">
        <div className="w-16 h-16 bg-green-500 rounded-xl flex items-center justify-center">
          <span className="text-3xl">🎧</span>
        </div>
        <div>
          <p className="font-bold text-gray-800">Audio Lesson</p>
          <p className="text-sm text-gray-500">Newton's Laws for Skaters</p>
        </div>
      </div>

      {/* Waveform */}
      <div className="flex items-center justify-center gap-1 h-24 bg-gray-50 rounded-xl p-4">
        {bars.map((height, i) => (
          <div
            key={i}
            className="w-1.5 bg-green-500 rounded-full"
            style={{ height: `${height}%` }}
          />
        ))}
      </div>

      <div className="flex items-center gap-4">
        <div className="w-12 h-12 bg-gray-200 rounded-full flex items-center justify-center">
          <span>⏸️</span>
        </div>
        <div className="flex-1 h-2 bg-gray-200 rounded-full overflow-hidden">
          <div
            className="h-full bg-green-500 rounded-full"
            style={{ width: `${(frame / 90) * 100}%` }}
          />
        </div>
        <span className="text-sm text-gray-500">1:24 / 4:30</span>
      </div>
    </div>
  );
};

const MindmapFeature: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const progress = spring({
    frame,
    fps,
    config: { damping: 15, stiffness: 100 },
  });

  const nodes = [
    { x: 50, y: 50, label: "Newton's Laws", size: "lg" },
    { x: 20, y: 30, label: "1st Law", size: "md" },
    { x: 80, y: 30, label: "2nd Law", size: "md" },
    { x: 50, y: 80, label: "3rd Law", size: "md" },
    { x: 30, y: 70, label: "Skateboarding", size: "sm" },
  ];

  return (
    <div
      className="relative h-full"
      style={{
        opacity: interpolate(progress, [0, 0.3], [0, 1], {
          extrapolateRight: "clamp",
        }),
      }}
    >
      <svg className="absolute inset-0 w-full h-full">
        <line x1="50%" y1="50%" x2="20%" y2="30%" stroke="#94a3b8" strokeWidth="2" />
        <line x1="50%" y1="50%" x2="80%" y2="30%" stroke="#94a3b8" strokeWidth="2" />
        <line x1="50%" y1="50%" x2="50%" y2="80%" stroke="#94a3b8" strokeWidth="2" />
        <line x1="50%" y1="80%" x2="30%" y2="70%" stroke="#94a3b8" strokeWidth="2" />
      </svg>

      {nodes.map((node, i) => {
        const nodeProgress = spring({
          frame: frame - i * 5,
          fps,
          config: { damping: 10, stiffness: 150 },
        });

        const sizeClasses = {
          lg: "w-32 h-12 text-sm",
          md: "w-24 h-10 text-xs",
          sm: "w-20 h-8 text-xs",
        };

        return (
          <div
            key={i}
            className={`absolute bg-white rounded-lg shadow-lg flex items-center justify-center font-medium text-gray-700 ${sizeClasses[node.size as keyof typeof sizeClasses]}`}
            style={{
              left: `${node.x}%`,
              top: `${node.y}%`,
              transform: `translate(-50%, -50%) scale(${interpolate(nodeProgress, [0, 1], [0, 1])})`,
            }}
          >
            {node.label}
          </div>
        );
      })}
    </div>
  );
};
