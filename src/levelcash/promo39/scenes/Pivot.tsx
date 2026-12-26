import React from "react";
import { AbsoluteFill } from "remotion";
import { LC, LC_FONT } from "../../theme";
import { LCMask, LCReveal } from "../../components/Motion";
import { IconBolt, IconCash, IconArrowRight } from "../../components/Icons";
import { LcLabel } from "../../components/Ui";

export const ScenePivot: React.FC<{ from: number }> = ({ from }) => (
  <AbsoluteFill style={{ fontFamily: LC_FONT }}>
    <div style={{ position: "absolute", right: -12, top: 160, fontSize: 300, lineHeight: 0.8, fontWeight: 800, letterSpacing: "-0.09em", color: LC.green, opacity: 0.06 }}> → </div>
    <div style={{ position: "absolute", top: 218, left: 80 }}><LcLabel at={from + 0.05} tone="green"> MAINTENANT, IMAGINE </LcLabel></div>
    <div style={{ position: "absolute", top: 300, left: 78, width: 930 }}>
      <LCMask at={from + 0.15}><div style={{ fontSize: 72, fontWeight: 800, lineHeight: 0.95, letterSpacing: "-0.05em", color: LC.ink }}> UNE PETITE PARTIE </div></LCMask>
      <LCMask at={from + 0.3}><div style={{ marginTop: 6, display: "inline-block", background: LC.green, color: LC.ink, borderRadius: 20, padding: "2px 18px 9px", fontSize: 64, fontWeight: 800, lineHeight: 0.96, letterSpacing: "-0.04em", boxShadow: "0 20px 44px rgba(92,200,100,0.22)" }}> DE CE TEMPS </div></LCMask>
    </div>

    <LCReveal at={from + 0.9} fromY={20} fromScale={0.98} style={{ position: "absolute", top: 490, left: 78, width: 900 }}>
      <div style={{ display: "flex", alignItems: "center", gap: 12, fontSize: 29, fontWeight: 600, color: LC.muted }}>
        <IconBolt size={28} color={LC.greenDark} /> à consacrer à découvrir des missions rémunérées.
      </div>
    </LCReveal>

    <LCReveal at={from + 3.0} fromY={26} fromScale={0.97} style={{ position: "absolute", top: 610, left: 70, width: 940 }}>
      <div style={{ boxSizing: "border-box", borderRadius: 32, background: "linear-gradient(145deg, #06060F, #0E1119)", boxShadow: "0 38px 84px rgba(6,6,15,0.22)", padding: "28px 32px", color: LC.white, display: "flex", alignItems: "center", gap: 20 }}>
        <div style={{ width: 64, height: 64, borderRadius: 18, background: LC.green, display: "flex", alignItems: "center", justifyContent: "center", flexShrink: 0 }}><IconCash size={34} color={LC.ink} /></div>
        <div style={{ flex: 1 }}>
          <div style={{ fontSize: 11, fontWeight: 800, letterSpacing: "0.18em", color: "rgba(255,255,255,0.5)" }}> DÉCOUVRIR DES </div>
          <div style={{ marginTop: 2, fontSize: 42, fontWeight: 800, letterSpacing: "-0.04em", lineHeight: 0.98 }}> Missions <span style={{ color: LC.green }}>rémunérées</span></div>
        </div>
        <IconArrowRight size={34} color={LC.green} />
      </div>
    </LCReveal>
  </AbsoluteFill>
);
