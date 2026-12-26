import React from "react";
import { AbsoluteFill } from "remotion";
import { LC, LC_FONT } from "../../theme";
import { LCMask, LCReveal } from "../../components/Motion";
import { IconCash } from "../../components/Icons";
import { LcLabel } from "../../components/Ui";

export const SceneEndDay: React.FC<{ from: number }> = ({ from }) => (
  <AbsoluteFill style={{ fontFamily: LC_FONT }}>
    <div style={{ position: "absolute", right: -16, top: 760, fontSize: 300, lineHeight: 0.8, fontWeight: 800, letterSpacing: "-0.09em", color: LC.green, opacity: 0.05 }}> 0 </div>
    <div style={{ position: "absolute", top: 218, left: 80 }}><LcLabel at={from + 0.05} tone="green"> À LA FIN DE LA JOURNÉE </LcLabel></div>
    <div style={{ position: "absolute", top: 300, left: 78, width: 930 }}>
      <LCMask at={from + 0.15}><div style={{ fontSize: 94, fontWeight: 800, lineHeight: 0.94, letterSpacing: "-0.055em", color: LC.ink }}> DES HEURES </div></LCMask>
      <LCMask at={from + 0.35}><div style={{ marginTop: 6, display: "inline-block", background: LC.green, color: LC.ink, borderRadius: 20, padding: "2px 18px 9px", fontSize: 48, fontWeight: 800, lineHeight: 0.98, letterSpacing: "-0.04em", boxShadow: "0 20px 44px rgba(92,200,100,0.22)" }}> SUR SON TÉLÉPHONE </div></LCMask>
    </div>

    <LCReveal at={from + 1.1} fromY={18} fromScale={0.98} style={{ position: "absolute", top: 510, left: 78 }}>
      <div style={{ fontSize: 30, fontWeight: 600, color: LC.muted }}> Le temps passe… <span style={{ fontWeight: 800, color: LC.ink }}>mais rien ne rentre.</span></div>
    </LCReveal>

    <LCReveal at={from + 3.1} fromY={26} fromScale={0.97} style={{ position: "absolute", top: 610, left: 70, width: 940 }}>
      <div style={{ boxSizing: "border-box", borderRadius: 34, background: "linear-gradient(145deg, #06060F, #0E1119)", boxShadow: "0 38px 84px rgba(6,6,15,0.22)", padding: "30px 34px", color: LC.white, display: "flex", alignItems: "center", gap: 20 }}>
        <div style={{ width: 66, height: 66, borderRadius: 18, background: LC.green, display: "flex", alignItems: "center", justifyContent: "center", flexShrink: 0 }}><IconCash size={34} color={LC.ink} /></div>
        <div>
          <div style={{ fontSize: 11, fontWeight: 800, letterSpacing: "0.18em", color: "rgba(255,255,255,0.5)" }}> MAIS IL N&apos;A </div>
          <div style={{ marginTop: 2, fontSize: 54, fontWeight: 800, letterSpacing: "-0.045em", lineHeight: 0.95, color: LC.green }}> RIEN GAGNÉ </div>
        </div>
      </div>
    </LCReveal>
  </AbsoluteFill>
);
