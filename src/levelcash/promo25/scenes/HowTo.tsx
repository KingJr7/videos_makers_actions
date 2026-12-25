import React from "react";
import { AbsoluteFill } from "remotion";
import { LC, LC_FONT } from "../../theme";
import { LCCounter, LCMask, LCReveal } from "../../components/Motion";
import { IconSearch, IconArrowRight, IconCash, IconCheck } from "../../components/Icons";
import { LcLabel } from "../../components/Ui";

export const SceneHowTo: React.FC<{ from: number }> = ({ from }) => (
  <AbsoluteFill style={{ fontFamily: LC_FONT }}>
    <div style={{ position: "absolute", right: 40, top: 760, fontSize: 300, lineHeight: 0.8, fontWeight: 800, letterSpacing: "-0.09em", color: LC.green, opacity: 0.05 }}> GO </div>
    <div style={{ position: "absolute", top: 218, left: 80 }}><LcLabel at={from + 0.05} tone="green"> POUR COMMENCER </LcLabel></div>

    <LCReveal at={from + 0.25} fromY={22} fromScale={0.98} style={{ position: "absolute", top: 290, left: 70, width: 940 }}>
      <div style={{ boxSizing: "border-box", borderRadius: 30, background: "linear-gradient(145deg, #06060F, #0E1119)", boxShadow: "0 32px 72px rgba(6,6,15,0.22)", padding: "22px 32px", color: LC.white, display: "flex", alignItems: "center", justifyContent: "space-between" }}>
        <div>
          <div style={{ fontSize: 11, fontWeight: 800, letterSpacing: "0.18em", color: "rgba(255,255,255,0.5)" }}> OBJECTIF </div>
          <div style={{ marginTop: 4, display: "flex", alignItems: "baseline", gap: 10 }}>
            <LCCounter at={from + 0.4} duration={1.0} to={5000} style={{ fontSize: 62, fontWeight: 800, lineHeight: 0.9, letterSpacing: "-0.05em", color: LC.white }} />
            <span style={{ fontSize: 24, fontWeight: 800, color: LC.green }}> FCFA / JOUR </span>
          </div>
        </div>
        <IconCash size={40} color={LC.green} />
      </div>
    </LCReveal>

    <div style={{ position: "absolute", top: 460, left: 78, width: 930 }}>
      <LCMask at={from + 2.55}><div style={{ fontSize: 68, fontWeight: 800, lineHeight: 0.96, letterSpacing: "-0.05em", color: LC.ink }}> GOOGLE </div></LCMask>
      <LCMask at={from + 2.65}><div style={{ marginTop: 4, display: "inline-block", background: LC.green, color: LC.ink, borderRadius: 20, padding: "2px 18px 9px", fontSize: 56, fontWeight: 800, lineHeight: 0.96, letterSpacing: "-0.04em", boxShadow: "0 20px 44px rgba(92,200,100,0.22)" }}> TAPE LEVELCASH </div></LCMask>
    </div>

    <LCReveal at={from + 4.75} fromX={40} fromY={10} fromScale={0.98} style={{ position: "absolute", top: 670, left: 70, width: 940 }}>
      <div style={{ display: "flex", alignItems: "center", gap: 16, borderRadius: 24, background: LC.greenSoft, border: "1.5px solid rgba(92,200,100,0.66)", boxShadow: "0 22px 50px rgba(92,200,100,0.16)", padding: "18px 24px" }}>
        <div style={{ width: 54, height: 54, borderRadius: 15, background: LC.green, display: "flex", alignItems: "center", justifyContent: "center", flexShrink: 0 }}><IconArrowRight size={28} color={LC.ink} /></div>
        <div style={{ flex: 1 }}>
          <div style={{ fontSize: 11, fontWeight: 800, letterSpacing: "0.16em", color: LC.greenDark }}> PUIS </div>
          <div style={{ marginTop: 2, fontSize: 30, fontWeight: 800, letterSpacing: "-0.03em", color: LC.ink }}> Clique sur le premier lien </div>
        </div>
        <IconCheck size={26} color={LC.greenDark} />
      </div>
    </LCReveal>

    <LCReveal at={from + 2.7} fromY={16} fromScale={0.98} style={{ position: "absolute", top: 810, left: 78 }}>
      <div style={{ display: "flex", alignItems: "center", gap: 10, fontSize: 26, fontWeight: 600, color: LC.muted }}>
        <IconSearch size={26} color={LC.greenDark} /> Rend-toi sur Google.
      </div>
    </LCReveal>
  </AbsoluteFill>
);
