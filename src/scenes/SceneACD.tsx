import React from "react";
import { useCurrentFrame, useVideoConfig, spring, interpolate } from "remotion";
import { Bg } from "../components/Bg";
import { Stage, At } from "../components/Stage";
import { Sticker } from "../components/Sticker";
import { Pop } from "../components/Pop";
import { C, FONT_DISPLAY } from "../theme";

const LetterCard: React.FC<{
  letter: string;
  highlighted: boolean;
  punchAt: number;
}> = ({ letter, highlighted, punchAt }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const s = spring({
    frame: frame - punchAt * fps,
    fps,
    config: { damping: 9, stiffness: 190, mass: 0.6 },
  });
  const started = frame >= punchAt * fps;
  const scale = highlighted && started ? 1 + 0.12 * (1 - s) : 1;
  return (
    <div style={{ transform: `scale(${scale})`, transformOrigin: "50% 60%" }}>
      <Sticker
        bg={highlighted ? C.yellow : C.white}
        pad="34px 48px 40px"
        radius={30}
        shadow={11}
        font={FONT_DISPLAY}
      >
        <span style={{ fontSize: 168, lineHeight: 0.9 }}>{letter}</span>
      </Sticker>
    </div>
  );
};

export const SceneACD: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const t = frame / fps;
  const breath = Math.sin(t * 1.8) * 1.5;
  const highlighted = frame >= 10.63 * fps;

  return (
    <>
      <Bg variant="cream" />
      <Stage>
        {["A", "C", "D"].map((l, i) => (
          <At key={l} x={250 + i * 290} y={830} z={1}>
            <div
              style={{
                fontFamily: FONT_DISPLAY,
                fontSize: 470,
                lineHeight: 1,
                color: "transparent",
                WebkitTextStroke: "5px rgba(247,240,227,0.09)",
                transform: `rotate(${-6 + i * 6}deg)`,
              }}
            >
              {l}
            </div>
          </At>
        ))}

        <At x={540} y={280} z={4}>
          <Pop at={5.9} fromRotate={-12} rotate={-2} fromScale={0.35}>
            <Sticker bg={C.white} pad="20px 30px" font={FONT_DISPLAY}>
              <span style={{ fontSize: 54, lineHeight: 1 }}>ORIENTATION SCOLAIRE</span>
            </Sticker>
          </Pop>
        </At>

        <At x={540} y={455} z={4}>
          <Pop at={8.4} fromRotate={10} rotate={2} fromScale={0.3}>
            <Sticker bg={C.yellow} color={C.ink} pad="14px 26px" radius={22}>
              <span style={{ fontSize: 38 }}>TOUJOURS LES MÊMES ?</span>
            </Sticker>
          </Pop>
        </At>

        <At x={250} y={830} z={3}>
          <Pop at={9.35} fromRotate={-18} rotate={-7 + breath} fromScale={0.2} damping={10}>
            <LetterCard letter="A" highlighted={false} punchAt={99} />
          </Pop>
        </At>
        <At x={540} y={830} z={3}>
          <Pop at={9.62} fromRotate={14} rotate={1 - breath} fromScale={0.2} damping={10}>
            <LetterCard letter="C" highlighted={false} punchAt={99} />
          </Pop>
        </At>
        <At x={830} y={830} z={3}>
          <Pop at={9.89} fromRotate={18} rotate={7 + breath} fromScale={0.2} damping={10}>
            <LetterCard letter="D" highlighted={highlighted} punchAt={10.63} />
          </Pop>
        </At>

        <At x={540} y={1130} z={4}>
          <Pop at={10.9} fromY={20} fromScale={0.6}>
            <Sticker bg={C.paper} pad="12px 24px" radius={20} dashed shadow={6}>
              <span style={{ fontSize: 36 }}>ET LES AUTRES ?</span>
            </Sticker>
          </Pop>
        </At>
      </Stage>
    </>
  );
};
