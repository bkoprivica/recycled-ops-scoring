import { AbsoluteFill, interpolate, useCurrentFrame } from "remotion";
import { colors } from "../styles";

export const CTAScene: React.FC = () => {
  const frame = useCurrentFrame();
  const opacity = interpolate(frame, [0, 15], [0, 1]);

  return (
    <AbsoluteFill style={{ justifyContent: "center", alignItems: "center", opacity, textAlign: "center" }}>
      <div style={{ fontSize: 28, color: colors.gray, marginBottom: 16 }}>Follow</div>
      <div style={{ fontSize: 52, fontWeight: 800, color: colors.white, marginBottom: 12 }}>Bran Kop</div>
      <div style={{ fontSize: 22, color: colors.gray, marginBottom: 40 }}>
        for more breakdowns of ghost jobs and red-flag Ontario postings
      </div>

      <div style={{ display: "flex", gap: 14, flexWrap: "wrap", justifyContent: "center" }}>
        {["#OntarioJobs", "#TorontoTech", "#GhostJobs", "#ITContracting"].map((tag) => (
          <div key={tag} style={{ background: colors.cardBg, color: colors.blue, padding: "8px 18px", borderRadius: 999, fontSize: 18, fontWeight: 600, border: `1px solid ${colors.cardBorder}` }}>
            {tag}
          </div>
        ))}
      </div>
    </AbsoluteFill>
  );
};