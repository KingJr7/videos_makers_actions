import React from "react";
import { AbsoluteFill } from "remotion";
import { LC, LC_FONT } from "../../theme";
import { LCMask, LCReveal } from "../../components/Motion";
import { IconComment, IconArrowRight } from "../../components/Icons";
import { LcLabel } from "../../components/Ui";

export const SceneFinal: React.FC<{ from: number }> = ({ from }) => (
  <AbsoluteFill style={{ fontFamily: LC_FONT }}>
    <div style={{ position: "absolute", right: -18, top: 150, fontSize: 300, lineHeight: 0.8, fontWeight: 800, letterSpacing: "-0.09em", color: LC.green, opacity: 0.06 }}> ? </div>
    <div style={{ position: "absolute", top: 218, left: 80 }}><LcLabel at={from + 0.05} tone="green"> DIS-MOI EN COMMENTAIRE </LcLabel></div>
    <div style={{ position: "absolute", top: 300, left: 78, width: 930 }}>
      <LCMask at={from + 0.15}><div style={{ fontSize: 64, fontWeight: 700, lineHeight: 0.98, letterSpacing: "-0.04em", color: LC.muted }}> TU ES </div></LCMask>
      <LCMask at={from + 0.35}><div style={{ marginTop: 8, display: "inline-block", background: LC.green, color: LC.ink, borderRadius: 20, padding: "2px 18px 9px", fontSize: 82, fontWeight: 800, lineHeight: 0.95, letterSpacing: "-0.045em", boxShadow: "0 20px 44px rgba(92,200,100,0.22)" }}> INTÉRESSÉ ? </div></LCMask>
    </div>

    <LCReveal at={from + 0.9} fromY={22} fromScale={0.98} style={{ position: "absolute", top: 520, left: 70, width: 940 }}>
      <div style={{ display: "flex", alignItems: "center", gap: 14, borderRadius: 100, background: "rgba(255,255,255,0.94)", border: "1.5px solid rgba(6,6,15,0.10)", boxShadow: LC.shadow, padding: "14px 20px 14px 24px" }}>
        <div style={{ width: 46, height: 46, borderRadius: 13, background: LC.greenSoft, display: "flex", alignItems: "center", justifyContent: "center", flexShrink: 0 }}><IconComment size={25} color={LC.greenDark} /></div>
        <div style={{ fontSize: 28, fontWeight: 600, color: LC.faint }}> Écris ton commentaire…</div>
        <div style={{ marginLeft: "auto", display: "flex", alignItems: "center", gap: 8, borderRadius: 100, background: LC.green, color: LC.ink, fontSize: 18, fontWeight: 800, padding: "10px 18px" }}>
          Publier <IconArrowRight size={20} color={LC.ink} />
        </div>
      </div>
    </LCReveal>

    <LCReveal at={from + 2.1} fromY={18} fromScale={0.98} style={{ position: "absolute", top: 640, left: 78, width: 900 }}>
      <div style={{ fontSize: 32, fontWeight: 800, lineHeight: 1.18, letterSpacing: "-0.025em", color: LC.ink }}> Et quel sera notre <span style={{ color: LC.greenDark }}>prochain business ?</span></div>
    </LCReveal>
  </AbsoluteFill>
);
