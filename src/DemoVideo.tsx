import React from "react";
import { AbsoluteFill, Sequence } from "remotion";
import { Background } from "./components/Background";
import { ScaleTransition } from "./components/Transition";
import { GradeSelection } from "./scenes/GradeSelection";
import { InterestSelection } from "./scenes/InterestSelection";
import { ContentLoading } from "./scenes/ContentLoading";
import { FeatureShowcase } from "./scenes/FeatureShowcase";
import { QuizScene } from "./scenes/QuizScene";
import { ResultsScene } from "./scenes/ResultsScene";

export const DemoVideo: React.FC = () => {
  // Timeline configuration (in frames at 30fps)
  // Overlapping scenes slightly for smoother transitions
  const timeline = {
    gradeSelection: { start: 0, duration: 70 }, // 0-2.3 seconds
    interestSelection: { start: 60, duration: 70 }, // 2-4.3 seconds
    contentLoading: { start: 120, duration: 70 }, // 4-6.3 seconds
    featureShowcase: { start: 180, duration: 370 }, // 6-18.3 seconds
    quiz: { start: 540, duration: 130 }, // 18-22.3 seconds
    results: { start: 660, duration: 240 }, // 22-30 seconds
  };

  return (
    <AbsoluteFill>
      {/* Animated gradient background */}
      <Background />

      {/* Scene 1: Grade Selection */}
      <Sequence
        from={timeline.gradeSelection.start}
        durationInFrames={timeline.gradeSelection.duration}
      >
        <ScaleTransition>
          <GradeSelection showCursor={true} />
        </ScaleTransition>
      </Sequence>

      {/* Scene 2: Interest Selection */}
      <Sequence
        from={timeline.interestSelection.start}
        durationInFrames={timeline.interestSelection.duration}
      >
        <ScaleTransition>
          <InterestSelection showCursor={true} gradeTag={true} />
        </ScaleTransition>
      </Sequence>

      {/* Scene 3: Content Loading / Personalization */}
      <Sequence
        from={timeline.contentLoading.start}
        durationInFrames={timeline.contentLoading.duration}
      >
        <ScaleTransition>
          <ContentLoading showCursor={true} />
        </ScaleTransition>
      </Sequence>

      {/* Scene 4: Feature Showcase (Text, Video, Audio, Mindmap) */}
      <Sequence
        from={timeline.featureShowcase.start}
        durationInFrames={timeline.featureShowcase.duration}
      >
        <ScaleTransition>
          <FeatureShowcase />
        </ScaleTransition>
      </Sequence>

      {/* Scene 5: Quiz */}
      <Sequence
        from={timeline.quiz.start}
        durationInFrames={timeline.quiz.duration}
      >
        <ScaleTransition>
          <QuizScene showCursor={true} />
        </ScaleTransition>
      </Sequence>

      {/* Scene 6: Results */}
      <Sequence
        from={timeline.results.start}
        durationInFrames={timeline.results.duration}
      >
        <ScaleTransition>
          <ResultsScene />
        </ScaleTransition>
      </Sequence>
    </AbsoluteFill>
  );
};
