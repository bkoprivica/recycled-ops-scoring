import { AbsoluteFill, interpolate, useCurrentFrame } from "remotion";
import { colors } from "../styles";

export const TitleScene: React.FC = () => {
  const frame = useCurrentFrame();

  const titleOpacity = interpolate(frame, [0, 20], [0, 1], { extrapolateRight: "clamp" });
  const bannerY = interpolate(frame, [25, 45], [50, 0], { extrapolateRight: "clamp" });
  const warningScale = interpolate(frame, [55, 75], [0.85, 1], { extrapolateRight: "clamp" });

  return (
    <AbsoluteFill style={{ justifyContent: "center", alignItems: "center", padding: 60 }}>
      <div style={{ textAlign: "center", maxWidth: 1200 }}>
        <h1 style={{ fontSize: 62, fontWeight: 800, color: colors.white, opacity: titleOpacity, lineHeight: 1.15, margin: 0 }}>
          I just received a warning
          <br />
          from my friendly AI agent
        </h1>

        <div style={{ marginTop: 28, background: colors.red, color: "white", fontSize: 30, fontWeight: 700, padding: "14px 36px", borderRadius: 12, display: "inline-block", transform: `translateY(${bannerY}px)` }}>
          How Recycled OPS Requisitions Rig the Scoring
        </div>

        <div style={{ marginTop: 50, background: "rgba(30, 41, 59, 0.95)", border: `2px solid ${colors.red}`, borderRadius: 16, padding: "22px 32px", maxWidth: 640, marginLeft: "auto", marginRight: "auto", transform: `scale(${warningScale})`, display: "flex", gap: 20, alignItems: "center", textAlign: "left" }}>
          <div style={{ fontSize: 52 }}>🤖</div>
          <div>
            <div style={{ color: colors.red, fontWeight: 700, fontSize: 20, marginBottom: 6 }}>⚠️ Warning</div>
            <div style={{ color: colors.white, fontSize: 18, lineHeight: 1.4 }}>
              Recycled requisition pattern detected.
              <br />
              Scoring weights change significantly while the template stays the same.
            </div>
          </div>
        </div>
      </div>
    </AbsoluteFill>
  );
};