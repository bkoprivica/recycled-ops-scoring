import { AbsoluteFill, useCurrentFrame, spring, useVideoConfig } from "remotion";
import { teslaColors } from "../tesla-styles";

export const Memory: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const titleIn = spring({ frame: frame - 8, fps, config: { damping: 15 } });
  const bodyIn = spring({ frame: frame - 35, fps, config: { damping: 14 } });
  const tagIn = spring({ frame: frame - 70, fps, config: { damping: 13 } });

  return (
    <AbsoluteFill>
      <div style={{ height: "100%", display: "flex", flexDirection: "column", justifyContent: "center", alignItems: "center", padding: 80 }}>
        <div style={{ fontSize: 14, letterSpacing: 6, color: teslaColors.cyan, textTransform: "uppercase", marginBottom: 18, opacity: titleIn }}>
          Chapter 05
        </div>
        <h2 style={{ fontSize: 46, fontWeight: 700, color: teslaColors.white, marginBottom: 36, opacity: titleIn }}>
          A Universe That Remembers
        </h2>

        <p style={{ maxWidth: 860, textAlign: "center", fontSize: 22, lineHeight: 1.7, color: teslaColors.gray, marginBottom: 44, opacity: bodyIn }}>
          Some of the organization imparted to the surrounding active medium may persist after the source conditions change.
          The present state of a galaxy would then depend on its past — not only on its instantaneous distribution of ordinary matter.
        </p>

        <div
          style={{
            background: "rgba(251, 191, 36, 0.08)",
            border: `1px solid rgba(251, 191, 36, 0.3)`,
            borderRadius: 16,
            padding: "18px 36px",
            opacity: tagIn,
            transform: `translateY(${(1 - tagIn) * 18}px)`,
          }}
        >
          <span style={{ color: teslaColors.gold, fontWeight: 600, fontSize: 18 }}>Key challenge → </span>
          <span style={{ color: teslaColors.white, fontSize: 18 }}>flat rotation curves + Bullet Cluster observations</span>
        </div>
      </div>
    </AbsoluteFill>
  );
};
