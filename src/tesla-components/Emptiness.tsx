import { AbsoluteFill, interpolate, useCurrentFrame, spring, useVideoConfig } from "remotion";
import { teslaColors } from "../tesla-styles";

export const Emptiness: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const titleIn = spring({ frame: frame - 10, fps, config: { damping: 16 } });
  const bodyIn = spring({ frame: frame - 35, fps, config: { damping: 15 } });

  return (
    <AbsoluteFill style={{ overflow: "hidden" }}>
      {/* Soft top glow */}
      <div
        style={{
          position: "absolute",
          top: -200,
          left: "50%",
          transform: "translateX(-50%)",
          width: 1000,
          height: 600,
          background: `radial-gradient(ellipse, ${teslaColors.cyanGlow} 0%, transparent 70%)`,
          opacity: 0.6,
        }}
      />

      <div style={{ height: "100%", display: "flex", flexDirection: "column", justifyContent: "center", alignItems: "center", padding: 80 }}>
        <div
          style={{
            fontSize: 14,
            letterSpacing: 6,
            color: teslaColors.cyan,
            textTransform: "uppercase",
            marginBottom: 20,
            opacity: titleIn,
          }}
        >
          Chapter 01
        </div>

        <h2
          style={{
            fontSize: 48,
            fontWeight: 700,
            color: teslaColors.white,
            marginBottom: 40,
            opacity: titleIn,
            transform: `translateY(${(1 - titleIn) * 25}px)`,
          }}
        >
          The Emptiness of Empty Space
        </h2>

        <div
          style={{
            maxWidth: 860,
            textAlign: "center",
            opacity: bodyIn,
            transform: `translateY(${(1 - bodyIn) * 20}px)`,
          }}
        >
          <p style={{ fontSize: 24, lineHeight: 1.7, color: teslaColors.gray, marginBottom: 28 }}>
            The vacuum of quantum field theory is not the philosophical idea of absolute nothingness.
          </p>
          <p style={{ fontSize: 24, lineHeight: 1.7, color: teslaColors.white }}>
            Quantum fields possess a vacuum state with measurable consequences.
            <br />
            This distinction motivates a different kind of investigation.
          </p>
        </div>
      </div>
    </AbsoluteFill>
  );
};
