import React from "react";
import { AbsoluteFill } from "remotion";
import { LC, LC_FONT } from "../../theme";
import { LCCounter, LCMask, LCReveal } from "../../components/Motion";
import { IconSpark, IconCash } from "../../components/Icons";
import { LcLabel } from "../../components/Ui";

export const SceneHook: React.FC<{ from: number }> = ({ from }) => (
  <AbsoluteFill style={{ fontFamily: LC_FONT }}>
    <div
      style={{
        position: "absolute",
        right: -18,
        top: 150,
        fontSize: 300,
        lineHeight: 0.8,
        fontWeight: 800,
        letterSpacing: "-0.09em",
        color: LC.green,
        opacity: 0.07,
      }}
    >
      2000
    </div>

    <div style={{ position: "absolute", top: 218, left: 80 }}>
      <LcLabel at={from + 0.1} tone="green">
        BUSINESS CACHÉ
      </LcLabel>
    </div>

    <div style={{ position: "absolute", top: 300, left: 78, width: 930 }}>
      <LCMask at={from + 0.2}>
        <div
          style={{
            fontSize: 58,
            fontWeight: 800,
            lineHeight: 0.98,
            letterSpacing: "-0.05em",
            color: LC.ink,
          }}
        >
          UN BUSINESS
        </div>
      </LCMask>
      <LCMask at={from + 0.7}>
        <div
          style={{
            fontSize: 58,
            fontWeight: 800,
            lineHeight: 0.98,
            letterSpacing: "-0.05em",
            color: LC.ink,
          }}
        >
          DONT PERSONNE
      </LCMask>
      <LCMask at={from + 1.2}>
        <div
          style={{
            fontSize: 58,
            fontWeight: 800,
            lineHeight: 0.98,
            letterSpacing: "-0.05em",
            color: LC.ink,
          }}
        >
          NE PARLE
      </LCMask>
      <LCMask at={from + 1.7}>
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
          SECRET
        </div>
      </LCMask>
    </div>

    <LCReveal
      at={from + 2.3}
      fromY={28}
      fromScale={0.97}
      style={{ position: "absolute", top: 620, left: 70, width: 940 }}
    >
      <div
        style={{
          boxSizing: "border-box",
          borderRadius: 30,
          background: "rgba(255,255,255,0.92)",
          border: "1px solid rgba(6,6,15,0.08)",
          boxShadow: "0 24px 60px rgba(6,6,15,0.08)",
          padding: "26px 30px",
        }}
      >
        <div
          style={{
            display: "flex",
            alignItems: "center",
            gap: 14,
          }}
        >
          <div
            style={{
              width: 56,
              height: 56,
              borderRadius: 16,
              background: LC.greenMist,
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
            }}
          >
            <IconCash size={32} color={LC.greenDark} />
          </div>
          <div>
            <div
              style={{
                fontSize: 11,
                fontWeight: 800,
                letterSpacing: "0.18em",
                color: "rgba(6,6,15,0.4)",
              }}
            >
              REVENUS TÉLÉPHONE
            </div>
            <div
              style={{
                marginTop: 2,
                fontSize: 20,
                fontWeight: 700,
                color: LC.ink,
              }}
            >
              Depuis ton téléphone, sans complexe
            </div>
          </div>
        </div>
        <div style={{ marginTop: 20 }}>
          <LCCounter
            at={from + 2.6}
            duration={1.2}
            to={2000}
            style={{
              fontSize: 98,
              fontWeight: 800,
              lineHeight: 0.82,
              letterSpacing: "-0.06em",
              color: LC.ink,
            }}
          >
            <span style={{ color: LC.green }}> FCFA</span>
          </LCCounter>
          <div
            style={{
              marginTop: 6,
              fontSize: 14,
              fontWeight: 700,
              color: LC.green,
              letterSpacing: "0.08em",
            }}
          >
            SEULEMENT 2000 FCFA POUR COMMENCER
          </div>
        </div>
      </div>
    </LCReveal>
  </AbsoluteFill>
);
