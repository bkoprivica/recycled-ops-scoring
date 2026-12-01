import { AbsoluteFill, useCurrentFrame, spring, useVideoConfig } from "remotion";
import { teslaColors } from "../tesla-styles";

export const HiddenStructure: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const titleIn = spring({ frame: frame - 8, fps, config: { damping: 15 } });
  const bodyIn = spring({ frame: frame - 40, fps, config: { damping: 14 } });

  return (
    <AbsoluteFill>
      <div style={{ height: "100%", display: "flex", flexDirection: "column", justifyContent: "center", alignItems: "center", padding: 80 }}>
        <div style={{ fontSize: 14, letterSpacing: 6, color: teslaColors.cyan, textTransform: "uppercase", marginBottom: 18, opacity: titleIn }}>
          Chapter 08
        </div>
        <h2 style={{ fontSize: 40, fontWeight: 700, color: teslaColors.white, marginBottom: 36, textAlign: "center", opacity: titleIn }}>
          Hidden Structure Rather Than<br />Hidden Dimensions
        </h2>

        <div style={{ maxWidth: 860, textAlign: "center", opacity: bodyIn }}>
          <p style={{ fontSize: 22, lineHeight: 1.7, color: teslaColors.gray, marginBottom: 28 }}>
            Could some of the mathematical work performed by additional dimensions instead be carried by the internal structure of a medium?
          </p>
          <p style={{ fontSize: 22, lineHeight: 1.7, color: teslaColors.white }}>
            A magnetic material provides an analogy: the direction of magnetization supplies additional information, yet it is a space of internal states — not an extra physical direction.
          </p>
        </div>
      </div>
    </AbsoluteFill>
  );
};
