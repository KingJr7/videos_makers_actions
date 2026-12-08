import React from "react";
import { AbsoluteFill } from "remotion";
import { LC, LC_FONT } from "../../theme";
import { LCMask, LCReveal } from "../../components/Motion";
import { AppWallet, PhoneFrame } from "../../components/Phone";
import { LcFootnote, LcHighlight, LcLabel } from "../../components/Ui";

export const SceneHook: React.FC = () => (
  <AbsoluteFill style={{ fontFamily: LC_FONT }}>
    <div
      style={{
        position: "absolute",
        right: -30,
        top: 150,
        fontSize: 560,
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
      <LcLabel at={0.14} tone="green">
        LE POINT DE DÉPART
      </LcLabel>
    </div>

    <div style={{ position: "absolute", top: 300, left: 74, width: 590 }}>
      <LCMask at={0.3}>
        <div
          style={{
            fontSize: 178,
            fontWeight: 800,
            lineHeight: 0.86,
            letterSpacing: "-0.075em",
            color: LC.ink,
          }}
        >
          2 000
        </div>
      </LCMask>
      <LCReveal at={0.72} fromY={20}>
        <div
          style={{
            marginTop: 8,
            fontSize: 44,
            fontWeight: 800,
            letterSpacing: "0.06em",
            color: LC.muted,
          }}
        >
          FCFA POUR INVESTIR.
        </div>
      </LCReveal>
    </div>

    <LCReveal
      at={0.9}
      fromY={54}
      fromScale={0.96}
      style={{
        position: "absolute",
        top: 458,
        right: 48,
        transform: "rotate(3deg) scale(0.84)",
        transformOrigin: "top right",
      }}
    >
      <PhoneFrame>
        <AppWallet />
      </PhoneFrame>
    </LCReveal>

    <LCReveal
      at={2.3}
      fromY={28}
      fromScale={0.98}
      style={{ position: "absolute", top: 780, left: 70, width: 510 }}
    >
      <div
        style={{
          minHeight: 178,
          borderRadius: 32,
          background: LC.ink,
          boxShadow: "0 30px 70px rgba(6,6,15,0.20)",
          padding: "24px 28px 26px",
          position: "relative",
          overflow: "hidden",
        }}
      >
        <div
          style={{
            position: "absolute",
            right: -60,
            top: -80,
            width: 230,
            height: 230,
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
          LE CAPITAL MINIMUM
        </div>
        <div
          style={{
            marginTop: 10,
            fontSize: 52,
            fontWeight: 800,
            lineHeight: 0.94,
            letterSpacing: "-0.055em",
            color: LC.white,
          }}
        >
          2 000
          <span
            style={{
              marginLeft: 10,
              fontSize: 25,
              letterSpacing: "0.02em",
              color: LC.green,
            }}
          >
            FCFA
          </span>
        </div>
        <div
          style={{
            marginTop: 6,
            fontSize: 18,
            fontWeight: 700,
            letterSpacing: "0.04em",
            color: "rgba(255,255,255,0.58)",
          }}
        >
          POUR COMMENCER.
        </div>
      </div>
    </LCReveal>

    <LCReveal
      at={5.14}
      fromY={24}
      style={{ position: "absolute", top: 1012, left: 70 }}
    >
      <div
        style={{
          display: "inline-flex",
          alignItems: "center",
          gap: 14,
          height: 86,
          padding: "0 30px 0 24px",
          borderRadius: 100,
          background: LC.green,
          boxShadow: "0 24px 54px rgba(92,200,100,0.24)",
        }}
      >
        <span
          style={{
            width: 48,
            height: 48,
            borderRadius: "50%",
            background: LC.ink,
            display: "inline-flex",
            alignItems: "center",
            justifyContent: "center",
            color: LC.green,
            fontSize: 28,
            fontWeight: 800,
          }}
        >
          ✓
        </span>
        <span
          style={{
            fontSize: 28,
            fontWeight: 800,
            letterSpacing: "0.02em",
            color: LC.ink,
          }}
        >
          DEPUIS TON TÉLÉPHONE
        </span>
      </div>
    </LCReveal>

    <div style={{ position: "absolute", top: 1172, left: 84 }}>
      <LcFootnote at={5.7}>
        ULTRA SIMPLE.{" "}
        <LcHighlight style={{ padding: "0 8px 2px" }}>SANS COMPLEXITÉ.</LcHighlight>
      </LcFootnote>
    </div>
  </AbsoluteFill>
);
