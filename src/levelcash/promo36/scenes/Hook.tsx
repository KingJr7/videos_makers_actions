import React from "react";
import { AbsoluteFill } from "remotion";
import { LC, LC_FONT } from "../../theme";
import { LCMask, LCReveal } from "../../components/Motion";
import { IconBolt, IconPhone } from "../../components/Icons";
import { LcLabel } from "../../components/Ui";

export const SceneHook: React.FC<{ from: number }> = ({ from }) => (
  <AbsoluteFill style={{ fontFamily: LC_FONT }}>
    <div style={{ position: "absolute", right: -14, top: 140, fontSize: 300, lineHeight: 0.8, fontWeight: 800, letterSpacing: "-0.09em", color: LC.green, opacity: 0.07 }}> 3 </div>
    <div style={{ position: "absolute", top: 218, left: 80 }}><LcLabel at={from + 0.1} tone="green"> 3 BUSINESS RIDICULES </LcLabel></div>
    <div style={{ position: "absolute", top: 300, left: 78, width: 930 }}>
      <LCMask at={from + 0.15}><div style={{ fontSize: 94, fontWeight: 800, lineHeight: 0.94, letterSpacing: "-0.05em", color: LC.ink }}> MAIS QUI </div></LCMask>
      <LCMask at={from + 0.3}><div style={{ marginTop: 4, display: "inline-block", background: LC.green, color: LC.ink, borderRadius: 20, padding: "2px 18px 10px", fontSize: 80, fontWeight: 800, lineHeight: 0.95, letterSpacing: "-0.04em", boxShadow: "0 20px 44px rgba(92,200,100,0.22)" }}> RAPPORTENT </div></LCMask>
      <LCMask at={from + 0.5}><div style={{ marginTop: 10, fontSize: 36, fontWeight: 700, letterSpacing: "-0.02em", color: LC.muted }}> le plus. </div></LCMask>
    </div>

    <LCReveal at={from + 2.8} fromY={22} fromScale={0.98} style={{ position: "absolute", top: 640, left: 70, width: 940 }}>
      <div style={{ display: "flex", alignItems: "center", gap: 18, borderRadius: 26, background: "rgba(255,255,255,0.94)", border: "1px solid rgba(6,6,15,0.09)", boxShadow: "0 22px 54px rgba(6,6,15,0.08)", padding: "20px 26px" }}>
        <div style={{ width: 56, height: 56, borderRadius: 16, background: LC.greenSoft, display: "flex", alignItems: "center", justifyContent: "center", flexShrink: 0 }}><IconBolt size={28} color={LC.greenDark} /></div>
        <div style={{ fontSize: 27, fontWeight: 700, letterSpacing: "-0.025em", color: LC.ink, lineHeight: 1.12 }}> Vus comme ridicules, <span style={{ fontWeight: 800, color: LC.greenDark }}>moins de concurrence.</span></div>
      </div>
    </LCReveal>

    <LCReveal at={from + 6.5} fromY={24} fromScale={0.97} style={{ position: "absolute", top: 790, left: 70, width: 940 }}>
      <div style={{ boxSizing: "border-box", borderRadius: 30, background: "linear-gradient(145deg, #06060F, #0E1119)", boxShadow: "0 32px 72px rgba(6,6,15,0.22)", padding: "24px 30px", color: LC.white, display: "flex", alignItems: "center", gap: 18 }}>
        <div style={{ width: 58, height: 58, borderRadius: 16, background: LC.green, display: "flex", alignItems: "center", justifyContent: "center", flexShrink: 0 }}><IconPhone size={30} color={LC.ink} /></div>
        <div style={{ flex: 1 }}>
          <div style={{ fontSize: 11, fontWeight: 800, letterSpacing: "0.18em", color: "rgba(255,255,255,0.5)" }}> LE 3<sup>e</sup> </div>
          <div style={{ marginTop: 4, fontSize: 29, fontWeight: 800, letterSpacing: "-0.035em" }}> Dès ce soir, avec <span style={{ color: LC.green }}>ton téléphone</span></div>
        </div>
      </div>
    </LCReveal>
  </AbsoluteFill>
);
