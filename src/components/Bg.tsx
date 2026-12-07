import React from "react";
import { useCurrentFrame, useVideoConfig } from "remotion";
import { AbsoluteFill } from "remotion";
import { C } from "../theme";
import { Sunburst, Squiggle, IconStar } from "./Icons";

type Variant = "cream" | "space" | "yellowDeep";

export const Bg: React.FC<{ variant?: Variant }> = ({ variant = "cream" }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const t = frame / fps;

  const base =
    variant === "space" ? C.space : variant === "yellowDeep" ? C.paperDeep : C.paper;
  const dotColor =
    variant === "space" ? "rgba(247,240,227,0.08)" : "rgba(247,240,227,0.07)";

  const drift = (speed: number, amp: number, phase = 0) =>
    Math.sin(t * speed + phase) * amp;

  return (
    <AbsoluteFill style={{ backgroundColor: base, overflow: "hidden" }}>
      <AbsoluteFill
        style={{
          backgroundImage: `radial-gradient(circle, ${dotColor} 1.6px, transparent 1.7px)`,
          backgroundSize: "20px 20px",
          opacity: 0.9,
        }}
      />

      {variant === "space" ? (
        <>
          <div
            style={{
              position: "absolute",
              left: -120,
              top: 150,
              transform: `translateY(${drift(0.7, 16)}px) rotate(12deg)`,
            }}
          >
            <Sunburst size={560} color={C.spaceLight} spikes={12} />
          </div>
          <div
            style={{
              position: "absolute",
              right: -150,
              bottom: 260,
              transform: `translateY(${drift(0.55, 20, 2)}px) rotate(-8deg)`,
            }}
          >
            <Sunburst size={620} color="#173D32" spikes={12} />
          </div>
          {[
            { x: 140, y: 240, s: 54, c: C.yellow, d: 0 },
            { x: 900, y: 180, s: 38, c: C.pink, d: 0.8 },
            { x: 820, y: 620, s: 30, c: C.white, d: 1.4 },
            { x: 200, y: 760, s: 26, c: C.yellow, d: 2.1 },
            { x: 950, y: 1060, s: 44, c: C.white, d: 2.6 },
            { x: 110, y: 1130, s: 34, c: C.pink, d: 3.1 },
            { x: 560, y: 90, s: 24, c: C.white, d: 3.6 },
          ].map((st, i) => (
            <div
              key={i}
              style={{
                position: "absolute",
                left: st.x,
                top: st.y,
                opacity: 0.55 + 0.45 * Math.abs(Math.sin(t * 1.6 + st.d)),
                transform: `scale(${0.85 + 0.2 * Math.abs(Math.sin(t * 1.2 + st.d))})`,
              }}
            >
              <IconStar size={st.s} color={st.c} />
            </div>
          ))}
        </>
      ) : (
        <>
          <div
            style={{
              position: "absolute",
              left: -110,
              top: 170,
              transform: `translateY(${drift(0.6, 18)}px) rotate(${drift(0.4, 8)}deg)`,
            }}
          >
            <div
              style={{
                width: 300,
                height: 300,
                borderRadius: 90,
                background: C.yellow,
                transform: "rotate(12deg)",
              }}
            />
          </div>
          <div
            style={{
              position: "absolute",
              right: -60,
              top: 470,
              opacity: 0.5,
              transform: `translateY(${drift(0.8, 14, 1)}px)`,
            }}
          >
            <Squiggle size={260} color={C.white} rotate={-14} />
          </div>
          <div
            style={{
              position: "absolute",
              left: 90,
              bottom: 380,
              opacity: 0.75,
              transform: `rotate(${drift(0.5, 10, 2)}deg)`,
            }}
          >
            <IconStar size={86} color={C.red} />
          </div>
          <div
            style={{
              position: "absolute",
              right: 120,
              bottom: 300,
              width: 110,
              height: 110,
              borderRadius: "50%",
              border: `14px solid ${C.green}`,
              opacity: 0.65,
              transform: `translateY(${drift(0.9, 12, 3)}px)`,
            }}
          />
          <div
            style={{
              position: "absolute",
              left: 470,
              top: 40,
              opacity: 0.55,
              transform: `rotate(${drift(0.35, 14, 1.5)}deg)`,
            }}
          >
            <IconStar size={44} color={C.purple} />
          </div>
        </>
      )}
    </AbsoluteFill>
  );
};
