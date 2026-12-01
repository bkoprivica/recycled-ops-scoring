import { Composition } from "remotion";
import { RecycledOpsVideo } from "./RecycledOpsVideo";
import { TeslaEtherVideo } from "./TeslaEtherVideo";

export const RemotionRoot: React.FC = () => {
  return (
    <>
      <Composition
        id="RecycledOpsVideo"
        component={RecycledOpsVideo}
        durationInFrames={840}
        fps={30}
        width={1920}
        height={1080}
      />
      <Composition
        id="TeslaEtherVideo"
        component={TeslaEtherVideo}
        durationInFrames={14250}   // ~7 min 55 sec at 30 fps
        fps={30}
        width={1920}
        height={1080}
      />
    </>
  );
};
