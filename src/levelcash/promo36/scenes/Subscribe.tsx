import React from "react";
import { AbsoluteFill } from "remotion";
import { LC, LC_FONT } from "../../theme";
import { LCMask, LCReveal } from "../../components/Motion";
import { IconBolt } from "../../components/Icons";
import { LcLabel } from "../../components/Ui";

export const SceneSubscribe: React.FC<{ from: number }> = ({ from }) => (
  <AbsoluteFill style={{ fontFamily: LC_FONT }}>
    <div style={{ position: "absolute", right: 70, top: 150, fontSize: 300, lineHeight: 0.8, fontWeight: 800, letterSpacing: "-0.09em", color: LC.green, opacity: 0.06 }}> ABO </div>
    <div style={{ position: "absolute", top: 218, left: 80 }}><LcLabel at={from + 0.05} tone="green"> ICI ON PARLE DE </LcLabel></div>
    <div style={{ position: "absolute", top: 300, left: 78, width: 930 }}>
      <LCMask at={from + 0.15}><div style={{ fontSize: 76, fontWeight: 800, lineHeight: 0.96, letterSpacing: "-0.05em", color: LC.ink }}> BUSINESS </div></LCMask>
      <LCMask at={from + 0.3}><div style={{ marginTop: 6, display: "inline-block", background: LC.green, color: LC.ink, borderRadius: 20, padding: "2px 18px 9px", fontSize: 54, fontWeight: 800, lineHeight: 0.98, letterSpacing: "-0.04em", boxShadow: "0 20px 44px rgba(92,200,100,0.22)" }}> TOUS LES JOURS </div></LCMask>
    </div>

    <LCReveal at={from + 0.8} fromY={22} fromScale={0.98} style={{ position: "absolute", top: 540, left: 78, width: 900 }}>
      <div style={{ fontSize: 34, fontWeight: 600, lineHeight: 1.15, color: LC.muted }}> Des idées simples pour <span style={{ fontWeight: 800, color: LC.ink }}>gagner de l&apos;argent.</span></div>
    </LCReveal>

    <LCReveal at={from + 2.0} fromY={24} fromScale={0.97} style={{ position: "absolute", top: 700, left: 70, width: 940 }}>
      <div style={{ display: "flex", alignItems: "center", gap: 18, borderRadius: 28, background: "rgba(255,255,255,0.94)", border: "1.5px solid rgba(92,200,100,0.6)", boxShadow: "0 26px 60px rgba(92,200,100,0.16)", padding: "22px 28px" }}>
        <div style={{ width: 58, height: 58, borderRadius: 16, background: LC.green, display: "flex", alignItems: "center", justifyContent: "center", flexShrink: 0 }}><IconBolt size={30} color={LC.ink} /></div>
        <div style={{ fontSize: 30, fontWeight: 800, letterSpacing: "-0.03em", color: LC.ink }}> Abonne-toi pour ne rien manquer </div>
      </div>
    </LCReveal>
  </AbsoluteFill>
);
