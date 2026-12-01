import { AbsoluteFill, interpolate, useCurrentFrame, spring, useVideoConfig } from "remotion";
import { teslaColors } from "../tesla-styles";

export const TubesOfForce: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const titleIn = spring({ frame: frame - 8, fps, config: { damping: 15 } });
  const eqIn = spring({ frame: frame - 90, fps, config: { damping: 13 } });

  // Horizontal filament animation
  const filamentWidth = interpolate(frame, [40, 120], [0, 700], { extrapolateRight: "clamp" });

  return (
    <AbsoluteFill style={{ overflow: "hidden" }}>
      <div style={{ height: "100%", display: "flex", flexDirection: "column", justifyContent: "center", alignItems: "center", padding: 80 }}>
        <div style={{ fontSize: 14, letterSpacing: 6, color: teslaColors.cyan, textTransform: "uppercase", marginBottom: 18, opacity: titleIn }}>
          Chapter 04
        </div>
        <h2 style={{ fontSize: 44, fontWeight: 700, color: teslaColors.white, marginBottom: 28, opacity: titleIn }}>
          The Mathematics of Tubes of Force
        </h2>

        <p style={{ maxWidth: 820, textAlign: "center", fontSize: 21, lineHeight: 1.65, color: teslaColors.gray, marginBottom: 50, opacity: titleIn }}>
          Transverse diffusion is opposed by an inward restoring drift.
          The two tendencies balance to give a stationary Gaussian distribution.
        </p>

        {/* Visual filament */}
        <div style={{ position: "relative", width: 700, height: 60, marginBottom: 50 }}>
          <div
            style={{
              position: "absolute",
              left: "50%",
              top: "50%",
              transform: "translate(-50%, -50%)",
              width: filamentWidth,
              height: 8,
              borderRadius: 20,
              background: `linear-gradient(90deg, transparent, ${teslaColors.cyan}, transparent)`,
              boxShadow: `0 0 30px ${teslaColors.cyan}66`,
            }}
          />
          {/* Soft glow around filament */}
          <div
            style={{
              position: "absolute",
              left: "50%",
              top: "50%",
              transform: "translate(-50%, -50%)",
              width: filamentWidth,
              height: 40,
              borderRadius: 30,
              background: `radial-gradient(ellipse, ${teslaColors.cyanGlow} 0%, transparent 70%)`,
            }}
          />
        </div>

        <div
          style={{
            background: "rgba(34, 211, 238, 0.07)",
            border: `1px solid rgba(34, 211, 238, 0.25)`,
            borderRadius: 18,
            padding: "26px 48px",
            opacity: eqIn,
            transform: `translateY(${(1 - eqIn) * 20}px)`,
          }}
        >
          <div style={{ fontSize: 16, color: teslaColors.cyan, marginBottom: 10, letterSpacing: 1 }}>
            Characteristic transverse width
          </div>
          <div style={{ fontSize: 34, fontWeight: 600, color: teslaColors.white, fontFamily: "Georgia, serif" }}>
            ℓ<sub style={{ fontSize: 20 }}>⊥</sub> = √(D<sub style={{ fontSize: 20 }}>⊥</sub> / κ<sub style={{ fontSize: 20 }}>⊥</sub>)
          </div>
        </div>
      </div>
    </AbsoluteFill>
  );
};
