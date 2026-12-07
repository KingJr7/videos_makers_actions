import React from "react";
import { useCurrentFrame, useVideoConfig, interpolate } from "remotion";
import { Bg } from "../components/Bg";
import { Stage, At } from "../components/Stage";
import { Sticker } from "../components/Sticker";
import { Pop } from "../components/Pop";
import { IconPin } from "../components/Icons";
import { C, FONT_DISPLAY } from "../theme";

const fmt = (n: number) => Math.round(n).toLocaleString("fr-FR");

export const SceneStats: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const t = frame / fps;

  const candidates = interpolate(frame, [15.9 * fps, 17.25 * fps], [0, 16000], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });
  const centres = interpolate(frame, [20.25 * fps, 20.9 * fps], [0, 88], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

  const bob = Math.sin(t * 1.5) * 4;

  return (
    <>
      <Bg variant="cream" />
      <Stage>
        <At x={540} y={235}>
          <Pop at={15.44} fromRotate={-14} rotate={-3} fromScale={0.4}>
            <Sticker bg={C.white} color={C.ink} pad="12px 34px" rotate={-3} shadow={9} font={FONT_DISPLAY}>
              <span style={{ fontSize: 86, lineHeight: 1 }}>2026</span>
            </Sticker>
          </Pop>
        </At>

        <At x={540} y={530}>
          <Pop at={15.9} fromScale={0.36} fromRotate={-8}>
            <div style={{ transform: `translateY(${bob}px)` }}>
              <Sticker bg={C.yellow} pad="6px 44px 18px" radius={34} shadow={13} font={FONT_DISPLAY}>
                <span
                  style={{
                    fontSize: 190,
                    lineHeight: 1,
                    fontVariantNumeric: "tabular-nums",
                    letterSpacing: "-0.04em",
                  }}
                >
                  {fmt(candidates)}
                </span>
              </Sticker>
            </div>
          </Pop>
        </At>

        <At x={540} y={735}>
          <Pop at={17.2} fromY={22} fromScale={0.5}>
            <Sticker bg={C.blue} color={C.white} pad="12px 30px" radius={22} shadow={8}>
              <span style={{ fontSize: 58, lineHeight: 1 }}>CANDIDATS</span>
            </Sticker>
          </Pop>
        </At>

        <At x={540} y={875}>
          <Pop at={18.9} fromRotate={10} rotate={2} fromScale={0.3}>
            <Sticker bg={C.white} pad="12px 26px" radius={22} shadow={8}>
              <span
                style={{
                  fontSize: 40,
                  display: "inline-flex",
                  alignItems: "center",
                  gap: 10,
                }}
              >
                <IconPin size={36} color={C.red} /> À TRAVERS LE PAYS
              </span>
            </Sticker>
          </Pop>
        </At>

        <At x={540} y={1090}>
          <Pop at={20.25} fromScale={2.1} fromRotate={12} rotate={-2}>
            <Sticker bg={C.white} pad="12px 40px 18px" radius={30} shadow={12}>
              <span
                style={{
                  display: "inline-flex",
                  alignItems: "baseline",
                  gap: 20,
                }}
              >
                <span
                  style={{
                    fontSize: 132,
                    lineHeight: 1,
                    color: C.blue,
                    fontFamily: FONT_DISPLAY,
                    fontVariantNumeric: "tabular-nums",
                  }}
                >
                  {fmt(centres)}
                </span>
                <span style={{ fontSize: 50, lineHeight: 1 }}>CENTRES</span>
              </span>
            </Sticker>
          </Pop>
        </At>
      </Stage>
    </>
  );
};
