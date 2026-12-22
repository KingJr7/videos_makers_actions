import React from "react";
import { AbsoluteFill } from "remotion";
import { LC, LC_FONT } from "../../theme";
import { LCMask, LCReveal } from "../../components/Motion";
import { IconBolt } from "../../components/Icons";
import { LcLabel } from "../../components/Ui";

export const SceneSubscribe: React.FC<{ from: number }> = ({ from }) => (
  <AbsoluteFill style={{ fontFamily: LC_FONT }}>
    <div style={{ position: "absolute", right: 70, top: 150, fontSize: 300, lineHeight: 0.8, fontWeight: 800, letterSpacing: "-0.09em", color: LC.green, opacity: 0.06 }}> ABO </div>
    <div style={{ position: "absolute", top: 218, left: 80 }}><LcLabel at={from + 0.1} tone="green"> ICI ON PARLE DE </LcLabel></div>
    <div style={{ position: "absolute", top: 300, left: 78, width: 930 }}>
      <LCMask at={from + 0.25}><div style={{ fontSize: 124, fontWeight: 800, lineHeight: 0.92, letterSpacing: "-0.055em", color: LC.ink }}> BUSINESS </div></LCMask>
      <LCMask at={from + 0.55}><div style={{ marginTop: 10, fontSize: 40, fontWeight: 700, letterSpacing: "-0.025em", color: LC.muted }}> tous les jours. </div></LCMask>
    </div>

    <LCReveal at={from + 2.1} fromY={24} fromScale={0.97} style={{ position: "absolute", top: 640, left: 70, width: 940 }}>
      <div style={{ display: "flex", alignItems: "center", gap: 18, borderRadius: 28, background: "rgba(255,255,255,0.94)", border: "1.5px solid rgba(92,200,100,0.6)", boxShadow: "0 26px 60px rgba(92,200,100,0.16)", padding: "22px 28px" }}>
        <div style={{ width: 58, height: 58, borderRadius: 16, background: LC.green, display: "flex", alignItems: "center", justifyContent: "center", flexShrink: 0 }}><IconBolt size={30} color={LC.ink} /></div>
        <div style={{ fontSize: 32, fontWeight: 800, letterSpacing: "-0.03em", color: LC.ink }}> Abonne-toi pour ne rien manquer </div>
      </div>
    </LCReveal>
  </AbsoluteFill>
);
