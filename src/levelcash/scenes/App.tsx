import React from "react";
import { AbsoluteFill } from "remotion";
import { LC, LC_FONT } from "../theme";
import { LCMask, LCReveal } from "../components/Motion";
import { AppSurvey, PhoneFrame } from "../components/Phone";
import { IconSpark } from "../components/Icons";
import { LcFootnote, LcLabel } from "../components/Ui";

const Callout: React.FC<{
  at: number;
  index: string;
  title: string;
  sub: string;
  style: React.CSSProperties;
}> = ({ at, index, title, sub, style }) => (
  <LCReveal
    at={at}
    fromY={22}
    style={{ position: "absolute", width: 244, zIndex: 8, ...style }}
  >
    <div
      style={{
        background: "rgba(255,255,255,0.92)",
        border: "1px solid rgba(6,6,15,0.09)",
        borderRadius: 22,
        padding: "18px 18px 17px",
        boxShadow: "0 18px 42px rgba(6,6,15,0.09)",
      }}
    >
      <div
        style={{
          display: "flex",
          alignItems: "center",
          justifyContent: "space-between",
          color: LC.greenDark,
          fontSize: 11,
          fontWeight: 800,
          letterSpacing: "0.16em",
        }}
      >
        <span>{index}</span>
        <span
          style={{
            width: 8,
            height: 8,
            borderRadius: 3,
            background: LC.green,
            display: "inline-block",
          }}
        />
      </div>
      <div
        style={{
          marginTop: 12,
          fontSize: 25,
          fontWeight: 800,
          lineHeight: 1,
          letterSpacing: "-0.045em",
          color: LC.ink,
        }}
      >
        {title}
      </div>
      <div
        style={{
          marginTop: 8,
          fontSize: 13,
          fontWeight: 600,
          lineHeight: 1.25,
          color: LC.muted,
        }}
      >
        {sub}
      </div>
    </div>
  </LCReveal>
);

export const SceneApp: React.FC = () => (
  <AbsoluteFill style={{ fontFamily: LC_FONT }}>
    <div style={{ position: "absolute", top: 178, left: 80 }}>
      <LcLabel at={19.48}>LA DÉCOUVERTE</LcLabel>
    </div>

    <div style={{ position: "absolute", top: 240, left: 78, width: 930 }}>
      <LCMask at={19.55}>
        <div
          style={{
            fontSize: 66,
            fontWeight: 800,
            lineHeight: 0.99,
            letterSpacing: "-0.045em",
            wordSpacing: "0.12em",
            color: LC.ink,
          }}
        >
          GAGNER DEPUIS
        </div>
      </LCMask>
      <LCMask at={19.9}>
        <div
          style={{
            fontSize: 66,
            fontWeight: 800,
            lineHeight: 0.99,
            letterSpacing: "-0.045em",
            wordSpacing: "0.12em",
            color: LC.ink,
          }}
        >
          TON TÉLÉPHONE.
        </div>
      </LCMask>
    </div>

    <div
      style={{
        position: "absolute",
        left: 236,
        top: 600,
        width: 610,
        height: 610,
        borderRadius: "50%",
        background:
          "radial-gradient(circle, rgba(92,200,100,0.20) 0%, rgba(92,200,100,0) 68%)",
      }}
    />

    <div style={{ position: "absolute", top: 408, left: 346, zIndex: 4 }}>
      <LCReveal at={19.56} fromY={80} fromScale={0.94}>
        <PhoneFrame
          style={{ transform: "scale(0.9)", transformOrigin: "top center" }}
        >
          <AppSurvey selectedAt={23.38} rewardAt={24.42} />
        </PhoneFrame>
      </LCReveal>
    </div>

    <Callout
      at={21.18}
      index="01"
      title="RÉPONDS"
      sub="À des questions simples."
      style={{ left: 38, top: 566 }}
    />
    <Callout
      at={22.34}
      index="02"
      title="GAGNE"
      sub="Des FCFA sur ton solde."
      style={{ right: 38, top: 906 }}
    />

    <div
      style={{
        position: "absolute",
        top: 638,
        left: 282,
        width: 68,
        height: 2,
        background: LC.green,
        opacity: 0.42,
      }}
    />
    <div
      style={{
        position: "absolute",
        top: 976,
        left: 730,
        width: 66,
        height: 2,
        background: LC.green,
        opacity: 0.42,
      }}
    />

    <div
      style={{
        position: "absolute",
        top: 1282,
        left: 0,
        right: 0,
        display: "flex",
        justifyContent: "center",
      }}
    >
      <LcFootnote at={24.8} style={{ display: "flex", alignItems: "center", gap: 10 }}>
        <IconSpark size={18} color={LC.greenDark} />
        SONDAGES RÉMUNÉRÉS · MISSIONS · MOBILE MONEY
      </LcFootnote>
    </div>
  </AbsoluteFill>
);
