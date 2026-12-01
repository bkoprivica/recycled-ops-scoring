import { AbsoluteFill, useCurrentFrame, spring, useVideoConfig, interpolate } from "remotion";
import { teslaColors } from "../tesla-styles";

export const Closing: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const titleIn = spring({ frame: frame - 10, fps, config: { damping: 15 } });
  const bodyIn = spring({ frame: frame - 45, fps, config: { damping: 14 } });
  const finalIn = spring({ frame: frame - 90, fps, config: { damping: 13 } });

  const glowPulse = interpolate(frame, [100, 160, 220], [0.4, 0.7, 0.4], { extrapolateRight: "clamp" });

  return (
    <AbsoluteFill style={{ overflow: "hidden" }}>
      {/* Final soft glow */}
      <div
        style={{
          position: "absolute",
          width: 900,
          height: 900,
          left: "50%",
          top: "50%",
          transform: "translate(-50%, -50%)",
          background: `radial-gradient(circle, rgba(34, 211, 238, ${glowPulse * 0.2}) 0%, transparent 70%)`,
        }}
      />

      <div style={{ height: "100%", display: "flex", flexDirection: "column", justifyContent: "center", alignItems: "center", padding: 80, position: "relative", zIndex: 2 }}>
        <h2
          style={{
            fontSize: 34,
            fontWeight: 600,
            color: teslaColors.white,
            marginBottom: 40,
            textAlign: "center",
            maxWidth: 900,
            lineHeight: 1.4,
            opacity: titleIn,
          }}
        >
          Nearly ninety years after Tesla announced his Dynamic Theory of Gravity…
        </h2>

        <p
          style={{
            maxWidth: 820,
            textAlign: "center",
            fontSize: 22,
            lineHeight: 1.7,
            color: teslaColors.gray,
            marginBottom: 50,
            opacity: bodyIn,
          }}
        >
          The most compelling aspect of his unfinished idea is not that it promises a simple answer to all of physics.
          It is that it asks us to investigate the physical structure supporting the patterns we call matter.
        </p>

        <div
          style={{
            maxWidth: 780,
            background: "rgba(34, 211, 238, 0.08)",
            border: `1px solid rgba(34, 211, 238, 0.3)`,
            borderRadius: 18,
            padding: "28px 44px",
            opacity: finalIn,
            transform: `translateY(${(1 - finalIn) * 20}px)`,
          }}
        >
          <p style={{ margin: 0, fontSize: 22, lineHeight: 1.65, color: teslaColors.white, textAlign: "center" }}>
            A universe whose deepest physical properties lie in the{" "}
            <span style={{ color: teslaColors.cyan, fontWeight: 600 }}>laws of organization</span> themselves.
          </p>
        </div>
      </div>
    </AbsoluteFill>
  );
};
