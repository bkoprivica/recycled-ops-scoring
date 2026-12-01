import { AbsoluteFill, interpolate, useCurrentFrame } from "remotion";
import { colors } from "../styles";

const left = [
  { label: "Application Portfolio Management", value: 35, highlight: true },
  { label: "TSA Evolution & Roadmaps", value: 15, highlight: false },
  { label: "Enterprise Architecture", value: 20, highlight: false },
  { label: "Other (Governance, Reporting…)", value: 30, highlight: false },
];

const right = [
  { label: "Application Portfolio Management", value: 15, highlight: false },
  { label: "TSA Evolution & Roadmaps", value: 49, highlight: true },
  { label: "Enterprise Architecture", value: 16, highlight: false },
  { label: "Other (Governance, Reporting…)", value: 20, highlight: false },
];

export const ComparisonScene: React.FC = () => {
  const frame = useCurrentFrame();
  const progress = interpolate(frame, [10, 70], [0, 1], { extrapolateRight: "clamp" });

  return (
    <AbsoluteFill style={{ padding: 50, justifyContent: "center" }}>
      <div style={{ display: "flex", gap: 36, alignItems: "stretch" }}>
        <div style={{ flex: 1, background: colors.cardBg, borderRadius: 18, padding: 28, border: `2px solid ${colors.cardBorder}` }}>
          <div style={{ fontSize: 22, fontWeight: 700, color: colors.white, marginBottom: 22 }}>
            RQ11824: <span style={{ color: colors.red }}>35%</span> Application Portfolio Management
          </div>
          {left.map((w, i) => (
            <div key={i} style={{ marginBottom: 18 }}>
              <div style={{ display: "flex", justifyContent: "space-between", marginBottom: 6, fontSize: 15 }}>
                <span style={{ color: colors.gray }}>{w.label}</span>
                <span style={{ color: w.highlight ? colors.red : colors.blue, fontWeight: 700 }}>{w.value}%</span>
              </div>
              <div style={{ height: 11, background: "#334155", borderRadius: 6, overflow: "hidden" }}>
                <div style={{ height: "100%", width: `${w.value * progress}%`, background: w.highlight ? colors.red : colors.blue, borderRadius: 6 }} />
              </div>
            </div>
          ))}
        </div>

        <div style={{ display: "flex", alignItems: "center", fontSize: 42, color: colors.white }}>≫</div>

        <div style={{ flex: 1, background: colors.cardBg, borderRadius: 18, padding: 28, border: `2px solid ${colors.cardBorder}` }}>
          <div style={{ fontSize: 22, fontWeight: 700, color: colors.white, marginBottom: 22 }}>
            RQ11876: <span style={{ color: colors.red }}>49%</span> TSA Evolution & Roadmaps
          </div>
          {right.map((w, i) => (
            <div key={i} style={{ marginBottom: 18 }}>
              <div style={{ display: "flex", justifyContent: "space-between", marginBottom: 6, fontSize: 15 }}>
                <span style={{ color: colors.gray }}>{w.label}</span>
                <span style={{ color: w.highlight ? colors.red : colors.blue, fontWeight: 700 }}>{w.value}%</span>
              </div>
              <div style={{ height: 11, background: "#334155", borderRadius: 6, overflow: "hidden" }}>
                <div style={{ height: "100%", width: `${w.value * progress}%`, background: w.highlight ? colors.red : colors.blue, borderRadius: 6 }} />
              </div>
            </div>
          ))}
        </div>
      </div>
    </AbsoluteFill>
  );
};