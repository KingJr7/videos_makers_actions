import React from "react";
import { AbsoluteFill } from "remotion";
import { LC, LC_FONT } from "../../theme";
import { LCMask, LCReveal } from "../../components/Motion";
import { IconCheck, IconWallet } from "../../components/Icons";
import { LcFootnote, LcHighlight, LcLabel } from "../../components/Ui";

export const SceneTest: React.FC = () => (
  <AbsoluteFill style={{ fontFamily: LC_FONT }}>
    <div
      style={{
        position: "absolute",
        right: -10,
        top: 150,
        fontSize: 380,
        lineHeight: 0.8,
        fontWeight: 800,
        letterSpacing: "-0.09em",
        color: LC.green,
        opacity: 0.08,
      }}
    >
      0
    </div>

    <div style={{ position: "absolute", top: 218, left: 80 }}>
      <LcLabel at={25.95} tone="green">
        POUR COMMENCER
      </LcLabel>
    </div>

    <div style={{ position: "absolute", top: 300, left: 78, width: 930 }}>
      <LCMask at={26.15}>
        <div
          style={{
            fontSize: 116,
            fontWeight: 800,
            lineHeight: 0.94,
            letterSpacing: "-0.06em",
            wordSpacing: "0.08em",
            color: LC.ink,
          }}
        >
          TESTE.
        </div>
      </LCMask>
      <LCMask at={26.55}>
        <div
          style={{
            marginTop: 3,
            display: "flex",
            alignItems: "center",
            gap: 10,
            fontSize: 92,
            fontWeight: 800,
            lineHeight: 0.96,
            letterSpacing: "-0.06em",
            color: LC.ink,
          }}
        >
          <LcHighlight style={{ padding: "0 18px 8px" }}>
            GRATUITEMENT.
          </LcHighlight>
        </div>
      </LCMask>
    </div>

    <LCReveal
      at={27.7}
      fromY={30}
      fromScale={0.98}
      style={{ position: "absolute", top: 620, left: 70, width: 940 }}
    >
      <div
        style={{
          height: 248,
          borderRadius: 34,
          background: "rgba(255,255,255,0.92)",
          border: "1px solid rgba(6,6,15,0.09)",
          boxShadow: "0 30px 70px rgba(6,6,15,0.10)",
          padding: "30px 32px",
          display: "flex",
          alignItems: "center",
          gap: 26,
        }}
      >
        <div
          style={{
            width: 132,
            height: 132,
            borderRadius: 36,
            background: LC.green,
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            flexShrink: 0,
          }}
        >
          <IconWallet size={68} color={LC.ink} />
        </div>
        <div style={{ flex: 1 }}>
          <div
            style={{
              fontSize: 12,
              fontWeight: 800,
              letterSpacing: "0.18em",
              color: LC.faint,
            }}
          >
            POUR TESTER L’APPLICATION
          </div>
          <div
            style={{
              marginTop: 4,
              fontSize: 88,
              fontWeight: 800,
              lineHeight: 0.92,
              letterSpacing: "-0.065em",
              color: LC.ink,
            }}
          >
            0 FCFA.
          </div>
        </div>
      </div>
    </LCReveal>

    <LCReveal
      at={28.45}
      fromY={24}
      style={{
        position: "absolute",
        top: 916,
        left: 76,
        display: "flex",
        alignItems: "center",
        gap: 12,
      }}
    >
      {["INSCRIPTION", "MISSIONS", "REVENUS"].map((label, index) => (
        <React.Fragment key={label}>
          <div
            style={{
              height: 60,
              padding: "0 17px",
              borderRadius: 100,
              background: index === 2 ? LC.ink : LC.greenSoft,
              border: `1px solid ${
                index === 2 ? LC.ink : "rgba(92,200,100,0.32)"
              }`,
              display: "flex",
              alignItems: "center",
              gap: 7,
              fontSize: 12,
              fontWeight: 800,
              letterSpacing: "0.07em",
              color: index === 2 ? LC.white : LC.greenDark,
            }}
          >
            <IconCheck size={15} color={index === 2 ? LC.green : LC.greenDark} />
            {label}
          </div>
          {index < 2 ? (
            <span style={{ fontSize: 22, fontWeight: 800, color: LC.faint }}>
              →
            </span>
          ) : null}
        </React.Fragment>
      ))}
    </LCReveal>

    <div style={{ position: "absolute", top: 1052, left: 78 }}>
      <LCReveal at={28.9} fromY={18}>
        <div
          style={{
            display: "inline-flex",
            alignItems: "center",
            gap: 10,
            padding: "11px 18px",
            borderRadius: 100,
            background: LC.ink,
            color: LC.white,
            fontSize: 15,
            fontWeight: 800,
            letterSpacing: "0.1em",
          }}
        >
          <span
            style={{
              width: 8,
              height: 8,
              borderRadius: "50%",
              background: LC.green,
            }}
          />
          TES PREMIERS REVENUS T’ATTENDENT.
        </div>
      </LCReveal>
    </div>

    <div style={{ position: "absolute", top: 1172, left: 84 }}>
      <LcFootnote at={29.2}>AUCUN FRAIS POUR COMMENCER.</LcFootnote>
    </div>
  </AbsoluteFill>
);
