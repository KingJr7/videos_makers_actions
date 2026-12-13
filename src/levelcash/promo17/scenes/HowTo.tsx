import React from "react";
import { AbsoluteFill } from "remotion";
import { LC, LC_FONT } from "../../theme";
import { LCMask, LCReveal } from "../../components/Motion";
import { IconSearch, IconArrowRight, IconCheck } from "../../components/Icons";
import { LcLabel } from "../../components/Ui";

export const SceneHowTo: React.FC<{ from: number }> = ({ from }) => (
  <AbsoluteFill style={{ fontFamily: LC_FONT }}>
    <div style={{ position: "absolute", top: 218, left: 80 }}>
      <LcLabel at={from + 0.1} tone="green">
        COMMENT COMMENCER
      </LcLabel>
    </div>
    <div style={{ position: "absolute", top: 310, left: 78, width: 930 }}>
      <LCMask at={from + 0.2}>
        <div
          style={{
            fontSize: 58,
            fontWeight: 800,
            lineHeight: 0.95,
            letterSpacing: "-0.04em",
            color: LC.ink,
          }}
        >
          RENDEZ-VOUS GOOGLE
        </div>
      </LCMask>
      <LCMask at={from + 0.6}>
        <div
          style={{
            marginTop: 4,
            display: "inline-block",
            background: LC.green,
            color: LC.ink,
            borderRadius: 20,
            padding: "2px 18px 9px",
            fontSize: 58,
            fontWeight: 800,
            lineHeight: 0.95,
            letterSpacing: "-0.04em",
            boxShadow: "0 20px 44px rgba(92,200,100,0.22)",
          }}
        >
          TAPE LEVELCASH
        </div>
      </LCMask>
      <LCMask at={from + 1.0}>
        <div
          style={{
            marginTop: 4,
            display: "inline-block",
            background: "rgba(6,6,15,0.06)",
            color: LC.ink,
            borderRadius: 20,
            padding: "2px 18px 9px",
            fontSize: 58,
            fontWeight: 800,
            lineHeight: 0.95,
            letterSpacing: "-0.04em",
          }}
        >
          CLIQUE PREMIER LIEN
        </div>
      </LCMask>
    </div>
    <LCReveal at={from + 1.5} fromY={24} fromScale={0.98} style={{ position: "absolute", top: 570, left: 78 }}>
      <div
        style={{
          display: "flex",
          alignItems: "center",
          gap: 16,
          fontSize: 28,
          fontWeight: 600,
          color: LC.muted,
        }}
      >
        <IconSearch size={32} color={LC.green} />
        <span>Pour commencer à investir, rendez-vous sur Google</span>
      </div>
    </LCReveal>
    <LCReveal at={from + 2.0} fromY={24} fromScale={0.98} style={{ position: "absolute", top: 620, left: 78 }}>
      <div
        style={{
          display: "flex",
          alignItems: "center",
          gap: 16,
          fontSize: 28,
          fontWeight: 600,
          color: LC.muted,
        }}
      >
        <IconArrowRight size={32} color={LC.green} />
        <span>Tapez LevelCash, cliquez le premier lien</span>
      </div>
    </LCReveal>
    <div
      style={{
        position: "absolute",
        right: 70,
        top: 150,
        fontSize: 300,
        lineHeight: 0.8,
        fontWeight: 800,
        letterSpacing: "-0.09em",
        color: LC.green,
        opacity: 0.06,
      }}
    >
      GO
    </div>
  </AbsoluteFill>
);
