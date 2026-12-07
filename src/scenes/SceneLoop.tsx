import React from "react";
import { useCurrentFrame, useVideoConfig, spring } from "remotion";
import { Bg } from "../components/Bg";
import { Stage, At } from "../components/Stage";
import { Sticker } from "../components/Sticker";
import { Pop } from "../components/Pop";
import { Sunburst } from "../components/Icons";
import { C, FONT_DISPLAY } from "../theme";

const FinalPunch: React.FC<{ at: number; children: React.ReactNode }> = ({
  at,
  children,
}) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const s = spring({
    frame: frame - at * fps,
    fps,
    config: { damping: 8, stiffness: 170, mass: 0.7 },
  });
  const started = frame >= at * fps;
  const scale = started ? 1 + 0.1 * (1 - s) : 1;
  return (
    <div style={{ transform: `scale(${scale})`, transformOrigin: "50% 65%" }}>
      {children}
    </div>
  );
};

export const SceneLoop: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const t = frame / fps;

  return (
    <>
      <Bg variant="cream" />
      <Stage>
        <At x={540} y={620}>
          <div style={{ transform: `rotate(${Math.sin(t * 0.9) * 3}deg)` }}>
            <Sunburst size={700} color={C.yellow} spikes={14} />
          </div>
        </At>

        <At x={540} y={610}>
          <Pop at={-0.5} fromScale={0.5}>
            <FinalPunch at={39.15}>
              <div
                style={{
                  fontFamily: FONT_DISPLAY,
                  fontSize: 410,
                  lineHeight: 0.85,
                  color: C.ink,
                  transform: "rotate(-4deg)",
                  textShadow: "14px 14px 0 rgba(12,36,29,0.28)",
                }}
              >
                ?
              </div>
            </FinalPunch>
          </Pop>
        </At>

        <At x={540} y={1030}>
          <Pop at={-0.5} fromScale={0.9}>
            <Sticker bg={C.white} pad="30px 44px" rotate={-3} shadow={12} font={FONT_DISPLAY}>
              <span
                style={{
                  fontSize: 84,
                  lineHeight: 0.98,
                  textAlign: "center",
                  letterSpacing: "-0.02em",
                }}
              >
                MENUISIER
                <br />
                AGENCEUR
              </span>
            </Sticker>
          </Pop>
        </At>
      </Stage>
    </>
  );
};
