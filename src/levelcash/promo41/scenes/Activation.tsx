import React from "react";
import { AbsoluteFill } from "remotion";
import { LC, LC_FONT } from "../../theme";
import { LCMask, LCReveal } from "../../components/Motion";
import { IconComment, IconCash, IconArrowRight } from "../../components/Icons";
import { LcLabel } from "../../components/Ui";

export const SceneActivation: React.FC<{ from: number }> = ({ from }) => (
  <AbsoluteFill style={{ fontFamily: LC_FONT }}>
    <div style={{ position: "absolute", right: -16, top: 760, fontSize: 300, lineHeight: 0.8, fontWeight: 800, letterSpacing: "-0.09em", color: LC.green, opacity: 0.05 }}> + </div>
    <div style={{ position: "absolute", top: 218, left: 80 }}><LcLabel at={from + 0.05} tone="green"> ET APRÈS ACTIVATION </LcLabel></div>
    <div style={{ position: "absolute", top: 300, left: 78, width: 930 }}>
      <LCMask at={from + 0.1}><div style={{ fontSize: 94, fontWeight: 800, lineHeight: 0.94, letterSpacing: "-0.055em", color: LC.ink }}> SONDAGES </div></LCMask>
      <LCMask at={from + 0.35}><div style={{ marginTop: 6, display: "inline-block", background: LC.green, color: LC.ink, borderRadius: 20, padding: "2px 18px 9px", fontSize: 62, fontWeight: 800, lineHeight: 0.98, letterSpacing: "-0.04em", boxShadow: "0 20px 44px rgba(92,200,100,0.22)" }}> PARTENAIRES </div></LCMask>
    </div>

    <LCReveal at={from + 1.9} fromY={20} fromScale={0.98} style={{ position: "absolute", top: 520, left: 78, width: 900 }}>
      <div style={{ fontSize: 31, fontWeight: 600, lineHeight: 1.18, color: LC.muted }}> Dont les rémunérations <span style={{ fontWeight: 800, color: LC.ink }}>varient selon les offres disponibles.</span></div>
    </LCReveal>

    <LCReveal at={from + 2.6} fromY={26} fromScale={0.97} style={{ position: "absolute", top: 660, left: 70, width: 940 }}>
      <div style={{ boxSizing: "border-box", borderRadius: 30, background: "linear-gradient(145deg, #06060F, #0E1119)", boxShadow: "0 38px 84px rgba(6,6,15,0.22)", padding: "26px 30px", color: LC.white, display: "flex", alignItems: "center", gap: 18 }}>
        <div style={{ width: 62, height: 62, borderRadius: 17, background: LC.green, display: "flex", alignItems: "center", justifyContent: "center", flexShrink: 0 }}><IconComment size={32} color={LC.ink} /></div>
        <div style={{ flex: 1 }}>
          <div style={{ fontSize: 11, fontWeight: 800, letterSpacing: "0.18em", color: "rgba(255,255,255,0.5)" }}> RÉMUNÉRATION </div>
          <div style={{ marginTop: 3, fontSize: 34, fontWeight: 800, letterSpacing: "-0.035em", lineHeight: 1 }}> Variable selon <span style={{ color: LC.green }}>les offres</span></div>
        </div>
        <IconCash size={34} color={LC.green} />
      </div>
    </LCReveal>
  </AbsoluteFill>
);
