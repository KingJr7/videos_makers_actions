import React from "react";
import { AbsoluteFill } from "remotion";
import { LC, LC_FONT } from "../../theme";
import { LCMask, LCReveal } from "../../components/Motion";
import { IconSearch, IconCheck } from "../../components/Icons";
import { LcLabel } from "../../components/Ui";

export const SceneGoogle: React.FC<{ from: number }> = ({ from }) => (
  <AbsoluteFill style={{ fontFamily: LC_FONT }}>
    <div style={{ position: "absolute", right: 40, top: 800, fontSize: 300, lineHeight: 0.8, fontWeight: 800, letterSpacing: "-0.09em", color: LC.green, opacity: 0.05 }}> GO </div>
    <div style={{ position: "absolute", top: 218, left: 80 }}><LcLabel at={from + 0.05} tone="green"> À VÉRIFIER TOI-MÊME </LcLabel></div>
    <div style={{ position: "absolute", top: 300, left: 78, width: 930 }}>
      <LCMask at={from + 0.15}><div style={{ fontSize: 86, fontWeight: 800, lineHeight: 0.95, letterSpacing: "-0.05em", color: LC.ink }}> GOOGLE </div></LCMask>
      <LCMask at={from + 0.3}><div style={{ marginTop: 6, display: "inline-block", background: LC.green, color: LC.ink, borderRadius: 20, padding: "2px 18px 9px", fontSize: 54, fontWeight: 800, lineHeight: 0.98, letterSpacing: "-0.04em", boxShadow: "0 20px 44px rgba(92,200,100,0.22)" }}> TAPE LEVELCASH </div></LCMask>
    </div>

    <LCReveal at={from + 0.9} fromY={22} fromScale={0.98} style={{ position: "absolute", top: 500, left: 78, width: 900 }}>
      <div style={{ display: "flex", alignItems: "center", gap: 12, fontSize: 28, fontWeight: 600, color: LC.muted }}>
        <IconCheck size={28} color={LC.greenDark} /> Quelque chose que tu peux vérifier toi-même.
      </div>
    </LCReveal>

    <LCReveal at={from + 3.6} fromY={26} fromScale={0.97} style={{ position: "absolute", top: 620, left: 70, width: 940 }}>
      <div style={{ boxSizing: "border-box", borderRadius: 30, background: "linear-gradient(145deg, #06060F, #0E1119)", boxShadow: "0 38px 84px rgba(6,6,15,0.22)", padding: "26px 30px", color: LC.white }}>
        <div style={{ fontSize: 11, fontWeight: 800, letterSpacing: "0.18em", color: "rgba(255,255,255,0.5)" }}> OUVRE GOOGLE </div>
        <div style={{ marginTop: 14, display: "flex", alignItems: "center", gap: 14, borderRadius: 100, background: "rgba(255,255,255,0.1)", border: "1px solid rgba(255,255,255,0.16)", padding: "13px 22px" }}>
          <IconSearch size={26} color={LC.green} />
          <div style={{ fontSize: 32, fontWeight: 700, letterSpacing: "-0.02em" }}> LevelCash </div>
          <div style={{ marginLeft: "auto", borderRadius: 100, background: LC.green, color: LC.ink, fontSize: 17, fontWeight: 800, padding: "8px 18px" }}> Rechercher </div>
        </div>
      </div>
    </LCReveal>
  </AbsoluteFill>
);
