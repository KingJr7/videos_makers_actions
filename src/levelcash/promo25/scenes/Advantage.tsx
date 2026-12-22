import React from "react";
import { AbsoluteFill } from "remotion";
import { LC, LC_FONT } from "../../theme";
import { LCCounter, LCMask, LCReveal } from "../../components/Motion";
import { IconPhone, IconCheck } from "../../components/Icons";
import { LcLabel } from "../../components/Ui";

export const SceneAdvantage: React.FC<{ from: number }> = ({ from }) => (
  <AbsoluteFill style={{ fontFamily: LC_FONT }}>
    <div style={{ position: "absolute", right: -30, top: 800, fontSize: 280, lineHeight: 0.8, fontWeight: 800, letterSpacing: "-0.09em", color: LC.green, opacity: 0.05 }}> FCFA </div>
    <div style={{ position: "absolute", top: 218, left: 80 }}><LcLabel at={from + 0.1} tone="green"> TES GAINS </LcLabel></div>
    <div style={{ position: "absolute", top: 300, left: 78, width: 930 }}>
      <LCMask at={from + 0.3}><div style={{ fontSize: 76, fontWeight: 800, lineHeight: 0.95, letterSpacing: "-0.05em", color: LC.ink }}> JUSQU&apos;À </div></LCMask>
      <LCMask at={from + 1.15}>
        <div style={{ marginTop: 4, display: "flex", alignItems: "baseline", gap: 14 }}>
          <LCCounter at={from + 1.2} duration={0.8} to={5000} style={{ fontSize: 160, fontWeight: 800, lineHeight: 0.86, letterSpacing: "-0.07em", color: LC.greenDark }} />
          <span style={{ fontSize: 48, fontWeight: 800, letterSpacing: "-0.03em", color: LC.ink }}> FCFA </span>
        </div>
      </LCMask>
      <LCMask at={from + 1.6}><div style={{ marginTop: 8, display: "inline-block", background: LC.green, color: LC.ink, borderRadius: 20, padding: "2px 18px 9px", fontSize: 58, fontWeight: 800, lineHeight: 0.98, letterSpacing: "-0.04em", boxShadow: "0 20px 44px rgba(92,200,100,0.22)" }}> PAR JOUR </div></LCMask>
    </div>

    <LCReveal at={from + 2.75} fromY={24} fromScale={0.98} style={{ position: "absolute", top: 650, left: 70, width: 940 }}>
      <div style={{ boxSizing: "border-box", borderRadius: 30, background: "rgba(255,255,255,0.94)", border: "1px solid rgba(6,6,15,0.09)", boxShadow: "0 26px 64px rgba(6,6,15,0.09)", padding: "24px 28px", display: "flex", alignItems: "center", gap: 18 }}>
        <div style={{ width: 58, height: 58, borderRadius: 16, background: LC.greenSoft, display: "flex", alignItems: "center", justifyContent: "center", flexShrink: 0 }}><IconPhone size={30} color={LC.greenDark} /></div>
        <div style={{ flex: 1 }}>
          <div style={{ fontSize: 11, fontWeight: 800, letterSpacing: "0.18em", color: "rgba(6,6,15,0.4)" }}> DEPUIS </div>
          <div style={{ marginTop: 4, fontSize: 34, fontWeight: 800, letterSpacing: "-0.03em", color: LC.ink }}> Ton téléphone </div>
        </div>
      </div>
    </LCReveal>

    <LCReveal at={from + 3.8} fromY={24} fromScale={0.97} style={{ position: "absolute", top: 785, left: 70, width: 940 }}>
      <div style={{ boxSizing: "border-box", borderRadius: 30, background: "linear-gradient(145deg, #06060F, #0E1119)", boxShadow: "0 32px 72px rgba(6,6,15,0.22)", padding: "24px 30px", color: LC.white, display: "flex", alignItems: "center", gap: 18 }}>
        <div style={{ width: 58, height: 58, borderRadius: 16, background: LC.green, display: "flex", alignItems: "center", justifyContent: "center", flexShrink: 0 }}><IconCheck size={30} color={LC.ink} /></div>
        <div style={{ flex: 1, fontSize: 34, fontWeight: 800, letterSpacing: "-0.035em" }}> Sans bouger <span style={{ color: LC.green }}>de chez toi</span></div>
      </div>
    </LCReveal>
  </AbsoluteFill>
);
