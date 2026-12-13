import React from "react";
import { AbsoluteFill } from "remotion";
import { LC, LC_FONT } from "../../theme";
import { LCMask, LCReveal } from "../../components/Motion";
import { IconCash, IconSpark, IconCheck, IconPhone } from "../../components/Icons";
import { LcLabel } from "../../components/Ui";

export const ScenePlatform: React.FC<{ from: number }> = ({ from }) => (
  <AbsoluteFill style={{ fontFamily: LC_FONT }}>
    <div style={{ position: "absolute", top: 218, left: 80 }}>
      <LcLabel at={from + 0.12} tone="green">
        L'APPLICATION
      </LcLabel>
    </div>

    <div style={{ position: "absolute", top: 300, left: 78, width: 930 }}>
      <LCMask at={from + 0.25}>
        <div
          style={{
            fontSize: 64,
            fontWeight: 800,
            lineHeight: 0.98,
            letterSpacing: "-0.05em",
            color: LC.ink,
          }}
        >
          TE PERMET D'INVESTIR
      </LCMask>
      <LCMask at={from + 0.7}>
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
            lineHeight: 0.98,
            letterSpacing: "-0.05em",
            boxShadow: "0 20px 44px rgba(92,200,100,0.22)",
          }}
        >
          DEPUIS TON TÉLÉPHONE
        </div>
      </LCMask>
    </div>

    <LCReveal
      at={from + 1.3}
      fromY={30}
      fromScale={0.98}
      style={{ position: "absolute", top: 560, left: 70, width: 940 }}
    >
      <div
        style={{
          boxSizing: "border-box",
          borderRadius: 34,
          background: LC.ink,
          padding: "30px 34px",
          boxShadow: "0 40px 90px rgba(6,6,15,0.22)",
        }}
      >
        <div
          style={{
            display: "flex",
            alignItems: "center",
            justifyContent: "space-between",
          }}
        >
          <div
            style={{
              fontSize: 11,
              fontWeight: 800,
              letterSpacing: "0.18em",
              color: "rgba(255,255,255,0.48)",
            }}
          >
            TON RÉSEAU WHATSAPP
          </div>
          <div
            style={{
              width: 54,
              height: 54,
              borderRadius: 16,
              background: "rgba(92,200,100,0.16)",
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
            }}
          >
            <IconPhone size={30} color={LC.green} />
          </div>
        </div>
        <div
          style={{
            marginTop: 14,
            fontSize: 28,
            fontWeight: 700,
            color: LC.white,
          }}
        >
          Augmente ton revenu avec tes contacts.
        </div>
        <LCReveal at={from + 2.0} fromY={12} style={{ marginTop: 18 }}>
          <div
            style={{
              display: "inline-flex",
              alignItems: "center",
              gap: 10,
              background: "rgba(92,200,100,0.16)",
              border: "1px solid rgba(92,200,100,0.35)",
              borderRadius: 100,
              padding: "10px 18px",
              fontSize: 16,
              fontWeight: 700,
              color: LC.green,
            }}
          >
            <IconCheck size={18} color={LC.green} />
            Pas de compétences requises, accessible à tous.
          </div>
        </LCReveal>
      </div>
    </LCReveal>

    <LCReveal
      at={from + 4.5}
      fromY={26}
      fromScale={0.98}
      style={{ position: "absolute", top: 860, left: 70, width: 940 }}
    >
      <div
        style={{
          boxSizing: "border-box",
          borderRadius: 30,
          background: "rgba(255,255,255,0.94)",
          border: "1px solid rgba(6,6,15,0.09)",
          boxShadow: "0 26px 64px rgba(6,6,15,0.09)",
          padding: "24px 28px",
        }}
      >
        <div style={{ display: "flex", alignItems: "center", gap: 16 }}>
          <div
            style={{
              width: 58,
              height: 58,
              borderRadius: 17,
              background: LC.greenMist,
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              flexShrink: 0,
            }}
          >
            <IconSpark size={30} color={LC.greenDark} />
          </div>
          <div style={{ flex: 1 }}>
            <div
              style={{
                fontSize: 24,
                fontWeight: 800,
                letterSpacing: "-0.03em",
                color: LC.ink,
              }}
            >
              Accessible sans expérience
            </div>
            <div
              style={{
                marginTop: 2,
                fontSize: 15,
                fontWeight: 600,
                color: LC.muted,
              }}
            >
              Tu n'as pas besoin de compétences pour débuter
            </div>
          </div>
          <div
            style={{
              background: LC.green,
              borderRadius: 100,
              padding: "7px 13px",
              fontSize: 13,
              fontWeight: 800,
              letterSpacing: "0.04em",
              color: LC.ink,
              flexShrink: 0,
            }}
          >
            POUR TOUS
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
      2000
    </div>
  </AbsoluteFill>
);
