import React from "react";
import {
  AbsoluteFill,
  Easing,
  Img,
  interpolate,
  staticFile,
  useCurrentFrame,
  useVideoConfig,
  Sequence
} from "remotion";
import { episode01 } from "./episode-01";

const navy = "#0B1120";
const teal = "#2DD4BF";
const orange = "#FF6B35";

const SceneCopy: React.FC<{ index: number }> = ({ index }) => {
  const frame = useCurrentFrame();
  const scene = episode01.scenes[index];
  const local = frame;
  const opacity = interpolate(local, [0, 12, scene.duration * 30 - 12, scene.duration * 30], [0, 1, 1, 0], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp"
  });
  const rise = interpolate(local, [0, 18], [34, 0], { extrapolateRight: "clamp", easing: Easing.out(Easing.cubic) });
  return (
    <div style={{ position: "absolute", left: 70, right: 70, bottom: 330, opacity, transform: `translateY(${rise}px)` }}>
      <div style={{ color: teal, fontSize: 25, fontWeight: 800, letterSpacing: 5, marginBottom: 18 }}>{scene.kicker}</div>
      <div style={{ color: "white", fontSize: index === 3 ? 54 : 66, fontWeight: 800, lineHeight: 1.04, letterSpacing: -2 }}>{scene.headline}</div>
      <div style={{ marginTop: 24, color: "#D7E5F0", fontSize: 31, lineHeight: 1.35, maxWidth: 900 }}>{scene.caption}</div>
    </div>
  );
};

export const AltFlapBrief: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const zoom = interpolate(frame, [0, 45 * fps], [1.02, 1.12], { extrapolateRight: "clamp" });
  const pan = interpolate(frame, [0, 45 * fps], [0, -36], { extrapolateRight: "clamp" });
  const pulse = 0.55 + Math.sin(frame / 8) * 0.12;
  const lineProgress = interpolate(frame % (9 * fps), [0, 38], [0, 1], { extrapolateRight: "clamp" });

  return (
    <AbsoluteFill style={{ backgroundColor: navy, fontFamily: "Inter, Arial, sans-serif", overflow: "hidden" }}>
      <AbsoluteFill style={{ opacity: 0.96 }}>
        <Img
          src={staticFile("assets/ep01-alt-flap-base.webp")}
          style={{ width: "100%", height: "100%", objectFit: "cover", transform: `scale(${zoom}) translateY(${pan}px)` }}
        />
      </AbsoluteFill>
      <AbsoluteFill style={{ background: "linear-gradient(180deg, rgba(5,13,25,.96) 0%, rgba(5,13,25,.12) 28%, rgba(5,13,25,.05) 55%, rgba(5,13,25,.96) 100%)" }} />
      <AbsoluteFill style={{ background: "radial-gradient(ellipse at 48% 48%, transparent 20%, rgba(4,11,21,.52) 100%)" }} />

      <div style={{ position: "absolute", top: 82, left: 68, right: 68 }}>
        <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between" }}>
          <div style={{ color: "white", fontSize: 34, fontWeight: 900, letterSpacing: 1 }}>◈ PLASTQUEST</div>
          <div style={{ color: teal, fontSize: 26, fontWeight: 800, letterSpacing: 4 }}>{episode01.episode}</div>
        </div>
        <div style={{ color: teal, fontSize: 24, fontWeight: 800, letterSpacing: 6, marginTop: 22 }}>{episode01.series}</div>
        <div style={{ height: 3, marginTop: 22, background: `linear-gradient(90deg, ${teal}, rgba(45,212,191,.08))` }} />
        <div style={{ color: "white", fontSize: 57, fontWeight: 850, lineHeight: 1.04, marginTop: 40, maxWidth: 900 }}>{episode01.title}</div>
      </div>

      <svg viewBox="0 0 1080 1920" style={{ position: "absolute", inset: 0, width: "100%", height: "100%" }}>
        <path d="M 470 560 C 490 770 520 980 555 1290" fill="none" stroke={orange} strokeWidth="5" strokeDasharray="14 16" opacity={0.88} />
        <path d="M 470 560 C 490 770 520 980 555 1290" fill="none" stroke={orange} strokeWidth="2" strokeDasharray={900} strokeDashoffset={900 * (1 - lineProgress)} opacity={0.95} />
        <circle cx="470" cy="560" r="13" fill={orange} opacity={pulse} />
        <circle cx="555" cy="1290" r="13" fill={orange} opacity={pulse} />
        <circle cx="510" cy="920" r="43" fill="none" stroke={orange} strokeWidth="4" opacity={pulse} />
        <circle cx="510" cy="920" r="70" fill="none" stroke={orange} strokeWidth="2" opacity={pulse * 0.55} />
      </svg>

      {episode01.scenes.map((scene, index) => (
        <Sequence key={scene.kicker} from={scene.start * fps} durationInFrames={scene.duration * fps}>
          <SceneCopy index={index} />
        </Sequence>
      ))}

      <div style={{ position: "absolute", bottom: 95, left: 70, right: 70, color: "#A9BDCE", fontSize: 21, lineHeight: 1.45 }}>
        <div style={{ color: "white", fontSize: 29, fontWeight: 800, marginBottom: 10 }}>01 / Anterolateral Thigh (ALT) Flap</div>
        <div>{episode01.source}</div>
        <div style={{ color: teal, marginTop: 8, fontSize: 17, letterSpacing: 1 }}>{episode01.disclaimer.toUpperCase()}</div>
      </div>
    </AbsoluteFill>
  );
};
