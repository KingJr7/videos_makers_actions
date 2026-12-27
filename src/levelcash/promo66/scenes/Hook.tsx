import React from "react";
import { AbsoluteFill } from "remotion";
import { LC, LC_FONT } from "../../theme";
import { LCMask, LCReveal } from "../../components/Motion";
import { IconPhone, IconSpark } from "../../components/Icons";
import { LcLabel } from "../../components/Ui";

export const SceneHook: React.FC<{ from: number }> = ({ from }) => (
  <AbsoluteFill style={{ fontFamily: LC_FONT }}>
    <div style={{ position: "absolute", right: -10, top: 140, fontSize: 300, lineHeight: 0.8, fontWeight: 800, letterSpacing: "-0.09em", color: LC.green, opacity: 0.06 }}>03</div>
    <div style={{ position: "absolute", top: 218, left: 80 }}><LcLabel at={from + 0.05} tone="green">BUSINESS PEU CONNUS</LcLabel></div>
    <div style={{ position: "absolute", top: 300, left: 78, width: 930 }}>
      <LCMask at={from + 0.25}><div style={{ fontSize: 94, fontWeight: 800, lineHeight: 0.95, letterSpacing: "-0.055em", color: LC.ink }}>3 BUSINESS</div></LCMask>
      <LCMask at={from + 0.85}><div style={{ marginTop: 6, display: "inline-block", background: LC.green, color: LC.ink, borderRadius: 20, padding: "2px 22px 10px", fontSize: 92, fontWeight: 800, lineHeight: 0.98, letterSpacing: "-0.045em", boxShadow: "0 20px 44px rgba(92,200,100,0.22)" }}>RIDICULES</div></LCMask>
      <LCMask at={from + 1.85}><div style={{ marginTop: 10, fontSize: 32, fontWeight: 800, letterSpacing: "-0.025em", color: LC.muted }}>mais qui rapportent le plus.</div></LCMask>
    </div>
    <LCReveal at={from + 3.85} fromY={24} fromScale={0.98} style={{ position: "absolute", top: 575, left: 70, width: 940 }}>
      <div style={{ boxSizing: "border-box", borderRadius: 30, background: "linear-gradient(145deg, #06060F, #0E1119)", boxShadow: "0 32px 72px rgba(6,6,15,0.22)", padding: "24px 30px", color: LC.white, display: "flex", alignItems: "center", gap: 18 }}>
        <div style={{ width: 58, height: 58, borderRadius: 16, background: LC.green, display: "flex", alignItems: "center", justifyContent: "center", flexShrink: 0 }}><IconSpark size={30} color={LC.ink} /></div>
        <div style={{ flex: 1 }}>
          <div style={{ fontSize: 11, fontWeight: 800, letterSpacing: "0.18em", color: "rgba(255,255,255,0.5)" }}>VUS COMME RIDICULES</div>
          <div style={{ marginTop: 4, fontSize: 30, fontWeight: 800, letterSpacing: "-0.03em", lineHeight: 1.05 }}>Les gens les <span style={{ color: LC.green }}>négligent.</span></div>
        </div>
      </div>
    </LCReveal>
    <LCReveal at={from + 6.9} fromY={20} fromScale={0.98} style={{ position: "absolute", top: 750, left: 70, width: 940 }}>
      <div style={{ boxSizing: "border-box", borderRadius: 26, background: LC.greenSoft, border: "1.5px solid rgba(92,200,100,0.5)", padding: "18px 26px", display: "flex", alignItems: "center", gap: 16 }}>
        <div style={{ width: 50, height: 50, borderRadius: 14, background: LC.green, display: "flex", alignItems: "center", justifyContent: "center", flexShrink: 0 }}><IconPhone size={26} color={LC.ink} /></div>
        <div style={{ fontSize: 29, fontWeight: 800, letterSpacing: "-0.03em", color: LC.ink }}>Le 3e, tu peux le lancer <span style={{ color: LC.greenDark }}>dès ce soir.</span></div>
      </div>
    </LCReveal>
  </AbsoluteFill>
);
