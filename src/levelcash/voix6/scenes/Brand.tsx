import React from "react";
import { AbsoluteFill } from "remotion";
import { LC, LC_FONT } from "../../theme";
import { LCMask, LCReveal } from "../../components/Motion";
import { IconArrow, LevelMark } from "../../components/Icons";
import { LcFootnote, LcHighlight, LcLabel } from "../../components/Ui";

export const SceneBrand: React.FC = () => (
  <AbsoluteFill style={{ fontFamily: LC_FONT }}>
    <div
      style={{
        position: "absolute",
        right: -30,
        top: 120,
        fontSize: 400,
        lineHeight: 0.8,
        fontWeight: 800,
        letterSpacing: "-0.09em",
        color: LC.green,
        opacity: 0.08,
      }}
    >
      L
    </div>

    <div style={{ position: "absolute", top: 218, left: 80 }}>
      <LcLabel at={11.5} tone="green">
        LE BUSINESS
      </LcLabel>
    </div>

    <div style={{ position: "absolute", top: 300, left: 78, width: 930 }}>
      <LCMask at={11.68}>
        <div
          style={{
            fontSize: 50,
            fontWeight: 800,
            lineHeight: 1,
            letterSpacing: "0.04em",
            color: LC.muted,
          }}
        >
          S’APPELLE
        </div>
      </LCMask>
      <LCMask at={11.92}>
        <div
          style={{
            marginTop: 4,
            fontSize: 132,
            fontWeight: 800,
            lineHeight: 0.9,
            letterSpacing: "-0.07em",
            color: LC.ink,
          }}
        >
          LEVEL
        </div>
      </LCMask>
      <LCMask at={12.32}>
        <div
          style={{
            marginTop: 2,
            display: "inline-block",
            background: LC.green,
            color: LC.ink,
            borderRadius: 28,
            padding: "0 24px 10px",
            fontSize: 148,
            fontWeight: 800,
            lineHeight: 0.9,
            letterSpacing: "-0.07em",
            boxShadow: "0 26px 58px rgba(92,200,100,0.24)",
          }}
        >
          CASH.
        </div>
      </LCMask>
    </div>

    <LCReveal
      at={13.15}
      fromY={26}
      style={{ position: "absolute", top: 812, left: 70, width: 940 }}
    >
      <div
        style={{
          height: 146,
          boxSizing: "border-box",
          borderRadius: 32,
          background: LC.ink,
          boxShadow: "0 30px 70px rgba(6,6,15,0.20)",
          padding: "0 28px",
          display: "flex",
          alignItems: "center",
          gap: 20,
          position: "relative",
          overflow: "hidden",
        }}
      >
        <div
          style={{
            position: "absolute",
            right: -30,
            top: -90,
            width: 240,
            height: 240,
            borderRadius: "50%",
            border: `1px solid ${LC.green}`,
            opacity: 0.24,
          }}
        />
        <LevelMark size={72} bg={LC.green} color={LC.ink} radius={20} />
        <div style={{ flex: 1 }}>
          <div
            style={{
              fontSize: 11,
              fontWeight: 800,
              letterSpacing: "0.18em",
              color: "rgba(255,255,255,0.5)",
            }}
          >
            LA PLATEFORME
          </div>
          <div
            style={{
              marginTop: 4,
              fontSize: 28,
              fontWeight: 800,
              letterSpacing: "-0.03em",
              color: LC.white,
            }}
          >
            LevelCash, c’est son nom.
          </div>
        </div>
        <IconArrow size={28} color={LC.green} />
      </div>
    </LCReveal>

    <div style={{ position: "absolute", top: 1000, left: 84 }}>
      <LcFootnote at={13.7}>
        RETIENS BIEN CE NOM.{" "}
        <LcHighlight style={{ padding: "0 7px 2px" }}>LEVELCASH.</LcHighlight>
      </LcFootnote>
    </div>
  </AbsoluteFill>
);
