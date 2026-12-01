import { AbsoluteFill, interpolate, useCurrentFrame, spring, useVideoConfig } from "remotion";
import { teslaColors } from "../tesla-styles";

export const OrganizedMatter: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const titleIn = spring({ frame: frame - 8, fps, config: { damping: 15 } });
  const card1 = spring({ frame: frame - 40, fps, config: { damping: 14 } });
  const card2 = spring({ frame: frame - 70, fps, config: { damping: 14 } });

  // Slow rotation for the vortex rings
  const rot = interpolate(frame, [0, 400], [0, 25]);

  return (
    <AbsoluteFill style={{ overflow: "hidden" }}>
      {/* Background vortex suggestion */}
      <div style={{ position: "absolute", right: -100, top: "50%", transform: "translateY(-50%)", opacity: 0.35 }}>
        {[1, 2, 3, 4, 5].map((i) => (
          <div
            key={i}
            style={{
              position: "absolute",
              width: 120 + i * 90,
              height: 120 + i * 90,
              borderRadius: "50%",
              border: `1px solid rgba(34, 211, 238, ${0.25 - i * 0.04})`,
              left: "50%",
              top: "50%",
              transform: `translate(-50%, -50%) rotate(${rot + i * 8}deg)`,
            }}
          />
        ))}
      </div>

      <div style={{ height: "100%", display: "flex", flexDirection: "column", justifyContent: "center", padding: "0 100px" }}>
        <div style={{ fontSize: 14, letterSpacing: 6, color: teslaColors.cyan, textTransform: "uppercase", marginBottom: 16, opacity: titleIn }}>
          Chapter 02
        </div>
        <h2 style={{ fontSize: 44, fontWeight: 700, color: teslaColors.white, marginBottom: 50, opacity: titleIn }}>
          Matter as Organized Structure
        </h2>

        <div style={{ display: "flex", gap: 36 }}>
          <div
            style={{
              flex: 1,
              background: teslaColors.card,
              border: `1px solid ${teslaColors.cardBorder}`,
              borderRadius: 20,
              padding: 36,
              opacity: card1,
              transform: `translateY(${(1 - card1) * 30}px)`,
              backdropFilter: "blur(10px)",
            }}
          >
            <div style={{ fontSize: 32, marginBottom: 18 }}>🌀</div>
            <h3 style={{ color: teslaColors.white, fontSize: 23, marginBottom: 14 }}>Whirlpool Analogy</h3>
            <p style={{ color: teslaColors.gray, fontSize: 18, lineHeight: 1.6, margin: 0 }}>
              A whirlpool appears to be an individual object, yet the water molecules composing it continually change. Its identity lies in a pattern of circulation.
            </p>
          </div>

          <div
            style={{
              flex: 1,
              background: teslaColors.card,
              border: `1px solid ${teslaColors.cardBorder}`,
              borderRadius: 20,
              padding: 36,
              opacity: card2,
              transform: `translateY(${(1 - card2) * 30}px)`,
              backdropFilter: "blur(10px)",
            }}
          >
            <div style={{ fontSize: 32, marginBottom: 18 }}>✨</div>
            <h3 style={{ color: teslaColors.white, fontSize: 23, marginBottom: 14 }}>Persistent Configuration</h3>
            <p style={{ color: teslaColors.gray, fontSize: 18, lineHeight: 1.6, margin: 0 }}>
              In Tesla-DG, a material particle is a localized, persistent configuration of the active medium — not an isolated piece of its substrate.
            </p>
          </div>
        </div>
      </div>
    </AbsoluteFill>
  );
};
