import React from "react";
import { AbsoluteFill } from "remotion";
import { LC, LC_FONT } from "../../theme";
import { LCMask, LCReveal } from "../../components/Motion";
import { IconPhone, IconSpark } from "../../components/Icons";
import { LcLabel } from "../../components/Ui";

export const SceneHook: React.FC<{ from: number }> = ({ from }) => (
  <AbsoluteFill style={{ fontFamily: LC_FONT }}>
    <div style={{ position: "absolute", right: -14, top: 140, fontSize: 310, lineHeight: 0.8, fontWeight: 800, letterSpacing: "-0.09em", color: LC.green, opacity: 0.07 }}> 3 </div>
    <div style={{ position: "absolute", top: 218, left: 80 }}><LcLabel at={from + 0.1} tone="green"> 3 BUSINESS </LcLabel></div>
    <div style={{ position: "absolute", top: 300, left: 78, width: 930 }}>
      <LCMask at={from + 0.75}><div style={{ fontSize: 108, fontWeight: 800, lineHeight: 0.94, letterSpacing: "-0.055em", color: LC.ink }}> ENNUYEUX </div></LCMask>
      <LCMask at={from + 1.35}><div style={{ marginTop: 10, display: "inline-block", background: LC.green, color: LC.ink, borderRadius: 20, padding: "4px 20px 11px", fontSize: 40, fontWeight: 800, lineHeight: 0.98, letterSpacing: "-0.04em", boxShadow: "0 20px 44px rgba(92,200,100,0.22)" }}> MAIS QUI RAPPORTENT LE PLUS </div></LCMask>
    </div>

    <LCReveal at={from + 2.95} fromY={24} fromScale={0.98} style={{ position: "absolute", top: 545, left: 70, width: 940 }}>
      <div style={{ boxSizing: "border-box", borderRadius: 30, background: "rgba(255,255,255,0.94)", border: "1px solid rgba(6,6,15,0.09)", boxShadow: "0 26px 64px rgba(6,6,15,0.09)", padding: "22px 28px", display: "flex", alignItems: "center", gap: 18 }}>
        <div style={{ width: 58, height: 58, borderRadius: 16, background: LC.greenSoft, display: "flex", alignItems: "center", justifyContent: "center", flexShrink: 0 }}><IconSpark size={30} color={LC.greenDark} /></div>
        <div style={{ flex: 1 }}>
          <div style={{ fontSize: 11, fontWeight: 800, letterSpacing: "0.18em", color: "rgba(6,6,15,0.4)" }}> VUS COMME ENNUYEUX </div>
          <div style={{ marginTop: 4, fontSize: 30, fontWeight: 800, letterSpacing: "-0.03em", color: LC.ink, lineHeight: 1.04 }}> Il n&apos;y a pas de <span style={{ color: LC.greenDark }}>concurrence</span>.</div>
        </div>
        <div style={{ display: "inline-block", background: LC.green, color: LC.ink, borderRadius: 16, padding: "9px 14px 11px", fontSize: 20, fontWeight: 800, letterSpacing: "-0.02em", whiteSpace: "nowrap", boxShadow: "0 14px 30px rgba(92,200,100,0.24)" }}> ZÉRO CONCURRENCE </div>
      </div>
    </LCReveal>

    <LCReveal at={from + 6.5} fromY={24} fromScale={0.98} style={{ position: "absolute", top: 705, left: 70, width: 940 }}>
      <div style={{ boxSizing: "border-box", borderRadius: 30, background: "linear-gradient(145deg, #06060F, #0E1119)", boxShadow: "0 32px 72px rgba(6,6,15,0.22)", padding: "24px 30px", color: LC.white, display: "flex", alignItems: "center", gap: 18 }}>
        <div style={{ width: 58, height: 58, borderRadius: 16, background: LC.green, display: "flex", alignItems: "center", justifyContent: "center", flexShrink: 0 }}><IconPhone size={30} color={LC.ink} /></div>
        <div style={{ flex: 1 }}>
          <div style={{ fontSize: 11, fontWeight: 800, letterSpacing: "0.18em", color: "rgba(255,255,255,0.5)" }}> ET LE TROISIÈME </div>
          <div style={{ marginTop: 4, fontSize: 28, fontWeight: 800, letterSpacing: "-0.03em", lineHeight: 1.08 }}> Pour les étudiants : gagner de l&apos;argent <span style={{ color: LC.green }}>depuis leur téléphone</span>.</div>
        </div>
      </div>
    </LCReveal>
  </AbsoluteFill>
);
