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
import { Cursor } from "../components/Cursor";

interface QuizSceneProps {
  showCursor?: boolean;
}

export const QuizScene: React.FC<QuizSceneProps> = ({ showCursor = true }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const questions = [
    {
      question:
        "When you jump off a skateboard, the skateboard moves backward. This is an example of:",
      options: [
        "Newton's First Law",
        "Newton's Second Law",
        "Newton's Third Law",
        "Conservation of Energy",
      ],
      correctIndex: 2,
    },
  ];

  // Cursor animation
  const cursorStartX = 1200;
  const cursorStartY = 400;
  const cursorEndX = 720;
  const cursorEndY = 580; // Third option position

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

  const isClicking = frame >= 60 && frame <= 70;
  const selectedAnswer = frame >= 60 ? 2 : undefined;
  const showResult = frame >= 75;

  return (
    <AbsoluteFill className="flex items-center justify-center">
      {/* Left side tags */}
      <div className="absolute left-12 top-1/2 -translate-y-1/2 flex flex-col gap-3">
        <Tag label="Grade level: 7" delay={0} />
        <Tag label="Interest: Skateboarding" icon="🛹" delay={5} />
      </div>

      <ContentCard title="Quick Quiz" delay={0}>
        <div className="space-y-6">
          <p className="text-lg text-gray-700">{questions[0].question}</p>

          <div className="space-y-3">
            {questions[0].options.map((option, index) => {
              const isSelected = selectedAnswer === index;
              const isCorrect = index === questions[0].correctIndex;

              let bgColor = "bg-gray-50";
              let borderColor = "border-gray-200";
              let textColor = "text-gray-700";

              if (showResult && isSelected) {
                if (isCorrect) {
                  bgColor = "bg-green-100";
                  borderColor = "border-green-500";
                  textColor = "text-green-700";
                } else {
                  bgColor = "bg-red-100";
                  borderColor = "border-red-500";
                  textColor = "text-red-700";
                }
              } else if (isSelected) {
                bgColor = "bg-blue-100";
                borderColor = "border-blue-500";
                textColor = "text-blue-700";
              }

              const optionProgress = spring({
                frame: frame - index * 3,
                fps,
                config: { damping: 12, stiffness: 100 },
              });

              return (
                <div
                  key={index}
                  className={`p-4 rounded-xl border-2 ${bgColor} ${borderColor} ${textColor} transition-all`}
                  style={{
                    transform: `scale(${interpolate(optionProgress, [0, 1], [0.9, isSelected ? 1.02 : 1])})`,
                    opacity: interpolate(optionProgress, [0, 0.3], [0, 1], {
                      extrapolateRight: "clamp",
                    }),
                  }}
                >
                  <div className="flex items-center gap-3">
                    <div
                      className={`w-6 h-6 rounded-full border-2 flex items-center justify-center ${
                        isSelected ? borderColor : "border-gray-300"
                      }`}
                    >
                      {isSelected && (
                        <div
                          className={`w-3 h-3 rounded-full ${
                            showResult && isCorrect
                              ? "bg-green-500"
                              : showResult
                                ? "bg-red-500"
                                : "bg-blue-500"
                          }`}
                        />
                      )}
                    </div>
                    <span className="font-medium">{option}</span>
                    {showResult && isSelected && isCorrect && (
                      <span className="ml-auto text-2xl">✅</span>
                    )}
                  </div>
                </div>
              );
            })}
          </div>

          {showResult && (
            <div
              className="p-4 bg-green-50 rounded-xl border border-green-200"
              style={{
                opacity: interpolate(
                  spring({ frame: frame - 75, fps, config: { damping: 15 } }),
                  [0, 1],
                  [0, 1]
                ),
              }}
            >
              <p className="text-green-700 font-medium">
                🎉 Correct! When you jump off, you push the board backward, and
                the board pushes you forward with equal force.
              </p>
            </div>
          )}
        </div>
      </ContentCard>

      {showCursor && (
        <Cursor x={cursorX} y={cursorY} isClicking={isClicking} />
      )}
    </AbsoluteFill>
  );
};
