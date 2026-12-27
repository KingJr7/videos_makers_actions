import React from "react";
import { AbsoluteFill } from "remotion";
import { LC, LC_FONT } from "../../theme";
import { LCMask, LCReveal } from "../../components/Motion";
import { IconCalendar, IconStar } from "../../components/Icons";
import { LcLabel } from "../../components/Ui";

export const SceneBasket: React.FC<{ from: number }> = ({ from }) => (
  <AbsoluteFill style={{ fontFamily: LC_FONT }}>
    <div style={{ position: "absolute", right: -10, top: 150, fontSize: 300, lineHeight: 0.8, fontWeight: 800, letterSpacing: "-0.09em", color: LC.green, opacity: 0.06 }}> 1 </div>
    <div style={{ position: "absolute", top: 218, left: 80 }}><LcLabel at={from + 0.55} tone="green"> LE PREMIER BUSINESS </LcLabel></div>
    <div style={{ position: "absolute", top: 300, left: 78, width: 940 }}>
      <LCMask at={from + 0.95}><div style={{ fontSize: 86, fontWeight: 800, lineHeight: 0.94, letterSpacing: "-0.055em", color: LC.ink }}> NETTOYAGE </div></LCMask>
      <LCMask at={from + 1.65}><div style={{ marginTop: 8, display: "inline-block", background: LC.green, color: LC.ink, borderRadius: 20, padding: "2px 18px 10px", fontSize: 78, fontWeight: 800, lineHeight: 0.95, letterSpacing: "-0.045em", boxShadow: "0 20px 44px rgba(92,200,100,0.22)" }}> DE BASKETS </div></LCMask>
    </div>

    <LCReveal at={from + 3.4} fromY={26} fromScale={0.97} style={{ position: "absolute", top: 560, left: 70, width: 940 }}>
      <div style={{ boxSizing: "border-box", borderRadius: 32, background: "linear-gradient(145deg, #06060F, #0E1119)", boxShadow: "0 38px 84px rgba(6,6,15,0.22)", padding: "26px 30px", color: LC.white }}>
        <div style={{ display: "flex", alignItems: "center", gap: 16 }}>
          <div style={{ width: 54, height: 54, borderRadius: 15, background: LC.green, display: "flex", alignItems: "center", justifyContent: "center", flexShrink: 0 }}><IconStar size={28} color={LC.ink} /></div>
          <div style={{ fontSize: 34, fontWeight: 800, letterSpacing: "-0.035em", lineHeight: 1.05 }}> Des chaussures <span style={{ color: LC.green }}>qu&apos;on aime</span></div>
        </div>
        <LCReveal at={from + 5.4} fromY={14} fromScale={0.98} style={{ marginTop: 18, display: "flex", alignItems: "center", gap: 14, fontSize: 28, fontWeight: 700, letterSpacing: "-0.025em", color: "rgba(255,255,255,0.82)", lineHeight: 1.18 }}>
          <div style={{ width: 42, height: 42, borderRadius: 12, background: "rgba(255,255,255,0.08)", display: "flex", alignItems: "center", justifyContent: "center", flexShrink: 0 }}><IconCalendar size={22} color={LC.green} /></div>
          Mais pas toujours le temps ni le matériel pour bien les nettoyer.
        </LCReveal>
      </div>
    </LCReveal>
  </AbsoluteFill>
);
