import { AbsoluteFill, Sequence, staticFile } from "remotion";
import { Audio } from "@remotion/media";
import { teslaColors } from "./tesla-styles";
import { Opening } from "./tesla-components/Opening";
import { Emptiness } from "./tesla-components/Emptiness";
import { OrganizedMatter } from "./tesla-components/OrganizedMatter";
import { Gravity } from "./tesla-components/Gravity";
import { TubesOfForce } from "./tesla-components/TubesOfForce";
import { Memory } from "./tesla-components/Memory";
import { Quantum } from "./tesla-components/Quantum";
import { Entanglement } from "./tesla-components/Entanglement";
import { HiddenStructure } from "./tesla-components/HiddenStructure";
import { Closing } from "./tesla-components/Closing";


export const TeslaEtherVideo: React.FC = () => {
  return (
    <AbsoluteFill style={{ backgroundColor: teslaColors.bg, fontFamily: "Inter, system-ui, sans-serif" }}>
      <Audio src={staticFile("tesla-narration.mp3")} />

      <Sequence from={0} durationInFrames={2160}>
        <Opening />
      </Sequence>
      <Sequence from={2160} durationInFrames={1290}>
        <Emptiness />
      </Sequence>
      <Sequence from={3450} durationInFrames={1410}>
        <OrganizedMatter />
      </Sequence>
      <Sequence from={4860} durationInFrames={1620}>
        <Gravity />
      </Sequence>
      <Sequence from={6480} durationInFrames={1680}>
        <TubesOfForce />
      </Sequence>
      <Sequence from={8160} durationInFrames={1050}>
        <Memory />
      </Sequence>
      <Sequence from={9210} durationInFrames={1530}>
        <Quantum />
      </Sequence>
      <Sequence from={10740} durationInFrames={1140}>
        <Entanglement />
      </Sequence>
      <Sequence from={11880} durationInFrames={1170}>
        <HiddenStructure />
      </Sequence>
      <Sequence from={13050} durationInFrames={1200}>
        <Closing />
      </Sequence>
    </AbsoluteFill>
  );
};
