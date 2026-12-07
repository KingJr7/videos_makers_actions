import React from "react";
import { AbsoluteFill } from "remotion";
import { LC, LC_FONT } from "../../theme";
import { LCMask, LCReveal } from "../../components/Motion";
import { IconArrow } from "../../components/Icons";
import { LcFootnote, LcHighlight, LcLabel } from "../../components/Ui";

const line: React.CSSProperties = {
  fontSize: 108,
  fontWeight: 800,
  lineHeight: 0.96,
  letterSpacing: "-0.055em",
  wordSpacing: "0.12em",
  color: LC.ink,
};

export const SceneHook: React.FC = () => (
  <AbsoluteFill style={{ fontFamily: LC_FONT }}>
    <div
      style={{
        position: "absolute",
        right: -40,
        top: 190,
        fontSize: 640,
        lineHeight: 0.8,
        fontWeight: 800,
        letterSpacing: "-0.08em",
        color: LC.green,
        opacity: 0.09,
      }}
    >
      3
    </div>

    <div style={{ position: "absolute", top: 218, left: 80 }}>
      <LcLabel at={0.12} tone="green">
        3 BUSINESS À NE PAS IGNORER
      </LcLabel>
    </div>

    <div
      style={{
        position: "absolute",
        top: 328,
        left: 78,
        width: 930,
        display: "flex",
        flexDirection: "column",
        gap: 2,
      }}
    >
      <LCMask at={0.28}>
        <div style={line}>ENNUYEUX.</div>
      </LCMask>
      <LCMask at={0.58}>
        <div style={line}>MAIS QUI</div>
      </LCMask>
      <LCMask at={0.88}>
        <div style={{ ...line, fontSize: 100 }}>RAPPORTENT</div>
      </LCMask>
      <LCMask at={1.18}>
        <div
          style={{
            ...line,
            fontSize: 154,
            display: "flex",
            alignItems: "center",
            gap: 14,
            marginTop: 4,
          }}
        >
          LE
          <LcHighlight style={{ padding: "0 22px 10px" }}>PLUS.</LcHighlight>
        </div>
      </LCMask>
    </div>

    <LCReveal
      at={1.9}
      fromY={26}
      style={{ position: "absolute", top: 966, left: 78, width: 924 }}
    >
      <div
        style={{
          height: 164,
          borderRadius: 30,
          background: LC.ink,
          boxShadow: "0 30px 70px rgba(6,6,15,0.20)",
          display: "flex",
          alignItems: "center",
          gap: 20,
          padding: "0 26px",
          overflow: "hidden",
          position: "relative",
        }}
      >
        <div
          style={{
            position: "absolute",
            right: -60,
            top: -80,
            width: 260,
            height: 260,
            borderRadius: "50%",
            border: `1px solid ${LC.green}`,
            opacity: 0.24,
          }}
        />
        <div
          style={{
            width: 64,
            height: 64,
            borderRadius: 20,
            background: LC.green,
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            flexShrink: 0,
          }}
        >
          <IconArrow size={32} color={LC.ink} />
        </div>
        <div style={{ flex: 1 }}>
          <div
            style={{
              fontSize: 12,
              fontWeight: 800,
              letterSpacing: "0.18em",
              color: "rgba(255,255,255,0.54)",
            }}
          >
            LEUR POINT COMMUN
          </div>
          <div
            style={{
              marginTop: 7,
              fontSize: 38,
              fontWeight: 800,
              letterSpacing: "-0.04em",
              lineHeight: 1,
              color: LC.white,
            }}
          >
            PEU DE CONCURRENCE.
          </div>
        </div>
        <div
          style={{
            fontSize: 12,
            fontWeight: 800,
            letterSpacing: "0.12em",
            color: LC.green,
          }}
        >
          01—03
        </div>
      </div>
    </LCReveal>

    <div style={{ position: "absolute", top: 1198, left: 84 }}>
      <LcFootnote at={2.4}>DES MARCHÉS SIMPLES. DES GENS PRÊTS À PAYER.</LcFootnote>
    </div>
  </AbsoluteFill>
);
