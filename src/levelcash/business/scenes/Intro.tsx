import React from "react";
import { AbsoluteFill } from "remotion";
import { LC, LC_FONT } from "../../theme";
import { LCMask, LCReveal } from "../../components/Motion";
import { IconArrow, IconSpark } from "../../components/Icons";
import { LcFootnote, LcHighlight, LcLabel } from "../../components/Ui";

export const SceneIntro: React.FC<{
  from: number;
  studentsAt: number;
  subAt: number;
}> = ({ from, studentsAt, subAt }) => (
  <AbsoluteFill style={{ fontFamily: LC_FONT }}>
    <div
      style={{
        position: "absolute",
        right: -22,
        top: 146,
        fontSize: 410,
        lineHeight: 0.8,
        fontWeight: 800,
        letterSpacing: "-0.09em",
        color: LC.green,
        opacity: 0.08,
      }}
    >
      3
    </div>

    <div style={{ position: "absolute", top: 218, left: 80 }}>
      <LcLabel at={from + 0.15} tone="green">
        LE 3E BUSINESS
      </LcLabel>
    </div>

    <div style={{ position: "absolute", top: 300, left: 78, width: 930 }}>
      <LCMask at={from + 0.3}>
        <div
          style={{
            fontSize: 56,
            fontWeight: 800,
            lineHeight: 1,
            letterSpacing: "0.04em",
            color: LC.muted,
          }}
        >
          IDÉAL POUR
        </div>
      </LCMask>
      <LCMask at={Math.max(from + 0.9, studentsAt - 0.3)}>
        <div
          style={{
            marginTop: 4,
            display: "inline-block",
            background: LC.green,
            color: LC.ink,
            borderRadius: 22,
            padding: "0 20px 9px",
            fontSize: 84,
            fontWeight: 800,
            lineHeight: 0.98,
            letterSpacing: "-0.06em",
            boxShadow: "0 22px 48px rgba(92,200,100,0.22)",
          }}
        >
          LES ÉTUDIANTS.
        </div>
      </LCMask>
    </div>

    <LCReveal
      at={from + 1.4}
      fromY={30}
      fromScale={0.98}
      style={{ position: "absolute", top: 616, left: 70, width: 940 }}
    >
      <div
        style={{
          height: 238,
          boxSizing: "border-box",
          borderRadius: 34,
          background: LC.ink,
          boxShadow: "0 34px 76px rgba(6,6,15,0.20)",
          padding: "26px 30px",
          display: "flex",
          alignItems: "center",
          gap: 24,
          position: "relative",
          overflow: "hidden",
        }}
      >
        <div
          style={{
            position: "absolute",
            right: -46,
            top: -100,
            width: 280,
            height: 280,
            borderRadius: "50%",
            border: `1px solid ${LC.green}`,
            opacity: 0.24,
          }}
        />
        <div style={{ flex: 1 }}>
          <div
            style={{
              fontSize: 11,
              fontWeight: 800,
              letterSpacing: "0.18em",
              color: "rgba(255,255,255,0.46)",
            }}
          >
            POUR DÉMARRER
          </div>
          <div
            style={{
              marginTop: 7,
              fontSize: 31,
              fontWeight: 800,
              letterSpacing: "-0.035em",
              color: LC.white,
            }}
          >
            DEPUIS TON TÉLÉPHONE.
          </div>
          <div
            style={{
              marginTop: 8,
              display: "inline-flex",
              alignItems: "center",
              gap: 8,
              height: 38,
              padding: "0 13px",
              borderRadius: 100,
              background: "rgba(255,255,255,0.10)",
              fontSize: 11,
              fontWeight: 800,
              letterSpacing: "0.12em",
              color: "rgba(255,255,255,0.72)",
            }}
          >
            <IconSpark size={16} color={LC.green} />
            2000 FCFA DE CAPITAL
          </div>
        </div>
        <div
          style={{
            width: 122,
            height: 178,
            borderRadius: 24,
            background: "#17171F",
            border: "5px solid rgba(255,255,255,0.13)",
            boxSizing: "border-box",
            padding: "16px 13px",
            flexShrink: 0,
          }}
        >
          <div
            style={{
              width: 32,
              height: 4,
              borderRadius: 4,
              background: "rgba(255,255,255,0.2)",
              margin: "0 auto 17px",
            }}
          />
          <div style={{ display: "flex", gap: 5, marginBottom: 8 }}>
            {[1, 1, 1, 0].map((on, idx) => (
              <div
                key={idx}
                style={{
                  flex: 1,
                  height: 32,
                  borderRadius: 5,
                  background: on ? LC.green : "rgba(255,255,255,0.12)",
                }}
              />
            ))}
          </div>
          <div
            style={{
              fontSize: 9,
              fontWeight: 800,
              letterSpacing: "0.14em",
              color: "rgba(255,255,255,0.42)",
            }}
          >
            BUSINESS
          </div>
          <div
            style={{
              marginTop: 3,
              fontSize: 21,
              fontWeight: 800,
              color: LC.white,
            }}
          >
            + 5 000
          </div>
          <div
            style={{
              fontSize: 8,
              fontWeight: 800,
              letterSpacing: "0.1em",
              color: LC.green,
            }}
          >
            FCFA / JOUR
          </div>
        </div>
      </div>
    </LCReveal>

    <LCReveal
      at={Math.max(from + 3.2, subAt - 0.25)}
      fromY={26}
      style={{ position: "absolute", top: 900, left: 70, width: 940 }}
    >
      <div
        style={{
          height: 132,
          boxSizing: "border-box",
          borderRadius: 30,
          background: LC.green,
          padding: "0 26px",
          display: "flex",
          alignItems: "center",
          justifyContent: "space-between",
          gap: 16,
          boxShadow: "0 26px 60px rgba(92,200,100,0.22)",
        }}
      >
        <div>
          <div
            style={{
              fontSize: 10,
              fontWeight: 800,
              letterSpacing: "0.17em",
              color: "rgba(6,6,15,0.56)",
            }}
          >
            CHAQUE JOUR
          </div>
          <div
            style={{
              marginTop: 4,
              fontSize: 34,
              fontWeight: 800,
              letterSpacing: "-0.035em",
              color: LC.ink,
            }}
          >
            ABONNE-TOI.
          </div>
        </div>
        <div
          style={{
            height: 54,
            padding: "0 18px",
            borderRadius: 100,
            background: LC.ink,
            display: "flex",
            alignItems: "center",
            gap: 9,
            fontSize: 13,
            fontWeight: 800,
            letterSpacing: "0.05em",
            color: LC.white,
            flexShrink: 0,
          }}
        >
          SUIVRE
          <IconArrow size={17} color={LC.green} />
        </div>
      </div>
    </LCReveal>

    <div style={{ position: "absolute", top: 1060, left: 84 }}>
      <LcFootnote at={Math.max(from + 4.1, subAt + 0.55)}>
        DES IDÉES DE BUSINESS{" "}
        <LcHighlight style={{ padding: "0 7px 2px" }}>CHAQUE JOUR.</LcHighlight>
      </LcFootnote>
    </div>
  </AbsoluteFill>
);
