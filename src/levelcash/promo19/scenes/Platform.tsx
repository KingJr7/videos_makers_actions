import React from "react";
import { AbsoluteFill } from "remotion";
import { LC, LC_FONT } from "../../theme";
import { LCMask, LCReveal } from "../../components/Motion";
import { PhoneFrame, AppWallet } from "../../components/Phone";
import { IconSpark } from "../../components/Icons";
import { LcLabel } from "../../components/Ui";

export const ScenePlatform: React.FC<{ from: number }> = ({ from }) => (
  <AbsoluteFill style={{ fontFamily: LC_FONT }}>
    <div style={{ position: "absolute", right: -14, top: 130, fontSize: 400, lineHeight: 0.8, fontWeight: 800, letterSpacing: "-0.09em", color: LC.green, opacity: 0.07 }}> + </div>
    <div style={{ position: "absolute", top: 218, left: 80 }}><LcLabel at={from + 0.1} tone="green"> DANS L&apos;APPLICATION </LcLabel></div>
    <div style={{ position: "absolute", top: 300, left: 78, width: 930 }}>
      <LCMask at={from + 0.15}><div style={{ fontSize: 66, fontWeight: 800, lineHeight: 0.98, letterSpacing: "-0.045em", color: LC.ink }}> REVENU </div></LCMask>
      <LCMask at={from + 0.35}><div style={{ marginTop: 4, display: "inline-block", background: LC.green, color: LC.ink, borderRadius: 20, padding: "2px 18px 9px", fontSize: 54, fontWeight: 800, lineHeight: 0.98, letterSpacing: "-0.04em", boxShadow: "0 20px 44px rgba(92,200,100,0.22)" }}> SUPPLÉMENTAIRE </div></LCMask>
    </div>

    <div style={{ position: "absolute", left: 236, top: 590, width: 610, height: 610, borderRadius: "50%", background: "radial-gradient(circle, rgba(92,200,100,0.20) 0%, rgba(92,200,100,0) 68%)" }} />
    <div style={{ position: "absolute", top: 500, left: 368, zIndex: 4 }}>
      <LCReveal at={from + 0.5} fromY={60} fromScale={0.94}>
        <PhoneFrame style={{ transform: "scale(0.78)", transformOrigin: "top center" }}>
          <AppWallet />
        </PhoneFrame>
      </LCReveal>
    </div>

    <div style={{ position: "absolute", top: 1140, left: 0, right: 0, display: "flex", justifyContent: "center" }}>
      <LCReveal at={from + 1.2} fromY={16}>
        <div style={{ display: "flex", alignItems: "center", gap: 10, fontSize: 17, fontWeight: 600, letterSpacing: "0.06em", color: LC.muted }}>
          <IconSpark size={18} color={LC.greenDark} />
          UN REVENU EN PLUS, DEPUIS TON TÉLÉPHONE
        </div>
      </LCReveal>
    </div>
  </AbsoluteFill>
);
