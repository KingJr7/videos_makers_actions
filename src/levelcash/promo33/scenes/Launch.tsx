import React from "react";
import { AbsoluteFill } from "remotion";
import { LC, LC_FONT } from "../../theme";
import { LCCounter, LCMask, LCReveal } from "../../components/Motion";
import { IconCheck, IconPhone, LevelMark } from "../../components/Icons";
import { LcLabel } from "../../components/Ui";

export const SceneLaunch: React.FC<{ from: number }> = ({ from }) => (
  <AbsoluteFill style={{ fontFamily: LC_FONT }}>
    <div style={{ position: "absolute", right: -10, top: 140, fontSize: 260, lineHeight: 0.8, fontWeight: 800, letterSpacing: "-0.09em", color: LC.green, opacity: 0.06 }}>LC</div>
    <div style={{ position: "absolute", top: 218, left: 80 }}><LcLabel at={from + 0.05} tone="green">POUR TE LANCER</LcLabel></div>
    <div style={{ position: "absolute", top: 300, left: 78, width: 930 }}>
      <LCMask at={from + 0.25}><div style={{ fontSize: 42, fontWeight: 800, letterSpacing: "-0.03em", color: LC.muted }}>AVEC SEULEMENT</div></LCMask>
      <div style={{ marginTop: 8, display: "flex", alignItems: "center", gap: 18 }}>
        <LCMask at={from + 0.6}><div style={{ display: "inline-flex", alignItems: "baseline", gap: 12, background: LC.green, color: LC.ink, borderRadius: 22, padding: "2px 26px 12px", boxShadow: "0 20px 44px rgba(92,200,100,0.22)" }}><LCCounter at={from + 0.65} duration={0.6} to={2000} style={{ fontSize: 96, fontWeight: 800, lineHeight: 0.96, letterSpacing: "-0.05em" }} /><span style={{ fontSize: 38, fontWeight: 800, letterSpacing: "-0.04em" }}>FCFA</span></div></LCMask>
        <LCMask at={from + 1.55}><div style={{ display: "flex" }}><IconPhone size={80} color={LC.greenDark} /></div></LCMask>
      </div>
    </div>

    <LCReveal at={from + 2.7} fromY={24} fromScale={0.98} style={{ position: "absolute", top: 565, left: 70, width: 940 }}>
      <div style={{ boxSizing: "border-box", borderRadius: 32, background: "linear-gradient(145deg, #06060F, #0E1119)", boxShadow: "0 38px 84px rgba(6,6,15,0.22)", padding: "26px 32px", color: LC.white, display: "flex", alignItems: "center", gap: 18 }}>
        <LevelMark size={64} bg={LC.green} color={LC.ink} radius={18} />
        <div style={{ flex: 1 }}>
          <div style={{ fontSize: 11, fontWeight: 800, letterSpacing: "0.18em", color: "rgba(255,255,255,0.5)" }}>LANCE-TOI SUR</div>
          <div style={{ marginTop: 4, fontSize: 42, fontWeight: 800, letterSpacing: "-0.035em", lineHeight: 1.02 }}>LevelCash</div>
        </div>
        <IconCheck size={30} color={LC.green} />
      </div>
    </LCReveal>
  </AbsoluteFill>
);
