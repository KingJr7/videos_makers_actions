import React from "react";
import { AbsoluteFill } from "remotion";
import { LC, LC_FONT } from "../../theme";
import { LCCounter, LCMask, LCReveal } from "../../components/Motion";
import { IconPhone } from "../../components/Icons";
import { LcLabel } from "../../components/Ui";

export const SceneHook: React.FC<{ from: number }> = ({ from }) => (
  <AbsoluteFill style={{ fontFamily: LC_FONT }}>
    <div style={{ position: "absolute", right: -18, top: 150, fontSize: 300, lineHeight: 0.8, fontWeight: 800, letterSpacing: "-0.09em", color: LC.green, opacity: 0.07 }}> + </div>
    <div style={{ position: "absolute", top: 218, left: 80 }}><LcLabel at={from + 0.1} tone="green"> TU PASSES DES HEURES </LcLabel></div>
    <div style={{ position: "absolute", top: 300, left: 78, width: 930 }}>
      <LCMask at={from + 0.2}><div style={{ fontSize: 92, fontWeight: 800, lineHeight: 0.95, letterSpacing: "-0.05em", color: LC.ink }}> SUR TON TÉLÉPHONE </div></LCMask>
      <LCMask at={from + 0.55}><div style={{ marginTop: 10, fontSize: 38, fontWeight: 700, letterSpacing: "-0.025em", color: LC.muted }}> chaque jour&hellip; </div></LCMask>
    </div>

    <LCReveal at={from + 2.55} fromY={24} fromScale={0.98} style={{ position: "absolute", top: 545, left: 70, width: 940 }}>
      <div style={{ boxSizing: "border-box", borderRadius: 32, background: "linear-gradient(145deg, #06060F, #0E1119)", boxShadow: "0 38px 84px rgba(6,6,15,0.22)", padding: "26px 32px", color: LC.white, display: "flex", alignItems: "center", gap: 18 }}>
        <div style={{ width: 70, height: 70, borderRadius: 20, background: LC.green, display: "flex", alignItems: "center", justifyContent: "center", flexShrink: 0 }}><IconPhone size={38} color={LC.ink} /></div>
        <div style={{ flex: 1 }}>
          <div style={{ fontSize: 11, fontWeight: 800, letterSpacing: "0.18em", color: "rgba(255,255,255,0.5)" }}> MAIS LUI, </div>
          <div style={{ marginTop: 4, fontSize: 34, fontWeight: 800, letterSpacing: "-0.035em", lineHeight: 1.02 }}> Il ne te rapporte <span style={{ color: LC.green }}>rien</span>.</div>
        </div>
        <div style={{ fontSize: 40, fontWeight: 800, letterSpacing: "-0.045em", color: "rgba(255,255,255,0.32)" }}> 0 FCFA </div>
      </div>
    </LCReveal>

    <LCReveal at={from + 5.55} fromY={22} fromScale={0.98} style={{ position: "absolute", top: 700, left: 78, width: 930 }}>
      <div style={{ fontSize: 30, fontWeight: 600, color: LC.muted }}> Et si je te disais qu&apos;avec <span style={{ fontWeight: 800, color: LC.ink }}>seulement</span></div>
    </LCReveal>
    <div style={{ position: "absolute", top: 748, left: 78 }}>
      <LCMask at={from + 5.75}>
        <div style={{ display: "flex", alignItems: "baseline", gap: 12 }}>
          <LCCounter at={from + 5.8} duration={0.9} to={2000} style={{ fontSize: 132, fontWeight: 800, lineHeight: 0.86, letterSpacing: "-0.07em", color: LC.greenDark }} />
          <span style={{ fontSize: 42, fontWeight: 800, letterSpacing: "-0.03em", color: LC.ink }}> FCFA </span>
        </div>
      </LCMask>
    </div>

    <LCReveal at={from + 7.85} fromY={18} fromScale={0.98} style={{ position: "absolute", top: 925, left: 78, width: 930 }}>
      <div style={{ fontSize: 28, fontWeight: 600, color: LC.muted }}> tu peux le transformer en</div>
      <div style={{ marginTop: 8, display: "inline-block", background: LC.green, color: LC.ink, borderRadius: 20, padding: "4px 20px 11px", fontSize: 52, fontWeight: 800, lineHeight: 0.98, letterSpacing: "-0.04em", boxShadow: "0 20px 44px rgba(92,200,100,0.22)" }}> SOURCE DE REVENUS </div>
    </LCReveal>
  </AbsoluteFill>
);
