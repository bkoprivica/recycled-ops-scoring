import { AbsoluteFill, interpolate, useCurrentFrame, spring, useVideoConfig } from "remotion";
import { teslaColors } from "../tesla-styles";

export const Opening: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const titleIn = spring({ frame: frame - 15, fps, config: { damping: 18, stiffness: 80 } });
  const subIn = spring({ frame: frame - 45, fps, config: { damping: 16 } });
  const cardIn = spring({ frame: frame - 160, fps, config: { damping: 14 } });

  // Subtle rotating glow
  const rotate = interpolate(frame, [0, 300], [0, 15]);

  return (
    <AbsoluteFill style={{ overflow: "hidden" }}>
      {/* Large soft radial field */}
      <div
        style={{
          position: "absolute",
          width: 1400,
          height: 1400,
          left: "50%",
          top: "45%",
          transform: `translate(-50%, -50%) rotate(${rotate}deg)`,
          background: `radial-gradient(circle, ${teslaColors.cyanGlow} 0%, transparent 65%)`,
          opacity: 0.9,
        }}
      />

      {/* Concentric rings (vortex suggestion) */}
      {[1, 2, 3, 4].map((i) => (
        <div
          key={i}
          style={{
            position: "absolute",
            left: "50%",
            top: "45%",
            width: 280 + i * 160,
            height: 280 + i * 160,
            borderRadius: "50%",
            border: `1px solid rgba(34, 211, 238, ${0.08 - i * 0.015})`,
            transform: "translate(-50%, -50%)",
          }}
        />
      ))}

      <div style={{ position: "relative", zIndex: 10, height: "100%", display: "flex", flexDirection: "column", justifyContent: "center", alignItems: "center", padding: 60 }}>
        <div
          style={{
            fontSize: 15,
            letterSpacing: 8,
            color: teslaColors.cyan,
            textTransform: "uppercase",
            marginBottom: 28,
            opacity: titleIn,
            transform: `translateY(${(1 - titleIn) * 20}px)`,
          }}
        >
          Tesla Dynamic Gravitation
        </div>

        <h1
          style={{
            fontSize: 68,
            fontWeight: 800,
            color: teslaColors.white,
            textAlign: "center",
            lineHeight: 1.12,
            margin: 0,
            opacity: titleIn,
            transform: `translateY(${(1 - titleIn) * 30}px)`,
          }}
        >
          The Mathematics of
          <br />
          <span style={{ color: teslaColors.cyan }}>Tesla’s Luminous Ether</span>
        </h1>

        <div
          style={{
            marginTop: 32,
            fontSize: 22,
            color: teslaColors.gray,
            opacity: subIn,
            transform: `translateY(${(1 - subIn) * 20}px)`,
          }}
        >
          From tubes of force to quantum coherence
        </div>

        <div
          style={{
            marginTop: 70,
            maxWidth: 780,
            background: teslaColors.card,
            border: `1px solid ${teslaColors.cardBorder}`,
            borderRadius: 20,
            padding: "26px 40px",
            opacity: cardIn,
            transform: `translateY(${(1 - cardIn) * 25}px)`,
            backdropFilter: "blur(12px)",
          }}
        >
          <p style={{ margin: 0, fontSize: 20, lineHeight: 1.6, color: teslaColors.white, textAlign: "center" }}>
            A single conjecture: matter and some of its interactions may be manifestations of persistent organization in an active physical medium.
          </p>
        </div>
      </div>
    </AbsoluteFill>
  );
};
