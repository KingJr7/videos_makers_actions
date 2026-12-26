import React from "react";
import { AbsoluteFill } from "remotion";
import { LC, LC_FONT } from "../../theme";
import { LCMask, LCReveal } from "../../components/Motion";
import { IconSearch, IconCheck } from "../../components/Icons";
import { LcLabel } from "../../components/Ui";

export const SceneFinal: React.FC<{ from: number }> = ({ from }) => (
  <AbsoluteFill style={{ fontFamily: LC_FONT }}>
    <div style={{ position: "absolute", right: 40, top: 800, fontSize: 300, lineHeight: 0.8, fontWeight: 800, letterSpacing: "-0.09em", color: LC.green, opacity: 0.05 }}> GO </div>
    <div style={{ position: "absolute", top: 218, left: 80 }}><LcLabel at={from + 0.05} tone="green"> ALORS </LcLabel></div>
    <div style={{ position: "absolute", top: 300, left: 78, width: 930 }}>
      <LCMask at={from + 0.1}><div style={{ fontSize: 92, fontWeight: 800, lineHeight: 0.94, letterSpacing: "-0.055em", color: LC.ink }}> GOOGLE </div></LCMask>
      <LCMask at={from + 0.25}><div style={{ marginTop: 6, display: "inline-block", background: LC.green, color: LC.ink, borderRadius: 20, padding: "2px 18px 9px", fontSize: 56, fontWeight: 800, lineHeight: 0.98, letterSpacing: "-0.04em", boxShadow: "0 20px 44px rgba(92,200,100,0.22)" }}> TAPE LEVELCASH </div></LCMask>
    </div>

    <LCReveal at={from + 1.5} fromY={22} fromScale={0.98} style={{ position: "absolute", top: 560, left: 78, width: 900 }}>
      <div style={{ display: "flex", alignItems: "center", gap: 12, fontSize: 32, fontWeight: 700, color: LC.muted }}>
        <IconCheck size={30} color={LC.greenDark} /> Et vérifie <span style={{ fontWeight: 800, color: LC.ink }}>par toi-même.</span>
      </div>
    </LCReveal>

    <LCReveal at={from + 2.0} fromY={24} fromScale={0.98} style={{ position: "absolute", top: 690, left: 70, width: 940 }}>
      <div style={{ borderRadius: 100, background: "rgba(255,255,255,0.94)", border: "1.5px solid rgba(6,6,15,0.10)", boxShadow: LC.shadow, padding: "16px 24px", display: "flex", alignItems: "center", gap: 14 }}>
        <div style={{ width: 46, height: 46, borderRadius: 13, background: LC.greenSoft, display: "flex", alignItems: "center", justifyContent: "center", flexShrink: 0 }}><IconSearch size={25} color={LC.greenDark} /></div>
        <div style={{ fontSize: 32, fontWeight: 700, letterSpacing: "-0.02em", color: LC.ink }}> LevelCash </div>
        <div style={{ marginLeft: "auto", borderRadius: 100, background: LC.green, color: LC.ink, fontSize: 17, fontWeight: 800, padding: "9px 18px" }}> Rechercher </div>
      </div>
    </LCReveal>
  </AbsoluteFill>
);
