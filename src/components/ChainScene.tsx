import { AbsoluteFill, interpolate, spring, useCurrentFrame, useVideoConfig } from "remotion";
import { colors } from "../styles";

const items = [
  "RQ09156",
  "RQ09719 / RQ09776 / RQ09807",
  "RQ11173",
  "RQ11824",
  "RQ11876",
];

export const ChainScene: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  return (
    <AbsoluteFill style={{ justifyContent: "center", alignItems: "center", padding: 40 }}>
      <h2 style={{ color: colors.white, fontSize: 36, fontWeight: 700, marginBottom: 50, opacity: interpolate(frame, [0, 15], [0, 1]) }}>
        The 222 Jarvis “Strategist” Chain
      </h2>

      <div style={{ display: "flex", alignItems: "center", gap: 14, flexWrap: "wrap", justifyContent: "center" }}>
        {items.map((rq, i) => {
          const delay = i * 14;
          const scale = spring({ frame: frame - delay, fps, config: { damping: 14, stiffness: 120 } });
          const isLast = i === items.length - 1;

          return (
            <div key={rq} style={{ display: "flex", alignItems: "center", gap: 12 }}>
              <div style={{ background: isLast ? colors.red : colors.cardBg, border: `2px solid ${isLast ? colors.red : colors.blue}`, color: colors.white, padding: "16px 22px", borderRadius: 12, fontWeight: 700, fontSize: 20, transform: `scale(${scale})`, boxShadow: isLast ? `0 0 28px ${colors.red}66` : "none" }}>
                {rq}
              </div>
              {i < items.length - 1 && <div style={{ color: colors.gray, fontSize: 28, opacity: scale }}>→</div>}
            </div>
          );
        })}
      </div>

      <div style={{ marginTop: 55, background: colors.red, color: "white", padding: "12px 32px", borderRadius: 999, fontWeight: 700, fontSize: 22, opacity: interpolate(frame, [80, 100], [0, 1]) }}>
        Same template, recycled
      </div>
    </AbsoluteFill>
  );
};