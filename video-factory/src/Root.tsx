import React from "react";
import { Composition } from "remotion";
import { AltFlapBrief } from "./AltFlapBrief";
import { episode01 } from "./episode-01";

export const VideoFactoryRoot: React.FC = () => (
  <Composition
    id="EP01"
    component={AltFlapBrief}
    durationInFrames={episode01.durationSeconds * episode01.fps}
    fps={episode01.fps}
    width={episode01.width}
    height={episode01.height}
  />
);
