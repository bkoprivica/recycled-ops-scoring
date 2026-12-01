import { AbsoluteFill, useCurrentFrame, spring, useVideoConfig } from "remotion";
import { teslaColors } from "../tesla-styles";

export const Gravity: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const titleIn = spring({ frame: frame - 8, fps, config: { damping: 15 } });
  const bodyIn = spring({ frame: frame - 35, fps, config: { damping: 14 } });
  const highlightIn = spring({ frame: frame - 80, fps, config: { damping: 13 } });

  return (
    <AbsoluteFill>
      <div style={{ height: "100%", display: "flex", flexDirection: "column", justifyContent: "center", alignItems: "center", padding: 80 }}>
        <div style={{ fontSize: 14, letterSpacing: 6, color: teslaColors.cyan, textTransform: "uppercase", marginBottom: 18, opacity: titleIn }}>
          Chapter 03
        </div>
        <h2 style={{ fontSize: 46, fontWeight: 700, color: teslaColors.white, marginBottom: 36, opacity: titleIn }}>
          Gravity Without Curvature
        </h2>

        <p style={{ maxWidth: 820, textAlign: "center", fontSize: 23, lineHeight: 1.7, color: teslaColors.gray, marginBottom: 48, opacity: bodyIn }}>
          Tesla envisaged a field of force associated with an underlying physical medium rather than the curvature of spacetime.
        </p>

        <div
          style={{
            maxWidth: 780,
            background: teslaColors.card,
            border: `1px solid ${teslaColors.cardBorder}`,
            borderRadius: 18,
            padding: "28px 40px",
            opacity: highlightIn,
            transform: `translateY(${(1 - highlightIn) * 20}px)`,
            backdropFilter: "blur(10px)",
          }}
        >
          <p style={{ margin: 0, fontSize: 21, lineHeight: 1.65, color: teslaColors.white, textAlign: "center" }}>
            When a material object gains momentum, another part of a closed system must lose it.
            <br />
            <span style={{ color: teslaColors.cyan }}>Pressure and stresses</span> supply possible channels for that exchange.
          </p>
        </div>
      </div>
    </AbsoluteFill>
  );
};
