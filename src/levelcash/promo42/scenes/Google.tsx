import React from "react";
import { AbsoluteFill } from "remotion";
import { LC, LC_FONT } from "../../theme";
import { LCMask, LCReveal } from "../../components/Motion";
import { IconSearch, IconCheck, IconArrowRight } from "../../components/Icons";
import { LcLabel } from "../../components/Ui";

const Step: React.FC<{ at: number; n: string; children: React.ReactNode; active?: boolean }> = ({ at, n, children, active = false }) => (
  <LCReveal at={at} fromX={40} fromY={8} fromScale={0.98}>
    <div style={{ display: "flex", alignItems: "center", gap: 16, borderRadius: 22, background: active ? LC.greenSoft : "rgba(255,255,255,0.94)", border: active ? "1.5px solid rgba(92,200,100,0.66)" : "1px solid rgba(6,6,15,0.08)", boxShadow: active ? "0 20px 46px rgba(92,200,100,0.16)" : "0 18px 44px rgba(6,6,15,0.07)", padding: "12px 22px" }}>
      <div style={{ width: 44, height: 44, borderRadius: 12, background: active ? LC.green : LC.greenSoft, display: "flex", alignItems: "center", justifyContent: "center", flexShrink: 0, fontSize: 24, fontWeight: 800, color: active ? LC.ink : LC.greenDark }}> {n} </div>
      <div style={{ flex: 1, fontSize: 26, fontWeight: 700, letterSpacing: "-0.025em", color: LC.ink, lineHeight: 1.1 }}> {children} </div>
      {active ? <IconCheck size={25} color={LC.greenDark} /> : null}
    </div>
  </LCReveal>
);

export const SceneGoogle: React.FC<{ from: number }> = ({ from }) => (
  <AbsoluteFill style={{ fontFamily: LC_FONT }}>
    <div style={{ position: "absolute", right: 40, top: 800, fontSize: 300, lineHeight: 0.8, fontWeight: 800, letterSpacing: "-0.09em", color: LC.green, opacity: 0.05 }}> GO </div>
    <div style={{ position: "absolute", top: 218, left: 80 }}><LcLabel at={from + 0.05} tone="green"> OUVRE GOOGLE MAINTENANT </LcLabel></div>
    <div style={{ position: "absolute", top: 300, left: 78, width: 930 }}>
      <LCMask at={from + 0.15}><div style={{ fontSize: 88, fontWeight: 800, lineHeight: 0.94, letterSpacing: "-0.055em", color: LC.ink }}> GOOGLE </div></LCMask>
      <LCMask at={from + 0.35}><div style={{ marginTop: 6, display: "inline-block", background: LC.green, color: LC.ink, borderRadius: 20, padding: "2px 18px 9px", fontSize: 54, fontWeight: 800, lineHeight: 0.98, letterSpacing: "-0.04em", boxShadow: "0 20px 44px rgba(92,200,100,0.22)" }}> TAPE LEVELCASH </div></LCMask>
    </div>

    <LCReveal at={from + 0.5} fromY={22} fromScale={0.98} style={{ position: "absolute", top: 465, left: 70, width: 940 }}>
      <div style={{ display: "flex", alignItems: "center", gap: 14, borderRadius: 100, background: "rgba(255,255,255,0.94)", border: "1.5px solid rgba(6,6,15,0.10)", boxShadow: LC.shadow, padding: "14px 24px" }}>
        <div style={{ width: 46, height: 46, borderRadius: 13, background: LC.greenSoft, display: "flex", alignItems: "center", justifyContent: "center", flexShrink: 0 }}><IconSearch size={25} color={LC.greenDark} /></div>
        <div style={{ fontSize: 32, fontWeight: 700, letterSpacing: "-0.02em", color: LC.ink }}> LevelCash </div>
        <div style={{ marginLeft: "auto", borderRadius: 100, background: LC.green, color: LC.ink, fontSize: 17, fontWeight: 800, padding: "9px 18px" }}> Rechercher </div>
      </div>
    </LCReveal>

    <div style={{ position: "absolute", top: 580, left: 70, width: 940, display: "flex", flexDirection: "column", gap: 10 }}>
      <Step at={from + 2.9} n="1" active> Clique sur le <span style={{ fontWeight: 800 }}>résultat officiel</span> </Step>
      <Step at={from + 4.9} n="2"> Ouvre la plateforme </Step>
      <Step at={from + 5.9} n="3"> Découvre les missions <span style={{ fontWeight: 800 }}>disponibles</span> </Step>
    </div>

    <LCReveal at={from + 6.4} fromY={14} fromScale={0.98} style={{ position: "absolute", top: 815, left: 78 }}>
      <div style={{ display: "flex", alignItems: "center", gap: 9, fontSize: 23, fontWeight: 600, color: LC.muted }}>
        <IconArrowRight size={22} color={LC.greenDark} /> Tout se fait depuis ton téléphone.
      </div>
    </LCReveal>
  </AbsoluteFill>
);
