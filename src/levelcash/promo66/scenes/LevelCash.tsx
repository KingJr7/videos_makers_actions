import React from "react";
import { AbsoluteFill } from "remotion";
import { LC, LC_FONT } from "../../theme";
import { LCCounter, LCMask, LCReveal } from "../../components/Motion";
import { IconCash, IconPhone, IconSpark, LevelMark } from "../../components/Icons";
import { LcLabel } from "../../components/Ui";

export const SceneLevelCash: React.FC<{ from: number }> = ({ from }) => (
  <AbsoluteFill style={{ fontFamily: LC_FONT }}>
    <div style={{ position: "absolute", right: -6, top: 140, fontSize: 300, lineHeight: 0.8, fontWeight: 800, letterSpacing: "-0.09em", color: LC.green, opacity: 0.06 }}>03</div>
    <div style={{ position: "absolute", top: 218, left: 80 }}><LcLabel at={from + 0.05} tone="green">BUSINESS 03 · LEVELCASH</LcLabel></div>
    <div style={{ position: "absolute", top: 295, left: 78, width: 930 }}>
      <div style={{ display: "flex", alignItems: "center", gap: 16 }}>
        <LCReveal at={from + 0.3} fromY={18} fromScale={0.95}><LevelMark size={72} bg={LC.green} color={LC.ink} radius={20} /></LCReveal>
        <LCMask at={from + 0.35}><div style={{ fontSize: 88, fontWeight: 800, lineHeight: 0.95, letterSpacing: "-0.055em", color: LC.ink }}>LevelCash</div></LCMask>
      </div>
      <div style={{ marginTop: 18, display: "flex", alignItems: "center", gap: 14 }}>
        <LCMask at={from + 2.1}><div style={{ display: "flex", alignItems: "baseline", gap: 10 }}>
          <LCCounter at={from + 2.4} duration={0.7} to={2000} style={{ fontSize: 98, fontWeight: 800, lineHeight: 0.88, letterSpacing: "-0.07em", color: LC.greenDark }} />
          <span style={{ fontSize: 34, fontWeight: 800, color: LC.ink }}>FCFA</span>
          <span style={{ fontSize: 25, fontWeight: 800, color: LC.muted }}>POUR DÉMARRER</span>
        </div></LCMask>
        <LCReveal at={from + 2.9} fromY={14} fromScale={0.95}><div style={{ width: 56, height: 56, borderRadius: 16, background: LC.greenSoft, display: "flex", alignItems: "center", justifyContent: "center" }}><IconPhone size={30} color={LC.greenDark} /></div></LCReveal>
      </div>
      <LCReveal at={from + 3.75} fromY={18} fromScale={0.98}>
        <div style={{ marginTop: 14, display: "inline-block", background: LC.green, color: LC.ink, borderRadius: 18, padding: "4px 20px 8px", fontSize: 46, fontWeight: 800, letterSpacing: "-0.035em", lineHeight: 1, boxShadow: "0 20px 44px rgba(92,200,100,0.22)" }}>MARKETING D&apos;AFFILIATION</div>
      </LCReveal>
    </div>
    <LCReveal at={from + 7.3} fromY={24} fromScale={0.98} style={{ position: "absolute", top: 690, left: 70, width: 940 }}>
      <div style={{ boxSizing: "border-box", borderRadius: 30, background: "linear-gradient(145deg, #06060F, #0E1119)", boxShadow: "0 32px 72px rgba(6,6,15,0.22)", padding: "24px 30px", color: LC.white, display: "flex", alignItems: "center", gap: 18 }}>
        <div style={{ width: 58, height: 58, borderRadius: 16, background: LC.green, display: "flex", alignItems: "center", justifyContent: "center", flexShrink: 0 }}><IconCash size={30} color={LC.ink} /></div>
        <div style={{ flex: 1 }}>
          <div style={{ fontSize: 11, fontWeight: 800, letterSpacing: "0.18em", color: "rgba(255,255,255,0.5)" }}>JUSQU&apos;À</div>
          <div style={{ marginTop: 4, display: "flex", alignItems: "baseline", gap: 10, flexWrap: "wrap" }}>
            <LCCounter at={from + 7.6} duration={0.7} to={5000} style={{ fontSize: 58, fontWeight: 800, lineHeight: 0.9, letterSpacing: "-0.05em", color: LC.green }} />
            <span style={{ fontSize: 28, fontWeight: 800 }}>FCFA PAR JOUR</span>
          </div>
        </div>
        <IconSpark size={28} color={LC.green} />
      </div>
    </LCReveal>
  </AbsoluteFill>
);
