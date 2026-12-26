import React from "react";
import { AbsoluteFill } from "remotion";
import { LC, LC_FONT } from "../../theme";
import { LCMask, LCReveal } from "../../components/Motion";
import { IconSearch, IconCheck } from "../../components/Icons";
import { LcLabel } from "../../components/Ui";

export const SceneGoogle: React.FC<{ from: number }> = ({ from }) => (
  <AbsoluteFill style={{ fontFamily: LC_FONT }}>
    <div style={{ position: "absolute", right: 40, top: 800, fontSize: 300, lineHeight: 0.8, fontWeight: 800, letterSpacing: "-0.09em", color: LC.green, opacity: 0.05 }}> GO </div>
    <div style={{ position: "absolute", top: 218, left: 80 }}><LcLabel at={from + 0.05} tone="green"> RENDS-TOI SUR GOOGLE </LcLabel></div>
    <div style={{ position: "absolute", top: 300, left: 78, width: 930 }}>
      <LCMask at={from + 0.15}><div style={{ fontSize: 88, fontWeight: 800, lineHeight: 0.94, letterSpacing: "-0.055em", color: LC.ink }}> GOOGLE </div></LCMask>
      <LCMask at={from + 0.35}><div style={{ marginTop: 6, display: "inline-block", background: LC.green, color: LC.ink, borderRadius: 20, padding: "2px 18px 9px", fontSize: 54, fontWeight: 800, lineHeight: 0.98, letterSpacing: "-0.04em", boxShadow: "0 20px 44px rgba(92,200,100,0.22)" }}> TAPE LEVELCASH </div></LCMask>
    </div>

    <LCReveal at={from + 0.4} fromY={22} fromScale={0.98} style={{ position: "absolute", top: 470, left: 70, width: 940 }}>
      <div style={{ display: "flex", alignItems: "center", gap: 14, borderRadius: 100, background: "rgba(255,255,255,0.94)", border: "1.5px solid rgba(6,6,15,0.10)", boxShadow: LC.shadow, padding: "14px 24px" }}>
        <div style={{ width: 46, height: 46, borderRadius: 13, background: LC.greenSoft, display: "flex", alignItems: "center", justifyContent: "center", flexShrink: 0 }}><IconSearch size={25} color={LC.greenDark} /></div>
        <div style={{ fontSize: 32, fontWeight: 700, letterSpacing: "-0.02em", color: LC.ink }}> LevelCash </div>
        <div style={{ marginLeft: "auto", borderRadius: 100, background: LC.green, color: LC.ink, fontSize: 17, fontWeight: 800, padding: "9px 18px" }}> Rechercher </div>
      </div>
    </LCReveal>

    <LCReveal at={from + 1.2} fromY={22} fromScale={0.97} style={{ position: "absolute", top: 600, left: 70, width: 940 }}>
      <div style={{ display: "flex", alignItems: "center", gap: 16, borderRadius: 26, background: LC.greenSoft, border: "1.5px solid rgba(92,200,100,0.66)", boxShadow: "0 22px 52px rgba(92,200,100,0.18)", padding: "16px 24px" }}>
        <div style={{ width: 50, height: 50, borderRadius: 14, background: LC.green, display: "flex", alignItems: "center", justifyContent: "center", flexShrink: 0 }}><IconSearch size={26} color={LC.ink} /></div>
        <div style={{ flex: 1 }}>
          <div style={{ fontSize: 28, fontWeight: 800, letterSpacing: "-0.03em", color: LC.ink, lineHeight: 1.1 }}> LevelCash — Plateforme <span style={{ color: LC.greenDark }}>digitale</span></div>
          <div style={{ marginTop: 2, fontSize: 19, fontWeight: 600, color: LC.muted }}> Résultat en premier </div>
        </div>
        <IconCheck size={26} color={LC.greenDark} />
      </div>
    </LCReveal>

    <LCReveal at={from + 2.4} fromY={22} fromScale={0.97} style={{ position: "absolute", top: 720, left: 70, width: 940 }}>
      <div style={{ display: "flex", alignItems: "center", gap: 16, borderRadius: 26, background: "rgba(255,255,255,0.94)", border: "1px solid rgba(6,6,15,0.09)", boxShadow: "0 20px 48px rgba(6,6,15,0.07)", padding: "16px 24px" }}>
        <div style={{ width: 48, height: 48, borderRadius: 13, background: LC.greenSoft, display: "flex", alignItems: "center", justifyContent: "center", flexShrink: 0, fontSize: 26, fontWeight: 800, color: LC.greenDark }}> 1 </div>
        <div style={{ fontSize: 29, fontWeight: 700, letterSpacing: "-0.025em", color: LC.ink }}> Clique sur le <span style={{ fontWeight: 800 }}>premier lien</span></div>
      </div>
    </LCReveal>
  </AbsoluteFill>
);
