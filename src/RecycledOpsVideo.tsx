import { AbsoluteFill, Sequence, Audio, staticFile } from "remotion";
import { TitleScene } from "./components/TitleScene";
import { ChainScene } from "./components/ChainScene";
import { ComparisonScene } from "./components/ComparisonScene";
import { PatternScene } from "./components/PatternScene";
import { CTAScene } from "./components/CTAScene";
import { colors } from "./styles";

export const FPS = 30;

// Narration length (seconds) from ffprobe
const NARRATION_SECONDS = 46.367347;

// 1 = normal speed. Try 1.1 to 1.15 for a tighter video (keep under ~1.25).
export const NARRATION_RATE = 1;

// Pad at the end so narration is never cut off
const TAIL_SECONDS = 0.5;

export const TOTAL_FRAMES = Math.ceil(
  (NARRATION_SECONDS / NARRATION_RATE + TAIL_SECONDS) * FPS
);

// Your original scene lengths, used as proportions
const WEIGHTS = [150, 210, 240, 150, 90];
const WEIGHT_SUM = WEIGHTS.reduce((a, b) => a + b, 0); // 840

// Turn weights into [from, duration] pairs that exactly fill TOTAL_FRAMES
const scenes = (() => {
  let cumulative = 0;
  let prevEnd = 0;
  return WEIGHTS.map((w) => {
    cumulative += w;
    const end = Math.round((cumulative / WEIGHT_SUM) * TOTAL_FRAMES);
    const from = prevEnd;
    prevEnd = end;
    return { from, duration: end - from };
  });
})();

export const RecycledOpsVideo: React.FC = () => {
  return (
    <AbsoluteFill
      style={{ backgroundColor: colors.bg, fontFamily: "Inter, system-ui" }}
    >
      {/* Narration */}
      <Audio
        src={staticFile("narration.mp3")}
        playbackRate={NARRATION_RATE}
      />

      <Sequence from={scenes[0].from} durationInFrames={scenes[0].duration}>
        <TitleScene />
      </Sequence>

      <Sequence from={scenes[1].from} durationInFrames={scenes[1].duration}>
        <ChainScene />
      </Sequence>

      <Sequence from={scenes[2].from} durationInFrames={scenes[2].duration}>
        <ComparisonScene />
      </Sequence>

      <Sequence from={scenes[3].from} durationInFrames={scenes[3].duration}>
        <PatternScene />
      </Sequence>

      <Sequence from={scenes[4].from} durationInFrames={scenes[4].duration}>
        <CTAScene />
      </Sequence>
    </AbsoluteFill>
  );
};