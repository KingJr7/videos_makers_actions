import React from "react";
import { AbsoluteFill } from "remotion";
import { LC, LC_FONT } from "../../theme";
import { LCMask, LCReveal } from "../../components/Motion";
import { IconCheck, IconPhone } from "../../components/Icons";
import { LcFootnote, LcHighlight, LcLabel } from "../../components/Ui";

const days = ["L", "M", "M", "J", "V", "S", "D"];

export const SceneGains: React.FC = () => (
  <AbsoluteFill style={{ fontFamily: LC_FONT }}>
    <div
      style={{
        position: "absolute",
        right: -10,
        top: 150,
        fontSize: 390,
        lineHeight: 0.8,
        fontWeight: 800,
        letterSpacing: "-0.09em",
        color: LC.green,
        opacity: 0.08,
      }}
    >
      +
    </div>

    <div style={{ position: "absolute", top: 218, left: 80 }}>
      <LcLabel at={24.8} tone="green">
        CHAQUE JOUR
      </LcLabel>
    </div>

    <div style={{ position: "absolute", top: 300, left: 78, width: 930 }}>
      <LCMask at={24.98}>
        <div
          style={{
            fontSize: 96,
            fontWeight: 800,
            lineHeight: 0.96,
            letterSpacing: "-0.06em",
            wordSpacing: "0.06em",
            color: LC.ink,
          }}
        >
          REVENU
        </div>
      </LCMask>
      <LCMask at={25.2}>
        <div
          style={{
            marginTop: 2,
            display: "flex",
            alignItems: "center",
            gap: 10,
            fontSize: 96,
            fontWeight: 800,
            lineHeight: 0.96,
            letterSpacing: "-0.06em",
            color: LC.ink,
          }}
        >
          <LcHighlight style={{ padding: "0 18px 8px" }}>STABLE.</LcHighlight>
        </div>
      </LCMask>
      <LCMask at={26.02}>
        <div
          style={{
            marginTop: 18,
            fontSize: 40,
            fontWeight: 800,
            letterSpacing: "0.04em",
            color: LC.greenDark,
          }}
        >
          TOUS LES JOURS.
        </div>
      </LCMask>
    </div>

    <LCReveal
      at={25.05}
      fromY={28}
      fromScale={0.98}
      style={{ position: "absolute", top: 676, left: 70, width: 940 }}
    >
      <div
        style={{
          height: 206,
          borderRadius: 32,
          background: "rgba(255,255,255,0.92)",
          border: "1px solid rgba(6,6,15,0.09)",
          boxShadow: "0 28px 68px rgba(6,6,15,0.09)",
          padding: "24px 28px",
          display: "flex",
          alignItems: "center",
          gap: 22,
        }}
      >
        <div
          style={{
            width: 70,
            height: 70,
            borderRadius: 22,
            background: LC.greenSoft,
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            flexShrink: 0,
          }}
        >
          <IconCheck size={38} color={LC.greenDark} />
        </div>
        <div style={{ flex: 1 }}>
          <div
            style={{
              fontSize: 12,
              fontWeight: 800,
              letterSpacing: "0.17em",
              color: LC.faint,
            }}
          >
            UN REVENU QUI REVIENT
          </div>
          <div style={{ marginTop: 12, display: "flex", gap: 9 }}>
            {days.map((day, index) => (
              <div
                key={`${day}-${index}`}
                style={{
                  flex: 1,
                  height: 58,
                  borderRadius: 16,
                  background: index < 5 ? LC.green : LC.greenMist,
                  border: `1px solid ${
                    index < 5 ? "rgba(92,200,100,0.4)" : "rgba(6,6,15,0.06)"
                  }`,
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "center",
                  fontSize: 13,
                  fontWeight: 800,
                  color: index < 5 ? LC.ink : LC.faint,
                }}
              >
                {day}
              </div>
            ))}
          </div>
        </div>
      </div>
    </LCReveal>

    <LCReveal
      at={26.9}
      fromY={30}
      fromScale={0.98}
      style={{ position: "absolute", top: 906, left: 70, width: 940 }}
    >
      <div
        style={{
          height: 204,
          borderRadius: 32,
          background: LC.ink,
          boxShadow: "0 30px 70px rgba(6,6,15,0.20)",
          padding: "24px 28px",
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
            right: -60,
            top: -90,
            width: 240,
            height: 240,
            borderRadius: "50%",
            border: `1px solid ${LC.green}`,
            opacity: 0.24,
          }}
        />
        <div
          style={{
            fontSize: 78,
            fontWeight: 800,
            lineHeight: 0.9,
            letterSpacing: "-0.065em",
            color: LC.green,
          }}
        >
          30
        </div>
        <div style={{ flex: 1 }}>
          <div
            style={{
              fontSize: 12,
              fontWeight: 800,
              letterSpacing: "0.18em",
              color: "rgba(255,255,255,0.52)",
            }}
          >
            JOURS
          </div>
          <div
            style={{
              marginTop: 5,
              fontSize: 32,
              fontWeight: 800,
              lineHeight: 1,
              letterSpacing: "-0.04em",
              color: LC.white,
            }}
          >
            POUR UN NOUVEAU TÉLÉPHONE.
          </div>
        </div>
        <div
          style={{
            width: 78,
            height: 118,
            borderRadius: 18,
            border: `3px solid ${LC.green}`,
            background: "rgba(255,255,255,0.06)",
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            flexShrink: 0,
          }}
        >
          <IconPhone size={36} color={LC.green} />
        </div>
      </div>
    </LCReveal>

    <div style={{ position: "absolute", top: 1150, left: 84 }}>
      <LcFootnote at={28.1}>
        UN OBJECTIF CONCRET.{" "}
        <LcHighlight style={{ padding: "0 8px 2px" }}>PAS UN RÊVE.</LcHighlight>
      </LcFootnote>
    </div>
  </AbsoluteFill>
);
