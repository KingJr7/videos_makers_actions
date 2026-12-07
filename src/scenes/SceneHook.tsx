import React from "react";
import { useCurrentFrame, useVideoConfig, spring, interpolate } from "remotion";
import { Bg } from "../components/Bg";
import { Stage, At } from "../components/Stage";
import { Sticker } from "../components/Sticker";
import { Pop } from "../components/Pop";
import {
  Sunburst,
  IconHammer,
  IconSaw,
  IconRuler,
  IconPin,
} from "../components/Icons";
import { C, FONT_DISPLAY } from "../theme";

const Punch: React.FC<{
  at: number;
  amount?: number;
  children: React.ReactNode;
}> = ({ at, amount = 1.1, children }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const s = spring({
    frame: frame - at * fps,
    fps,
    config: { damping: 9, stiffness: 180, mass: 0.6 },
  });
  const started = frame >= at * fps;
  const scale = started ? 1 + (amount - 1) * (1 - s) : 1;
  return (
    <div style={{ transform: `scale(${scale})`, transformOrigin: "50% 50%" }}>
      {children}
    </div>
  );
};

const ToolBadge: React.FC<{
  children: React.ReactNode;
  rotate: number;
}> = ({ children, rotate }) => (
  <Sticker bg={C.white} pad="18px" radius={24} rotate={rotate} shadow={8}>
    {children}
  </Sticker>
);

export const SceneHook: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const t = frame / fps;
  const wobble = Math.sin(t * 2.2) * 2.5;

  return (
    <>
      <Bg variant="cream" />
      <Stage>
        <At x={540} y={610}>
          <div style={{ transform: `rotate(${Math.sin(t * 0.7) * 5}deg)` }}>
            <Sunburst size={720} color={C.yellow} spikes={14} />
          </div>
        </At>

        <At x={540} y={600}>
          <Pop at={-0.6} fromScale={0.4} fromRotate={-10}>
            <Punch at={0.26} amount={1.12}>
              <div
                style={{
                  fontFamily: FONT_DISPLAY,
                  fontSize: 430,
                  lineHeight: 0.85,
                  color: C.ink,
                  transform: `rotate(${-4 + wobble * 0.4}deg)`,
                  textShadow: "14px 14px 0 rgba(12,36,29,0.28)",
                }}
              >
                ?
              </div>
            </Punch>
          </Pop>
        </At>

        <At x={235} y={300} z={4}>
          <Pop at={0.74} fromRotate={-16} rotate={-7} fromScale={0.3}>
            <Sticker bg={C.green} color={C.ink} pad="16px 28px" rotate={0}>
              <span
                style={{
                  fontSize: 46,
                  display: "inline-flex",
                  alignItems: "center",
                  gap: 12,
                }}
              >
                <IconPin size={40} color={C.ink} /> CONGO
              </span>
            </Sticker>
          </Pop>
        </At>

        <At x={800} y={285} z={4}>
          <Pop at={1.86} fromRotate={14} rotate={5} fromScale={0.3}>
            <Sticker bg={C.blue} color={C.white} pad="16px 26px">
              <span style={{ fontSize: 38, lineHeight: 1, textAlign: "center" }}>
                SPÉCIALITÉ
                <br />
                DU BAC
              </span>
            </Sticker>
          </Pop>
        </At>

        <At x={150} y={520}>
          <Pop at={3.7} rotate={-10} fromScale={0.2}>
            <ToolBadge rotate={-10}>
              <IconHammer size={78} color={C.ink} />
            </ToolBadge>
          </Pop>
        </At>

        <At x={935} y={480}>
          <Pop at={4.0} rotate={8} fromScale={0.2}>
            <ToolBadge rotate={8}>
              <IconSaw size={78} color={C.ink} />
            </ToolBadge>
          </Pop>
        </At>

        <At x={930} y={820}>
          <Pop at={4.3} rotate={12} fromScale={0.2}>
            <ToolBadge rotate={12}>
              <IconRuler size={74} color={C.ink} />
            </ToolBadge>
          </Pop>
        </At>

        <At x={540} y={1030}>
          <Pop
            at={3.05}
            fromScale={2.3}
            fromRotate={-16}
            rotate={-3}
            damping={13}
            stiffness={170}
            mass={0.9}
          >
            <Sticker
              bg={C.white}
              pad="30px 44px"
              rotate={-3}
              shadow={12}
              font={FONT_DISPLAY}
            >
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
