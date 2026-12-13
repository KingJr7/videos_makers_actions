import React from "react";
import { AbsoluteFill } from "remotion";
import { LC, LC_FONT } from "../../theme";
import { LCMask, LCReveal, LCFade } from "../../components/Motion";
import { IconComment, IconArrowRight } from "../../components/Icons";
import { LcLabel } from "../../components/Ui";

export const SceneFinal: React.FC<{ from: number }> = ({ from }) => (
  <AbsoluteFill style={{ fontFamily: LC_FONT }}>
    <div style={{ position: "absolute", top: 218, left: 80 }}>
      <LcLabel at={from + 0.1} tone="green">
        DITES-MOI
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
          EN COMMENTAIRE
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
          AS-TU DÉJÀ PENSÉ À INVESTIR ?
        </div>
      </LCMask>
    </div>
    <LCReveal at={from + 1.3} fromY={24} fromScale={0.98} style={{ position: "absolute", top: 570, left: 78 }}>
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
        <IconComment size={32} color={LC.green} />
        <span>Si vous avez déjà pensé à investir</span>
      </div>
    </LCReveal>
    <LCReveal at={from + 1.7} fromY={24} fromScale={0.98} style={{ position: "absolute", top: 620, left: 78 }}>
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
        <span>et si vous connaissez d'autres plateformes</span>
      </div>
    </LCReveal>
    <LCReveal
      at={from + 2.8}
      fromY={20}
      fromScale={0.98}
      style={{ position: "absolute", top: 934, left: 70, width: 940 }}
    >
      <div
        style={{
          boxSizing: "border-box",
          borderRadius: 30,
          background: "rgba(255,255,255,0.94)",
          border: "1px solid rgba(6,6,15,0.09)",
          boxShadow: "0 26px 64px rgba(6,6,15,0.09)",
          padding: "28px 32px",
          display: "flex",
          alignItems: "center",
          gap: 20,
        }}
      >
        <div
          style={{
            width: 70,
            height: 70,
            borderRadius: 20,
            background: LC.green,
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            flexShrink: 0,
          }}
        >
          <IconArrowRight size={36} color={LC.ink} />
        </div>
        <div style={{ flex: 1 }}>
          <div
            style={{
              fontSize: 11,
              fontWeight: 800,
              letterSpacing: "0.18em",
              color: "rgba(6,6,15,0.4)",
            }}
          >
            RECHERCHE MAINTENANT
          </div>
          <div
            style={{
              marginTop: 4,
              fontSize: 26,
              fontWeight: 800,
              letterSpacing: "-0.03em",
              color: LC.ink,
            }}
          >
            LevelCash sur Google
          </div>
        </div>
      </div>
    </LCReveal>
    <div
      style={{
        position: "absolute",
        right: -18,
        top: 850,
        fontSize: 300,
        lineHeight: 0.8,
        fontWeight: 800,
        letterSpacing: "-0.09em",
        color: LC.green,
        opacity: 0.05,
      }}
    >
      ?
    </div>
  </AbsoluteFill>
);
