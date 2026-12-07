import React from "react";
import { useCurrentFrame, useVideoConfig } from "remotion";
import { Bg } from "../components/Bg";
import { Stage, At } from "../components/Stage";
import { Sticker } from "../components/Sticker";
import { Pop } from "../components/Pop";
import { IconBolt } from "../components/Icons";
import { C, FONT_DISPLAY } from "../theme";

export const SceneUnivers: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const t = frame / fps;
  const float = Math.sin(t * 1.4) * 10;

  return (
    <>
      <Bg variant="space" />
      <Stage>
        <At x={880} y={280}>
          <div style={{ transform: `translateY(${float}px) rotate(${-10 + Math.sin(t) * 4}deg)` }}>
            <div style={{ position: "relative", width: 230, height: 230 }}>
              <div
                style={{
                  width: 230,
                  height: 230,
                  borderRadius: "50%",
                  background: C.pink,
                  border: `6px solid ${C.ink}`,
                }}
              />
              <div
                style={{
                  position: "absolute",
                  left: -40,
                  top: 88,
                  width: 310,
                  height: 54,
                  borderRadius: 27,
                  border: `12px solid ${C.yellow}`,
                  transform: "rotate(-14deg)",
                }}
              />
            </div>
          </div>
        </At>

        <At x={160} y={1010}>
          <div style={{ transform: `translateY(${-float}px)` }}>
            <div
              style={{
                width: 150,
                height: 150,
                borderRadius: "50%",
                background: C.purple,
                border: `6px solid ${C.ink}`,
              }}
            />
          </div>
        </At>

        <At x={540} y={720}>
          <Pop
            at={12.25}
            fromScale={2.4}
            fromRotate={-18}
            rotate={-3}
            damping={13}
            stiffness={160}
            mass={0.9}
          >
            <Sticker
              bg={C.white}
              pad="40px 44px"
              rotate={-3}
              shadow={13}
              font={FONT_DISPLAY}
            >
              <div
                style={{
                  display: "flex",
                  alignItems: "center",
                  gap: 22,
                }}
              >
                <Sticker bg={C.yellow} pad="14px" radius={22} shadow={0} border={5}>
                  <IconBolt size={72} color={C.ink} />
                </Sticker>
                <span
                  style={{
                    fontSize: 74,
                    lineHeight: 0.98,
                    textAlign: "left",
                    letterSpacing: "-0.02em",
                  }}
                >
                  BAC TECHNIQUE
                  <br />
                  & PROFESSIONNEL
                </span>
              </div>
            </Sticker>
          </Pop>
        </At>

        <At x={540} y={1120}>
          <Pop at={14.17} fromRotate={16} rotate={3} fromScale={0.2}>
            <Sticker bg={C.yellow} pad="18px 34px" rotate={3}>
              <span style={{ fontSize: 54 }}>UN AUTRE UNIVERS</span>
            </Sticker>
          </Pop>
        </At>
      </Stage>
    </>
  );
};
