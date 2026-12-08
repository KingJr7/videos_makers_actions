import React from "react";
import { AbsoluteFill } from "remotion";
import { LC, LC_FONT } from "../../theme";
import { LCMask, LCReveal } from "../../components/Motion";
import { AppWallet, PhoneFrame } from "../../components/Phone";
import { LcFootnote, LcHighlight, LcLabel } from "../../components/Ui";

export const ScenePlatform: React.FC = () => (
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
      <LcLabel at={15.95} tone="green">
        LA PLATEFORME
      </LcLabel>
    </div>

    <div style={{ position: "absolute", top: 300, left: 74, width: 620 }}>
      <LCMask at={16.12}>
        <div
          style={{
            fontSize: 94,
            fontWeight: 800,
            lineHeight: 0.94,
            letterSpacing: "-0.065em",
            color: LC.ink,
          }}
        >
          LEVEL
        </div>
      </LCMask>
      <LCMask at={16.28}>
        <div
          style={{
            marginTop: 2,
            display: "inline-block",
            background: LC.green,
            color: LC.ink,
            borderRadius: 22,
            padding: "0 20px 8px",
            fontSize: 108,
            fontWeight: 800,
            lineHeight: 0.96,
            letterSpacing: "-0.065em",
            boxShadow: "0 22px 48px rgba(92,200,100,0.22)",
          }}
        >
          CASH
        </div>
      </LCMask>
      <LCMask at={16.75}>
        <div
          style={{
            marginTop: 14,
            fontSize: 46,
            fontWeight: 800,
            lineHeight: 1.02,
            letterSpacing: "-0.04em",
            color: LC.ink,
          }}
        >
          INVESTIS TON ARGENT.
        </div>
      </LCMask>
    </div>

    <LCReveal
      at={16.15}
      fromY={54}
      fromScale={0.95}
      style={{
        position: "absolute",
        top: 480,
        right: 34,
        transform: "rotate(-3deg) scale(0.78)",
        transformOrigin: "top right",
      }}
    >
      <PhoneFrame>
        <AppWallet />
      </PhoneFrame>
    </LCReveal>

    <LCReveal
      at={17.1}
      fromY={26}
      style={{ position: "absolute", top: 686, left: 70, width: 570 }}
    >
      <div
        style={{
          borderRadius: 32,
          background: LC.ink,
          boxShadow: "0 30px 70px rgba(6,6,15,0.20)",
          padding: "28px 30px 30px",
          position: "relative",
          overflow: "hidden",
        }}
      >
        <div
          style={{
            position: "absolute",
            right: -70,
            top: -100,
            width: 250,
            height: 250,
            borderRadius: "50%",
            border: `1px solid ${LC.green}`,
            opacity: 0.24,
          }}
        />
        <div
          style={{
            fontSize: 12,
            fontWeight: 800,
            letterSpacing: "0.18em",
            color: "rgba(255,255,255,0.52)",
          }}
        >
          UNE PLATEFORME POUR
        </div>
        <div
          style={{
            marginTop: 9,
            fontSize: 46,
            fontWeight: 800,
            lineHeight: 0.98,
            letterSpacing: "-0.05em",
            color: LC.white,
          }}
        >
          FAIRE TRAVAILLER
          <br />
          <span style={{ color: LC.green }}>TON CAPITAL.</span>
        </div>
      </div>
    </LCReveal>

    <div style={{ position: "absolute", top: 1110, left: 84 }}>
      <LcFootnote at={17.6}>
        TON ARGENT.{" "}
        <LcHighlight style={{ padding: "0 8px 2px" }}>TES DÉCISIONS.</LcHighlight>
      </LcFootnote>
    </div>
  </AbsoluteFill>
);
