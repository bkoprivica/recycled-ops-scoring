import { AbsoluteFill, interpolate, useCurrentFrame, spring, useVideoConfig } from "remotion";
import { teslaColors } from "../tesla-styles";

export const Quantum: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const titleIn = spring({ frame: frame - 8, fps, config: { damping: 15 } });
  const bodyIn = spring({ frame: frame - 40, fps, config: { damping: 14 } });

  // Simple interference bars suggestion
  const barOpacity = interpolate(frame, [60, 100], [0, 0.7], { extrapolateRight: "clamp" });

  return (
    <AbsoluteFill style={{ overflow: "hidden" }}>
      {/* Subtle interference pattern suggestion at the bottom */}
      <div style={{ position: "absolute", bottom: 80, left: 0, right: 0, display: "flex", justifyContent: "center", gap: 18, opacity: barOpacity }}>
        {[0.3, 0.7, 1, 0.7, 0.3, 0.5, 0.9, 0.5, 0.3].map((h, i) => (
          <div
            key={i}
            style={{
              width: 12,
              height: 30 + h * 50,
              borderRadius: 6,
              background: `linear-gradient(to top, ${teslaColors.cyan}, transparent)`,
              opacity: h,
            }}
          />
        ))}
      </div>

      <div style={{ height: "100%", display: "flex", flexDirection: "column", justifyContent: "center", alignItems: "center", padding: 80 }}>
        <div style={{ fontSize: 14, letterSpacing: 6, color: teslaColors.cyan, textTransform: "uppercase", marginBottom: 18, opacity: titleIn }}>
          Chapter 06
        </div>
        <h2 style={{ fontSize: 44, fontWeight: 700, color: teslaColors.white, marginBottom: 36, opacity: titleIn }}>
          One Particle, Many Possibilities
        </h2>

        <div style={{ maxWidth: 860, textAlign: "center", opacity: bodyIn }}>
          <p style={{ fontSize: 22, lineHeight: 1.7, color: teslaColors.gray, marginBottom: 28 }}>
            Each electron produces a localized detection. After many detections, an interference pattern builds up — even when electrons pass through the apparatus one at a time.
          </p>
          <p style={{ fontSize: 22, lineHeight: 1.7, color: teslaColors.white }}>
            The active-medium hypothesis asks what physical structure might be represented by the quantum amplitude:
            a localized excitation supporting a spatially extended coherent configuration.
          </p>
        </div>
      </div>
    </AbsoluteFill>
  );
};
