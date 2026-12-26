import React from "react";
import { AbsoluteFill } from "remotion";
import { LC, LC_FONT } from "../../theme";
import { LCMask, LCReveal } from "../../components/Motion";
import { IconCheck, IconSearch, IconWallet } from "../../components/Icons";
import { LcLabel } from "../../components/Ui";

export const SceneWarning: React.FC<{ from: number }> = ({ from }) => (
  <AbsoluteFill style={{ fontFamily: LC_FONT }}>
    <div style={{ position: "absolute", right: -16, top: 780, fontSize: 300, lineHeight: 0.8, fontWeight: 800, letterSpacing: "-0.09em", color: LC.green, opacity: 0.05 }}> ! </div>
    <div style={{ position: "absolute", top: 218, left: 80 }}><LcLabel at={from + 0.05} tone="green"> AVANT DE PAYER </LcLabel></div>
    <div style={{ position: "absolute", top: 300, left: 78, width: 930 }}>
      <LCMask at={from + 0.15}><div style={{ fontSize: 94, fontWeight: 800, lineHeight: 0.94, letterSpacing: "-0.055em", color: LC.ink }}> PRENDS </div></LCMask>
      <LCMask at={from + 0.3}><div style={{ display: "inline-block", background: LC.green, color: LC.ink, borderRadius: 20, padding: "2px 18px 9px", fontSize: 66, fontWeight: 800, lineHeight: 0.96, letterSpacing: "-0.04em", boxShadow: "0 20px 44px rgba(92,200,100,0.22)" }}> TON TEMPS </div></LCMask>
    </div>

    <div style={{ position: "absolute", top: 500, left: 70, width: 940, display: "flex", flexDirection: "column", gap: 12 }}>
      <LCReveal at={from + 1.1} fromX={40} fromY={8} fromScale={0.98}>
        <div style={{ display: "flex", alignItems: "center", gap: 16, borderRadius: 22, background: "rgba(255,255,255,0.94)", border: "1px solid rgba(6,6,15,0.08)", boxShadow: "0 18px 44px rgba(6,6,15,0.07)", padding: "14px 24px" }}>
          <div style={{ width: 48, height: 48, borderRadius: 14, background: LC.greenSoft, display: "flex", alignItems: "center", justifyContent: "center", flexShrink: 0 }}><IconSearch size={26} color={LC.greenDark} /></div>
          <div style={{ fontSize: 29, fontWeight: 800, letterSpacing: "-0.03em", color: LC.ink }}> Lire les conditions </div>
        </div>
      </LCReveal>
      <LCReveal at={from + 2.2} fromX={40} fromY={8} fromScale={0.98}>
        <div style={{ display: "flex", alignItems: "center", gap: 16, borderRadius: 22, background: "rgba(255,255,255,0.94)", border: "1px solid rgba(6,6,15,0.08)", boxShadow: "0 18px 44px rgba(6,6,15,0.07)", padding: "14px 24px" }}>
          <div style={{ width: 48, height: 48, borderRadius: 14, background: LC.greenSoft, display: "flex", alignItems: "center", justifyContent: "center", flexShrink: 0 }}><IconCheck size={26} color={LC.greenDark} /></div>
          <div style={{ fontSize: 29, fontWeight: 800, letterSpacing: "-0.03em", color: LC.ink }}> Comprendre le fonctionnement </div>
        </div>
      </LCReveal>
    </div>

    <LCReveal at={from + 3.2} fromY={24} fromScale={0.97} style={{ position: "absolute", top: 700, left: 70, width: 940 }}>
      <div style={{ boxSizing: "border-box", borderRadius: 30, background: "linear-gradient(145deg, #06060F, #0E1119)", boxShadow: "0 32px 72px rgba(6,6,15,0.22)", padding: "24px 30px", color: LC.white, display: "flex", alignItems: "center", gap: 18 }}>
        <div style={{ width: 56, height: 56, borderRadius: 16, background: LC.green, display: "flex", alignItems: "center", justifyContent: "center", flexShrink: 0 }}><IconWallet size={30} color={LC.ink} /></div>
        <div style={{ flex: 1, fontSize: 30, fontWeight: 800, letterSpacing: "-0.03em" }}> Avant de <span style={{ color: LC.green }}>dépenser ton argent</span></div>
      </div>
    </LCReveal>
  </AbsoluteFill>
);
