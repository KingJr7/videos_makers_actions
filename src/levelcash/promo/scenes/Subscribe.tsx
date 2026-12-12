import React from "react";
import { AbsoluteFill } from "remotion";
import { LC, LC_FONT } from "../../theme";
import { LCMask, LCReveal } from "../../components/Motion";
import { IconCheck, IconSpark } from "../../components/Icons";
import { LcLabel } from "../../components/Ui";

export const SceneSubscribe: React.FC<{ from: number }> = ({ from }) => (
  <AbsoluteFill style={{ fontFamily: LC_FONT }}>
    <div
      style={{
        position: "absolute",
        right: -18,
        top: 140,
        fontSize: 400,
        lineHeight: 0.8,
        fontWeight: 800,
        letterSpacing: "-0.09em",
        color: LC.green,
        opacity: 0.07,
      }}
    >
      ABO
    </div>

    <div style={{ position: "absolute", top: 218, left: 80 }}>
      <LcLabel at={from + 0.15} tone="dark">
        ICI ON PARLE DE
      </LcLabel>
    </div>

    <div style={{ position: "absolute", top: 300, left: 78, width: 930 }}>
      <LCMask at={from + 0.3}>
        <div
          style={{
            fontSize: 84,
            fontWeight: 800,
            lineHeight: 0.94,
            letterSpacing: "-0.06em",
            color: LC.ink,
          }}
        >
          BUSINESS
        </div>
      </LCMask>
      <LCMask at={from + 0.8}>
        <div
          style={{
            marginTop: 8,
            display: "inline-block",
            background: LC.green,
            color: LC.ink,
            borderRadius: 20,
            padding: "2px 18px 9px",
            fontSize: 66,
            fontWeight: 800,
            lineHeight: 0.98,
            letterSpacing: "-0.05em",
            boxShadow: "0 20px 44px rgba(92,200,100,0.22)",
          }}
        >
          & REVENUS
        </div>
      </LCMask>
      <LCMask at={from + 1.4}>
        <div
          style={{
            marginTop: 14,
            fontSize: 40,
            fontWeight: 700,
            lineHeight: 1.14,
            letterSpacing: "-0.035em",
            color: LC.muted,
          }}
        >
          depuis ton téléphone.
        </div>
      </LCMask>
    </div>

    <LCReveal
      at={from + 2.1}
      fromY={30}
      fromScale={0.98}
      style={{ position: "absolute", top: 656, left: 70, width: 940 }}
    >
      <div
        style={{
          boxSizing: "border-box",
          borderRadius: 34,
          background: "rgba(255,255,255,0.94)",
          border: "1px solid rgba(6,6,15,0.09)",
          boxShadow: "0 32px 74px rgba(6,6,15,0.10)",
          padding: "30px 34px",
          display: "flex",
          alignItems: "center",
          justifyContent: "space-between",
          gap: 22,
        }}
      >
        <div>
          <div
            style={{
              fontSize: 11,
              fontWeight: 800,
              letterSpacing: "0.18em",
              color: LC.faint,
            }}
          >
            POUR NE RIEN RATER
          </div>
          <div
            style={{
              marginTop: 8,
              display: "inline-flex",
              alignItems: "center",
              gap: 14,
              background: LC.ink,
              color: LC.white,
              borderRadius: 22,
              padding: "14px 26px 16px",
              fontSize: 44,
              fontWeight: 800,
              letterSpacing: "-0.04em",
              lineHeight: 1,
            }}
          >
            <IconCheck size={30} color={LC.green} />
            ABONNE-TOI
          </div>
          <div
            style={{
              marginTop: 12,
              fontSize: 18,
              fontWeight: 600,
              color: LC.muted,
            }}
          >
            Chaque vidéo = une idée de revenu.
          </div>
        </div>
        <div
          style={{
            width: 92,
            height: 92,
            borderRadius: 28,
            background: LC.greenSoft,
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            flexShrink: 0,
          }}
        >
          <IconSpark size={44} color={LC.greenDark} />
        </div>
      </div>
    </LCReveal>
  </AbsoluteFill>
);
