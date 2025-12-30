import React from "react";
import {
  useCurrentFrame,
  useVideoConfig,
  spring,
  interpolate,
  AbsoluteFill,
} from "remotion";
import { ContentCard } from "../components/ContentCard";
import { Button } from "../components/Button";
import { Tag } from "../components/Tag";
import { Cursor } from "../components/Cursor";

interface ContentLoadingProps {
  showCursor?: boolean;
}

export const ContentLoading: React.FC<ContentLoadingProps> = ({
  showCursor = true,
}) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  // Cursor moves to Personalize button
  const cursorStartX = 1200;
  const cursorStartY = 400;
  const cursorEndX = 960;
  const cursorEndY = 650;

  const cursorProgress = spring({
    frame: frame - 30,
    fps,
    config: {
      damping: 20,
      stiffness: 80,
    },
  });

  const cursorX = interpolate(cursorProgress, [0, 1], [cursorStartX, cursorEndX]);
  const cursorY = interpolate(cursorProgress, [0, 1], [cursorStartY, cursorEndY]);

  const isClicking = frame >= 50 && frame <= 60;

  return (
    <AbsoluteFill className="flex items-center justify-center">
      {/* Left side tags */}
      <div className="absolute left-12 top-1/2 -translate-y-1/2 flex flex-col gap-3">
        <Tag label="Grade level: 7" delay={0} />
        <Tag label="Interest: Skateboarding" icon="🛹" delay={5} />
      </div>

      {/* Main content card */}
      <ContentCard title="Newton's Third Law" delay={0}>
        <div className="space-y-6">
          <p className="text-gray-600 text-lg leading-relaxed">
            For every action, there is an equal and opposite reaction. This
            fundamental principle of physics explains why when you push against
            a wall, the wall pushes back against you with equal force.
          </p>

          <div className="flex items-center gap-4 mt-8">
            <div className="w-16 h-16 rounded-xl bg-blue-100 flex items-center justify-center">
              <span className="text-3xl">🛹</span>
            </div>
            <div>
              <p className="font-medium text-gray-800">
                Personalized for skateboarding
              </p>
              <p className="text-sm text-gray-500">
                Learn physics through examples you love
              </p>
            </div>
          </div>

          <div className="flex justify-center mt-8">
            <Button
              label="Personalize My Learning"
              variant="primary"
              size="lg"
              isClicked={isClicking}
              delay={20}
            />
          </div>
        </div>
      </ContentCard>

      {showCursor && (
        <Cursor x={cursorX} y={cursorY} isClicking={isClicking} />
      )}
    </AbsoluteFill>
  );
};
