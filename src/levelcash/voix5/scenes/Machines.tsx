import React from "react";
import { AbsoluteFill } from "remotion";
import { LC, LC_FONT } from "../../theme";
import { LCMask, LCReveal } from "../../components/Motion";
import { IconArrow, IconBolt } from "../../components/Icons";
import { LcFootnote, LcHighlight, LcLabel } from "../../components/Ui";

const machines = ["MACHINE 01", "MACHINE 02", "MACHINE 03"];

export const SceneMachines: React.FC = () => (
  <AbsoluteFill style={{ fontFamily: LC_FONT }}>
    <div
      style={{
        position: "absolute",
        right: -24,
        top: 150,
        fontSize: 390,
        lineHeight: 0.8,
        fontWeight: 800,
        letterSpacing: "-0.09em",
        color: LC.green,
        opacity: 0.08,
      }}
    >
      M
    </div>

    <div style={{ position: "absolute", top: 218, left: 80 }}>
      <LcLabel at={18.55} tone="green">
        SUR LA PLATEFORME
      </LcLabel>
    </div>

    <div style={{ position: "absolute", top: 300, left: 78, width: 930 }}>
      <LCMask at={18.72}>
        <div
          style={{
            fontSize: 86,
            fontWeight: 800,
            lineHeight: 0.98,
            letterSpacing: "-0.055em",
            wordSpacing: "0.08em",
            color: LC.ink,
          }}
        >
          DES MACHINES.
        </div>
      </LCMask>
      <LCMask at={19.3}>
        <div
          style={{
            marginTop: 4,
            fontSize: 56,
            fontWeight: 800,
            lineHeight: 1.02,
            letterSpacing: "-0.04em",
            color: LC.muted,
          }}
        >
          QUE TU PEUX ACHETER.
        </div>
      </LCMask>
      <LCMask at={21.4}>
        <div
          style={{
            marginTop: 12,
            fontSize: 56,
            fontWeight: 800,
            lineHeight: 1.02,
            letterSpacing: "-0.04em",
            color: LC.ink,
          }}
        >
          ELLES INVESTISSENT
        </div>
      </LCMask>
      <LCMask at={22.62}>
        <div
          style={{
            marginTop: 3,
            display: "flex",
            alignItems: "center",
            gap: 10,
            fontSize: 70,
            fontWeight: 800,
            lineHeight: 0.98,
            letterSpacing: "-0.05em",
            color: LC.ink,
          }}
        >
          DANS LES
          <LcHighlight style={{ padding: "0 18px 7px" }}>ACTIONS.</LcHighlight>
        </div>
      </LCMask>
      <LCMask at={23.9}>
        <div
          style={{
            marginTop: 12,
            fontSize: 34,
            fontWeight: 700,
            letterSpacing: "0.03em",
            color: LC.greenDark,
          }}
        >
          D’ENTREPRISES COTÉES EN BOURSE.
        </div>
      </LCMask>
    </div>

    <LCReveal
      at={19.8}
      fromY={32}
      fromScale={0.98}
      style={{ position: "absolute", top: 792, left: 70, width: 940 }}
    >
      <div
        style={{
          height: 250,
          borderRadius: 34,
          background: "rgba(255,255,255,0.92)",
          border: "1px solid rgba(6,6,15,0.09)",
          boxShadow: "0 30px 70px rgba(6,6,15,0.10)",
          padding: "26px 28px",
          display: "flex",
          alignItems: "center",
          gap: 24,
        }}
      >
        <div style={{ width: 352, display: "grid", gap: 9 }}>
          {machines.map((machine, index) => (
            <LCReveal
              key={machine}
              at={19.95 + index * 0.14}
              fromY={14}
              style={{ width: "100%" }}
            >
              <div
                style={{
                  height: 54,
                  borderRadius: 16,
                  background: index === 1 ? LC.green : LC.greenMist,
                  border: `1px solid ${
                    index === 1 ? "rgba(92,200,100,0.44)" : "rgba(6,6,15,0.06)"
                  }`,
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "space-between",
                  padding: "0 15px",
                }}
              >
                <div style={{ display: "flex", alignItems: "center", gap: 9 }}>
                  <IconBolt
                    size={18}
                    color={index === 1 ? LC.ink : LC.greenDark}
                  />
                  <span
                    style={{
                      fontSize: 12,
                      fontWeight: 800,
                      letterSpacing: "0.08em",
                      color: LC.ink,
                    }}
                  >
                    {machine}
                  </span>
                </div>
                <IconArrow
                  size={15}
                  color={index === 1 ? LC.ink : LC.greenDark}
                />
              </div>
            </LCReveal>
          ))}
        </div>

        <div
          style={{
            width: 48,
            height: 48,
            borderRadius: "50%",
            background: LC.greenSoft,
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            flexShrink: 0,
          }}
        >
          <IconArrow size={24} color={LC.greenDark} />
        </div>

        <LCReveal at={21.55} fromY={22} style={{ flex: 1 }}>
          <div
            style={{
              height: 190,
              borderRadius: 24,
              background: LC.ink,
              padding: "16px 18px 14px",
              position: "relative",
              overflow: "hidden",
            }}
          >
            <div
              style={{
                display: "flex",
                alignItems: "center",
                justifyContent: "space-between",
              }}
            >
              <span
                style={{
                  fontSize: 11,
                  fontWeight: 800,
                  letterSpacing: "0.16em",
                  color: "rgba(255,255,255,0.52)",
                }}
              >
                ACTIONS EN BOURSE
              </span>
              <span
                style={{
                  fontSize: 11,
                  fontWeight: 800,
                  letterSpacing: "0.1em",
                  color: LC.green,
                }}
              >
                + 12,4 %
              </span>
            </div>
            <svg
              viewBox="0 0 360 120"
              style={{ width: "100%", height: 118, marginTop: 8 }}
            >
              {[30, 60, 90].map((y) => (
                <line
                  key={y}
                  x1="0"
                  x2="360"
                  y1={y}
                  y2={y}
                  stroke="rgba(255,255,255,0.08)"
                  strokeWidth="1"
                />
              ))}
              <polyline
                points="0,96 28,88 56,92 84,74 112,78 140,58 168,64 196,44 224,50 252,32 280,38 308,18 336,24 360,8"
                fill="none"
                stroke={LC.green}
                strokeWidth="5"
                strokeLinecap="round"
                strokeLinejoin="round"
              />
              <circle cx="360" cy="8" r="7" fill={LC.green} />
            </svg>
          </div>
        </LCReveal>
      </div>
    </LCReveal>

    <div style={{ position: "absolute", top: 1110, left: 84 }}>
      <LcFootnote at={24.1}>
        DES MACHINES QUI TRAVAILLENT POUR TOI.
      </LcFootnote>
    </div>
  </AbsoluteFill>
);
