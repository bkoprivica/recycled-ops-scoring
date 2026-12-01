import { AbsoluteFill, interpolate, useCurrentFrame } from "remotion";
import { colors } from "../styles";

export const PatternScene: React.FC = () => {
  const frame = useCurrentFrame();
  const opacity = interpolate(frame, [0, 20], [0, 1]);

  return (
    <AbsoluteFill style={{ justifyContent: "center", alignItems: "center", opacity }}>
      <div style={{ display: "flex", gap: 40, maxWidth: 1200 }}>
        <div style={{ flex: 1, background: "#7F1D1D", borderRadius: 16, padding: 32 }}>
          <h3 style={{ color: "white", margin: "0 0 18px 0", fontSize: 24 }}>What this pattern may indicate</h3>
          <ul style={{ color: "white", fontSize: 20, lineHeight: 1.6, paddingLeft: 22, margin: 0 }}>
            <li style={{ marginBottom: 10 }}>Scoring matrix tailored to fit a preferred candidate</li>
            <li>Sequential competitions re-papering existing EA seats</li>
          </ul>
        </div>

        <div style={{ flex: 1, background: colors.cardBg, borderRadius: 16, padding: 32, border: `2px solid ${colors.cardBorder}` }}>
          <h3 style={{ color: "white", margin: "0 0 18px 0", fontSize: 24 }}>Why it matters</h3>
          <p style={{ color: colors.gray, fontSize: 20, lineHeight: 1.55, margin: 0 }}>
            Independent contractors waste hours tailoring resumes for postings that may already be{" "}
            <span style={{ color: colors.red, fontWeight: 700 }}>wired</span>.
          </p>
        </div>
      </div>
    </AbsoluteFill>
  );
};