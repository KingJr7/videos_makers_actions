import React from "react";
import { AbsoluteFill } from "remotion";
import { LC, LC_FONT } from "../../theme";
import { LCCounter, LCMask, LCReveal } from "../../components/Motion";
import { IconPhone } from "../../components/Icons";
import { LcLabel } from "../../components/Ui";

export const SceneHook: React.FC<{ from: number }> = ({ from }) => (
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
      2000
    </div>

    <div style={{ position: "absolute", top: 218, left: 80 }}>
      <LcLabel at={from + 0.15} tone="green">
        GAGNER EN LIGNE
      </LcLabel>
    </div>

    <div style={{ position: "absolute", top: 300, left: 78, width: 930 }}>
      <LCMask at={from + 0.3}>
        <div
          style={{
            fontSize: 92,
            fontWeight: 800,
            lineHeight: 0.94,
            letterSpacing: "-0.06em",
            color: LC.ink,
          }}
        >
          TU SAVAIS ?
        </div>
      </LCMask>
      <LCMask at={from + 0.85}>
        <div
          style={{
            marginTop: 14,
            fontSize: 58,
            fontWeight: 800,
            lineHeight: 1,
            letterSpacing: "-0.05em",
            color: LC.muted,
          }}
        >
          TU PEUX GAGNER
        </div>
      </LCMask>
      <LCMask at={from + 1.15}>
        <div
          style={{
            marginTop: 6,
            display: "inline-block",
            background: LC.green,
            color: LC.ink,
            borderRadius: 20,
            padding: "2px 18px 9px",
            fontSize: 62,
            fontWeight: 800,
            lineHeight: 0.98,
            letterSpacing: "-0.05em",
            boxShadow: "0 20px 44px rgba(92,200,100,0.22)",
          }}
        >
          DE L'ARGENT
        </div>
      </LCMask>
    </div>

    <LCReveal
      at={from + 2.2}
      fromY={30}
      fromScale={0.98}
      style={{ position: "absolute", top: 648, left: 70, width: 940 }}
    >
      <div
        style={{
          height: 250,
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
            POUR COMMENCER
          </div>
          <div
            style={{
              marginTop: 8,
              display: "flex",
              alignItems: "flex-end",
              gap: 10,
            }}
          >
            <LCCounter
              at={from + 2.5}
              duration={1.1}
              to={2000}
              style={{
                fontSize: 96,
                fontWeight: 800,
                lineHeight: 0.84,
                letterSpacing: "-0.06em",
                color: LC.greenDark,
              }}
            />
            <div
              style={{
                paddingBottom: 6,
                fontSize: 26,
                fontWeight: 800,
                color: LC.greenDark,
              }}
            >
              FCFA
            </div>
          </div>
          <div
            style={{
              marginTop: 10,
              fontSize: 19,
              fontWeight: 600,
              color: LC.muted,
            }}
          >
            Depuis ton téléphone. Un compte suffit.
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
          <IconPhone size={44} color={LC.greenDark} />
        </div>
      </div>
    </LCReveal>
  </AbsoluteFill>
);
