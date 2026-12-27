import React from "react";
import { AbsoluteFill } from "remotion";
import { LC, LC_FONT } from "../../theme";
import { LCMask, LCReveal } from "../../components/Motion";
import { IconSpark } from "../../components/Icons";
import { LcLabel } from "../../components/Ui";

export const SceneHook: React.FC<{ from: number }> = ({ from }) => (
  <AbsoluteFill style={{ fontFamily: LC_FONT }}>
    <div style={{ position: "absolute", right: -14, top: 140, fontSize: 300, lineHeight: 0.8, fontWeight: 800, letterSpacing: "-0.09em", color: LC.green, opacity: 0.07 }}> 3 </div>
    <div style={{ position: "absolute", top: 218, left: 80 }}><LcLabel at={from + 0.1} tone="green"> 3 BUSINESS RIDICULES </LcLabel></div>
    <div style={{ position: "absolute", top: 300, left: 78, width: 930 }}>
      <LCMask at={from + 0.15}><div style={{ fontSize: 90, fontWeight: 800, lineHeight: 0.94, letterSpacing: "-0.05em", color: LC.ink }}> MAIS QUI ONT </div></LCMask>
      <LCMask at={from + 0.75}><div style={{ marginTop: 8, display: "inline-block", background: LC.green, color: LC.ink, borderRadius: 20, padding: "2px 18px 10px", fontSize: 82, fontWeight: 800, lineHeight: 0.95, letterSpacing: "-0.045em", boxShadow: "0 20px 44px rgba(92,200,100,0.22)" }}> DU POTENTIEL </div></LCMask>
    </div>

    <LCReveal at={from + 3.65} fromY={24} fromScale={0.97} style={{ position: "absolute", top: 580, left: 70, width: 940 }}>
      <div style={{ boxSizing: "border-box", borderRadius: 30, background: "linear-gradient(145deg, #06060F, #0E1119)", boxShadow: "0 34px 76px rgba(6,6,15,0.22)", padding: "24px 30px", color: LC.white }}>
        <div style={{ display: "flex", alignItems: "center", gap: 12, fontSize: 12, fontWeight: 800, letterSpacing: "0.18em", color: "rgba(255,255,255,0.5)" }}>
          <IconSpark size={18} color={LC.green} /> VUS COMME RIDICULES
        </div>
        <div style={{ marginTop: 10, fontSize: 33, fontWeight: 700, lineHeight: 1.16, letterSpacing: "-0.03em", color: "rgba(255,255,255,0.72)" }}> Beaucoup de gens </div>
        <LCReveal at={from + 5.35} fromY={14} fromScale={0.98} style={{ marginTop: 4 }}>
          <div style={{ fontSize: 40, fontWeight: 800, lineHeight: 1.1, letterSpacing: "-0.04em" }}> les <span style={{ color: LC.green }}>négligent</span>.</div>
        </LCReveal>
      </div>
    </LCReveal>
  </AbsoluteFill>
);
