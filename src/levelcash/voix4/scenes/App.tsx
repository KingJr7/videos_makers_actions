import React from "react";
import { AbsoluteFill } from "remotion";
import { LC, LC_FONT } from "../../theme";
import { LCMask, LCReveal } from "../../components/Motion";
import { AppSurvey, PhoneFrame } from "../../components/Phone";
import { LcFootnote, LcHighlight, LcLabel } from "../../components/Ui";

export const SceneApp: React.FC = () => (
  <AbsoluteFill style={{ fontFamily: LC_FONT }}>
    <div
      style={{
        position: "absolute",
        right: -20,
        top: 150,
        fontSize: 420,
        lineHeight: 0.8,
        fontWeight: 800,
        letterSpacing: "-0.09em",
        color: LC.green,
        opacity: 0.08,
      }}
    >
      LC
    </div>

    <div style={{ position: "absolute", top: 218, left: 80 }}>
      <LcLabel at={10.7} tone="green">
        L’APPLICATION
      </LcLabel>
    </div>

    <div style={{ position: "absolute", top: 300, left: 74, width: 620 }}>
      <LCMask at={10.9}>
        <div
          style={{
            fontSize: 88,
            fontWeight: 800,
            lineHeight: 0.94,
            letterSpacing: "-0.065em",
            color: LC.ink,
          }}
        >
          LEVEL
        </div>
      </LCMask>
      <LCMask at={11.08}>
        <div
          style={{
            marginTop: 2,
            display: "inline-block",
            background: LC.green,
            color: LC.ink,
            borderRadius: 22,
            padding: "0 20px 8px",
            fontSize: 104,
            fontWeight: 800,
            lineHeight: 0.96,
            letterSpacing: "-0.065em",
            boxShadow: "0 22px 48px rgba(92,200,100,0.22)",
          }}
        >
          CASH
        </div>
      </LCMask>
      <LCMask at={12.55}>
        <div
          style={{
            marginTop: 12,
            fontSize: 40,
            fontWeight: 800,
            lineHeight: 1.05,
            letterSpacing: "-0.04em",
            color: LC.ink,
          }}
        >
          GAGNE AVEC TON AVIS.
        </div>
      </LCMask>
    </div>

    <LCReveal
      at={10.95}
      fromY={54}
      fromScale={0.95}
      style={{
        position: "absolute",
        top: 458,
        right: 38,
        transform: "rotate(-3deg) scale(0.8)",
        transformOrigin: "top right",
      }}
    >
      <PhoneFrame>
        <AppSurvey selectedAt={15.5} rewardAt={16.2} />
      </PhoneFrame>
    </LCReveal>

    <LCReveal
      at={14.15}
      fromY={28}
      fromScale={0.98}
      style={{ position: "absolute", top: 648, left: 70, width: 570 }}
    >
      <div
        style={{
          borderRadius: 32,
          background: "rgba(255,255,255,0.92)",
          border: "1px solid rgba(6,6,15,0.09)",
          boxShadow: "0 30px 70px rgba(6,6,15,0.10)",
          padding: "28px 28px 26px",
          position: "relative",
          overflow: "hidden",
        }}
      >
        <div
          style={{
            position: "absolute",
            left: 0,
            top: 24,
            bottom: 24,
            width: 7,
            borderRadius: 7,
            background: LC.green,
          }}
        />
        <div style={{ paddingLeft: 10 }}>
          <div
            style={{
              fontSize: 12,
              fontWeight: 800,
              letterSpacing: "0.18em",
              color: LC.faint,
            }}
          >
            LE PRINCIPE
          </div>
          <div
            style={{
              marginTop: 9,
              fontSize: 52,
              fontWeight: 800,
              lineHeight: 0.96,
              letterSpacing: "-0.055em",
              color: LC.ink,
            }}
          >
            DONNE TON AVIS.
          </div>
          <div
            style={{
              marginTop: 10,
              fontSize: 24,
              fontWeight: 700,
              lineHeight: 1.2,
              color: LC.muted,
            }}
          >
            Sur les entreprises et leurs produits.
          </div>
          <div
            style={{
              marginTop: 18,
              display: "inline-flex",
              alignItems: "center",
              gap: 10,
              height: 54,
              padding: "0 18px",
              borderRadius: 100,
              background: LC.greenSoft,
              border: "1px solid rgba(92,200,100,0.36)",
              fontSize: 15,
              fontWeight: 800,
              letterSpacing: "0.06em",
              color: LC.greenDark,
            }}
          >
            + 250 FCFA PAR SONDAGE
          </div>
        </div>
      </div>
    </LCReveal>

    <LCReveal
      at={17.2}
      fromY={18}
      style={{ position: "absolute", top: 1052, left: 82 }}
    >
      <div
        style={{
          display: "inline-flex",
          alignItems: "center",
          gap: 10,
          padding: "11px 18px",
          borderRadius: 100,
          background: LC.ink,
          color: LC.white,
          fontSize: 16,
          fontWeight: 800,
          letterSpacing: "0.12em",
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
        PAIEMENT DIRECT
      </div>
    </LCReveal>

    <div style={{ position: "absolute", top: 1176, left: 84 }}>
      <LcFootnote at={17.45}>
        TON AVIS A UNE VALEUR.{" "}
        <LcHighlight style={{ padding: "0 8px 2px" }}>MONNAIE COURANTE.</LcHighlight>
      </LcFootnote>
    </div>
  </AbsoluteFill>
);
