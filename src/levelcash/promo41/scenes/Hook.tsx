import React from "react";
import { AbsoluteFill } from "remotion";
import { LC, LC_FONT } from "../../theme";
import { LCMask, LCReveal } from "../../components/Motion";
import { IconSearch, IconArrowRight } from "../../components/Icons";
import { LcLabel } from "../../components/Ui";

export const SceneHook: React.FC<{ from: number }> = ({ from }) => (
  <AbsoluteFill style={{ fontFamily: LC_FONT }}>
    <div style={{ position: "absolute", right: -16, top: 150, fontSize: 300, lineHeight: 0.8, fontWeight: 800, letterSpacing: "-0.09em", color: LC.green, opacity: 0.06 }}> ? </div>
    <div style={{ position: "absolute", top: 218, left: 80 }}><LcLabel at={from + 0.05} tone="green"> QUESTION </LcLabel></div>
    <div style={{ position: "absolute", top: 300, left: 78, width: 930 }}>
      <LCMask at={from + 0.15}><div style={{ fontSize: 70, fontWeight: 800, lineHeight: 0.95, letterSpacing: "-0.05em", color: LC.ink }}> COMBIEN D&apos;HEURES </div></LCMask>
      <LCMask at={from + 0.35}><div style={{ marginTop: 8, display: "inline-block", background: LC.green, color: LC.ink, borderRadius: 20, padding: "2px 18px 9px", fontSize: 64, fontWeight: 800, lineHeight: 0.96, letterSpacing: "-0.04em", boxShadow: "0 20px 44px rgba(92,200,100,0.22)" }}> SUR WHATSAPP ? </div></LCMask>
    </div>

    <LCReveal at={from + 2.35} fromY={20} fromScale={0.98} style={{ position: "absolute", top: 505, left: 78, width: 900 }}>
      <div style={{ fontSize: 31, fontWeight: 600, lineHeight: 1.18, color: LC.muted }}>
        Et si une petite partie de ce temps pouvait te rapporter <span style={{ fontWeight: 800, color: LC.greenDark }}>quelques FCFA ?</span>
      </div>
    </LCReveal>

    <LCReveal at={from + 6.4} fromY={26} fromScale={0.97} style={{ position: "absolute", top: 650, left: 70, width: 940 }}>
      <div style={{ boxSizing: "border-box", borderRadius: 30, background: "linear-gradient(145deg, #06060F, #0E1119)", boxShadow: "0 38px 84px rgba(6,6,15,0.22)", padding: "28px 32px", color: LC.white }}>
        <div style={{ fontSize: 11, fontWeight: 800, letterSpacing: "0.18em", color: "rgba(255,255,255,0.5)" }}> VA SUR GOOGLE ET TAPE </div>
        <div style={{ marginTop: 14, display: "flex", alignItems: "center", gap: 14, borderRadius: 100, background: "rgba(255,255,255,0.1)", border: "1px solid rgba(255,255,255,0.16)", padding: "14px 22px" }}>
          <div style={{ width: 44, height: 44, borderRadius: 12, background: LC.green, display: "flex", alignItems: "center", justifyContent: "center", flexShrink: 0 }}><IconSearch size={24} color={LC.ink} /></div>
          <div style={{ fontSize: 34, fontWeight: 800, letterSpacing: "-0.03em" }}> LevelCash </div>
          <IconArrowRight size={28} color={LC.green} />
        </div>
      </div>
    </LCReveal>
  </AbsoluteFill>
);
