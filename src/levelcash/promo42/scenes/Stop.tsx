import React from "react";
import { AbsoluteFill } from "remotion";
import { LC, LC_FONT } from "../../theme";
import { LCMask, LCReveal } from "../../components/Motion";
import { IconPhone, IconArrowRight, IconSpark } from "../../components/Icons";
import { LcLabel } from "../../components/Ui";

export const SceneStop: React.FC<{ from: number }> = ({ from }) => (
  <AbsoluteFill style={{ fontFamily: LC_FONT }}>
    <div style={{ position: "absolute", right: -14, top: 780, fontSize: 300, lineHeight: 0.8, fontWeight: 800, letterSpacing: "-0.09em", color: LC.green, opacity: 0.05 }}> → </div>
    <div style={{ position: "absolute", top: 218, left: 80 }}><LcLabel at={from + 0.05} tone="green"> DONC </LcLabel></div>
    <div style={{ position: "absolute", top: 300, left: 78, width: 930 }}>
      <LCMask at={from + 0.2}><div style={{ fontSize: 62, fontWeight: 700, lineHeight: 0.98, letterSpacing: "-0.04em", color: LC.muted }}> Au lieu de passer ta journée à </div></LCMask>
      <LCMask at={from + 0.7}><div style={{ marginTop: 6, display: "inline-block", background: LC.green, color: LC.ink, borderRadius: 20, padding: "2px 18px 9px", fontSize: 88, fontWeight: 800, lineHeight: 0.94, letterSpacing: "-0.05em", boxShadow: "0 20px 44px rgba(92,200,100,0.22)" }}> SCROLLER </div></LCMask>
    </div>

    <LCReveal at={from + 2.0} fromY={18} fromScale={0.98} style={{ position: "absolute", top: 520, left: 78, width: 900 }}>
      <div style={{ fontSize: 31, fontWeight: 600, color: LC.muted }}> sans rien faire…</div>
    </LCReveal>

    <LCReveal at={from + 3.3} fromY={26} fromScale={0.97} style={{ position: "absolute", top: 600, left: 70, width: 940 }}>
      <div style={{ boxSizing: "border-box", borderRadius: 32, background: "linear-gradient(145deg, #06060F, #0E1119)", boxShadow: "0 38px 84px rgba(6,6,15,0.22)", padding: "28px 32px", color: LC.white }}>
        <div style={{ fontSize: 11, fontWeight: 800, letterSpacing: "0.18em", color: "rgba(255,255,255,0.5)" }}> DÉCOUVRE CE QUE TU PEUX ACCOMPLIR </div>
        <div style={{ marginTop: 14, display: "flex", alignItems: "center", gap: 16 }}>
          <div style={{ width: 62, height: 62, borderRadius: 17, background: LC.green, display: "flex", alignItems: "center", justifyContent: "center", flexShrink: 0 }}><IconPhone size={32} color={LC.ink} /></div>
          <div style={{ fontSize: 38, fontWeight: 800, letterSpacing: "-0.04em", lineHeight: 1 }}> Avec ton <span style={{ color: LC.green }}>téléphone</span></div>
          <IconArrowRight size={34} color={LC.green} />
        </div>
      </div>
    </LCReveal>

    <LCReveal at={from + 4.2} fromY={14} fromScale={0.98} style={{ position: "absolute", top: 810, left: 78 }}>
      <div style={{ display: "flex", alignItems: "center", gap: 9, fontSize: 24, fontWeight: 600, color: LC.muted }}>
        <IconSpark size={23} color={LC.greenDark} /> Commence par regarder les missions disponibles.
      </div>
    </LCReveal>
  </AbsoluteFill>
);
