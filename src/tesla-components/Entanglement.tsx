import { AbsoluteFill, useCurrentFrame, spring, useVideoConfig } from "remotion";
import { teslaColors } from "../tesla-styles";

export const Entanglement: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const titleIn = spring({ frame: frame - 8, fps, config: { damping: 15 } });
  const bodyIn = spring({ frame: frame - 35, fps, config: { damping: 14 } });
  const warningIn = spring({ frame: frame - 75, fps, config: { damping: 13 } });

  return (
    <AbsoluteFill>
      <div style={{ height: "100%", display: "flex", flexDirection: "column", justifyContent: "center", alignItems: "center", padding: 80 }}>
        <div style={{ fontSize: 14, letterSpacing: 6, color: teslaColors.cyan, textTransform: "uppercase", marginBottom: 18, opacity: titleIn }}>
          Chapter 07
        </div>
        <h2 style={{ fontSize: 44, fontWeight: 700, color: teslaColors.white, marginBottom: 36, opacity: titleIn }}>
          Entanglement as Shared Constraint
        </h2>

        <p style={{ maxWidth: 820, textAlign: "center", fontSize: 22, lineHeight: 1.7, color: teslaColors.gray, marginBottom: 44, opacity: bodyIn }}>
          The separated excitations may belong to one non-separable configuration of the active medium.
        </p>

        <div
          style={{
            background: "rgba(244, 63, 94, 0.09)",
            border: `1px solid rgba(244, 63, 94, 0.35)`,
            borderRadius: 16,
            padding: "22px 40px",
            maxWidth: 760,
            opacity: warningIn,
            transform: `translateY(${(1 - warningIn) * 18}px)`,
          }}
        >
          <p style={{ margin: 0, fontSize: 20, lineHeight: 1.6, color: teslaColors.white, textAlign: "center" }}>
            A common medium by itself does <strong style={{ color: "#FB7185" }}>not</strong> automatically circumvent Bell’s theorem.
            <br />
            The real challenge is obtaining a joint probability law outside Bell-local factorization while preserving no-signalling.
          </p>
        </div>
      </div>
    </AbsoluteFill>
  );
};
