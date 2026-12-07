import React from "react";
import { AbsoluteFill, useCurrentFrame, useVideoConfig } from "remotion";
import { LC, LC_FONT } from "../theme";
import { LCReveal } from "../components/Motion";
import {
  IconBolt,
  IconCash,
  IconFuel,
} from "../components/Icons";
import { LcFootnote, LcLabel } from "../components/Ui";

const items = [
  { at: 7.34, label: "LE MANQUE DE COURANT", Icon: IconBolt },
  { at: 8.72, label: "LE MANQUE DE CARBURANT", Icon: IconFuel },
  { at: 10.05, label: "LE MANQUE D'ARGENT", Icon: IconCash },
];

export const SceneShortages: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const time = frame / fps;
  const active =
    time >= items[2].at ? 2 : time >= items[1].at ? 1 : time >= items[0].at ? 0 : -1;

  return (
    <AbsoluteFill style={{ fontFamily: LC_FONT }}>
      <div style={{ position: "absolute", top: 218, left: 80 }}>
        <LcLabel at={7.25}>LE QUOTIDIEN</LcLabel>
      </div>

      <LCReveal at={7.28} fromY={24} style={{ position: "absolute", top: 288, left: 80 }}>
        <div
          style={{
            fontSize: 72,
            fontWeight: 800,
            letterSpacing: "-0.04em",
            wordSpacing: "0.12em",
            color: LC.ink,
            lineHeight: 1,
          }}
        >
          TROIS MANQUES.
        </div>
      </LCReveal>

      <div
        style={{
          position: "absolute",
          top: 424,
          left: 80,
          width: 920,
          display: "flex",
          flexDirection: "column",
          gap: 16,
        }}
      >
        {items.map(({ at, label, Icon }, index) => {
          const on = active === index;
          return (
            <LCReveal key={label} at={7.3 + index * 0.08} fromX={-46} fromY={0}>
              <div
                style={{
                  position: "relative",
                  height: 136,
                  borderRadius: 26,
                  border: `1.5px solid ${
                    on ? "rgba(92,200,100,0.72)" : "rgba(6,6,15,0.09)"
                  }`,
                  background: on ? LC.greenSoft : "rgba(255,255,255,0.86)",
                  boxShadow: on
                    ? "0 20px 46px rgba(92,200,100,0.16)"
                    : LC.shadowSoft,
                  display: "flex",
                  alignItems: "center",
                  gap: 22,
                  padding: "0 24px",
                  overflow: "hidden",
                }}
              >
                <div
                  style={{
                    position: "absolute",
                    left: 0,
                    top: 20,
                    bottom: 20,
                    width: 6,
                    borderRadius: 6,
                    background: LC.green,
                    opacity: on ? 1 : 0,
                  }}
                />
                <div
                  style={{
                    width: 64,
                    height: 64,
                    borderRadius: 19,
                    background: on ? LC.green : "#F2F5F2",
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "center",
                    flexShrink: 0,
                  }}
                >
                  <Icon size={32} color={LC.ink} />
                </div>
                <div
                  style={{
                    flex: 1,
                    fontSize: 38,
                    fontWeight: 800,
                    letterSpacing: "-0.035em",
                    color: LC.ink,
                    lineHeight: 1.05,
                  }}
                >
                  {label}
                </div>
                <div
                  style={{
                    fontSize: 20,
                    fontWeight: 800,
                    letterSpacing: "0.04em",
                    color: on ? LC.greenDark : LC.faint,
                  }}
                >
                  0{index + 1}
                </div>
              </div>
            </LCReveal>
          );
        })}
      </div>

      <div style={{ position: "absolute", top: 1104, left: 84 }}>
        <LcFootnote at={7.6}>COURANT · CARBURANT · ARGENT</LcFootnote>
      </div>
    </AbsoluteFill>
  );
};
