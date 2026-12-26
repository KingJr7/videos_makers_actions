import React from "react";
import { AbsoluteFill } from "remotion";
import { LC, LC_FONT } from "../../theme";
import { LCMask, LCReveal } from "../../components/Motion";
import { IconMonitor, IconComment, IconCash } from "../../components/Icons";
import { LcLabel } from "../../components/Ui";

export const SceneResults: React.FC<{ from: number }> = ({ from }) => (
  <AbsoluteFill style={{ fontFamily: LC_FONT }}>
    <div style={{ position: "absolute", right: -18, top: 150, fontSize: 300, lineHeight: 0.8, fontWeight: 800, letterSpacing: "-0.09em", color: LC.green, opacity: 0.06 }}> 30 </div>
    <div style={{ position: "absolute", top: 218, left: 80 }}><LcLabel at={from + 0.05} tone="green"> EN 30 JOURS </LcLabel></div>
    <div style={{ position: "absolute", top: 290, left: 78, width: 930 }}>
      <LCMask at={from + 0.9}><div style={{ display: "flex", alignItems: "center", gap: 16 }}>
        <div style={{ width: 58, height: 58, borderRadius: 16, background: LC.greenSoft, display: "flex", alignItems: "center", justifyContent: "center", flexShrink: 0 }}><IconMonitor size={30} color={LC.greenDark} /></div>
        <div style={{ fontSize: 44, fontWeight: 700, color: LC.muted, letterSpacing: "-0.02em" }}> Tu peux avoir un </div>
      </div></LCMask>
      <LCMask at={from + 1.55}><div style={{ fontSize: 96, fontWeight: 800, lineHeight: 0.92, letterSpacing: "-0.055em", color: LC.ink }}> NOUVEL </div></LCMask>
      <LCMask at={from + 1.7}><div style={{ marginTop: 2, display: "inline-block", background: LC.green, color: LC.ink, borderRadius: 20, padding: "0px 18px 8px", fontSize: 92, fontWeight: 800, lineHeight: 0.98, letterSpacing: "-0.05em", boxShadow: "0 20px 44px rgba(92,200,100,0.22)" }}> ORDINATEUR </div></LCMask>
    </div>

    <LCReveal at={from + 2.9} fromY={16} fromScale={0.98} style={{ position: "absolute", top: 545, left: 80 }}>
      <div style={{ fontSize: 12, fontWeight: 800, letterSpacing: "0.18em", color: LC.greenDark }}> L&apos;AVANTAGE DE L&apos;APPLICATION </div>
    </LCReveal>

    <LCReveal at={from + 4.5} fromY={22} fromScale={0.98} style={{ position: "absolute", top: 590, left: 70, width: 940 }}>
      <div style={{ display: "flex", alignItems: "center", gap: 16, borderRadius: 24, background: "rgba(255,255,255,0.94)", border: "1px solid rgba(6,6,15,0.09)", boxShadow: "0 20px 48px rgba(6,6,15,0.07)", padding: "14px 24px" }}>
        <div style={{ width: 52, height: 52, borderRadius: 14, background: LC.greenSoft, display: "flex", alignItems: "center", justifyContent: "center", flexShrink: 0 }}><IconComment size={27} color={LC.greenDark} /></div>
        <div style={{ fontSize: 28, fontWeight: 700, letterSpacing: "-0.02em", color: LC.ink }}> Utilise tes contacts <span style={{ fontWeight: 800, color: LC.greenDark }}>WhatsApp</span></div>
      </div>
    </LCReveal>

    <LCReveal at={from + 6.2} fromY={26} fromScale={0.97} style={{ position: "absolute", top: 700, left: 70, width: 940 }}>
      <div style={{ boxSizing: "border-box", borderRadius: 30, background: "linear-gradient(145deg, #06060F, #0E1119)", boxShadow: "0 32px 74px rgba(6,6,15,0.22)", padding: "26px 32px", color: LC.white, display: "flex", alignItems: "center", justifyContent: "space-between" }}>
        <div>
          <div style={{ fontSize: 11, fontWeight: 800, letterSpacing: "0.18em", color: "rgba(255,255,255,0.5)" }}> POUR </div>
          <div style={{ marginTop: 3, fontSize: 42, fontWeight: 800, letterSpacing: "-0.04em" }}> Gagner <span style={{ color: LC.green }}>plus</span> </div>
        </div>
        <IconCash size={40} color={LC.green} />
      </div>
    </LCReveal>
  </AbsoluteFill>
);
