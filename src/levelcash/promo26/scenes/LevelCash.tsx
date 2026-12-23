import React from "react";
import { AbsoluteFill } from "remotion";
import { LC, LC_FONT } from "../../theme";
import { LCCounter, LCMask, LCReveal } from "../../components/Motion";
import { IconCash, IconCheck, IconPhone, LevelMark } from "../../components/Icons";
import { LcLabel } from "../../components/Ui";

export const SceneLevelCash: React.FC<{ from: number }> = ({ from }) => (
  <AbsoluteFill style={{ fontFamily: LC_FONT }}>
    <div style={{ position: "absolute", right: -10, top: 140, fontSize: 260, lineHeight: 0.8, fontWeight: 800, letterSpacing: "-0.09em", color: LC.green, opacity: 0.06 }}> LC </div>
    <div style={{ position: "absolute", top: 218, left: 80 }}><LcLabel at={from + 0.1} tone="green"> LE 3E BUSINESS </LcLabel></div>

    <div style={{ position: "absolute", top: 292, left: 78, width: 930 }}>
      <LCMask at={from + 1.9}>
        <div style={{ display: "flex", alignItems: "baseline", gap: 12 }}>
          <LCCounter at={from + 1.95} duration={0.9} to={2000} style={{ fontSize: 136, fontWeight: 800, lineHeight: 0.86, letterSpacing: "-0.07em", color: LC.greenDark }} />
          <span style={{ fontSize: 42, fontWeight: 800, letterSpacing: "-0.03em", color: LC.ink }}> FCFA </span>
        </div>
      </LCMask>
      <LCMask at={from + 3.2}>
        <div style={{ marginTop: 8, fontSize: 30, fontWeight: 700, letterSpacing: "-0.02em", color: LC.muted }}> de capital <span style={{ color: LC.ink, fontWeight: 800 }}>+ un téléphone</span> pour démarrer </div>
      </LCMask>
    </div>

    <div style={{ position: "absolute", top: 468, left: 78, display: "flex", alignItems: "center", gap: 16 }}>
      <LCReveal at={from + 4.8} fromY={18} fromScale={0.95}><LevelMark size={74} bg={LC.green} color={LC.ink} radius={20} /></LCReveal>
      <LCMask at={from + 4.85}><div style={{ fontSize: 90, fontWeight: 800, lineHeight: 0.95, letterSpacing: "-0.055em", color: LC.ink }}> LevelCash </div></LCMask>
    </div>

    <LCReveal at={from + 6.15} fromY={24} fromScale={0.98} style={{ position: "absolute", top: 590, left: 70, width: 940 }}>
      <div style={{ boxSizing: "border-box", borderRadius: 30, background: "linear-gradient(145deg, #06060F, #0E1119)", boxShadow: "0 32px 72px rgba(6,6,15,0.22)", padding: "24px 30px", color: LC.white, display: "flex", alignItems: "center", gap: 18 }}>
        <div style={{ width: 58, height: 58, borderRadius: 16, background: LC.green, display: "flex", alignItems: "center", justifyContent: "center", flexShrink: 0 }}><IconCash size={30} color={LC.ink} /></div>
        <div style={{ flex: 1 }}>
          <div style={{ fontSize: 11, fontWeight: 800, letterSpacing: "0.18em", color: "rgba(255,255,255,0.5)" }}> LEVELCASH TE PERMET DE GAGNER JUSQU&apos;À </div>
          <div style={{ marginTop: 4, display: "flex", alignItems: "baseline", gap: 10 }}>
            <LCCounter at={from + 7.5} duration={0.8} to={5000} style={{ fontSize: 62, fontWeight: 800, lineHeight: 0.9, letterSpacing: "-0.05em", color: LC.green }} />
            <span style={{ fontSize: 28, fontWeight: 800, letterSpacing: "-0.02em" }}> FCFA </span>
            <LCReveal at={from + 8.65} fromY={8} style={{ display: "inline-block" }}>
              <span style={{ marginLeft: 6, display: "inline-block", background: LC.green, color: LC.ink, borderRadius: 12, padding: "4px 12px 6px", fontSize: 22, fontWeight: 800, letterSpacing: "-0.02em" }}> PAR JOUR </span>
            </LCReveal>
          </div>
        </div>
      </div>
    </LCReveal>

    <LCReveal at={from + 9.15} fromY={24} fromScale={0.98} style={{ position: "absolute", top: 730, left: 70, width: 940 }}>
      <div style={{ boxSizing: "border-box", borderRadius: 30, background: "rgba(255,255,255,0.94)", border: "1px solid rgba(6,6,15,0.09)", boxShadow: "0 26px 64px rgba(6,6,15,0.09)", padding: "22px 28px", display: "flex", alignItems: "center", gap: 18 }}>
        <div style={{ width: 58, height: 58, borderRadius: 16, background: LC.greenSoft, display: "flex", alignItems: "center", justifyContent: "center", flexShrink: 0 }}><IconPhone size={30} color={LC.greenDark} /></div>
        <div style={{ flex: 1, fontSize: 34, fontWeight: 800, letterSpacing: "-0.035em", color: LC.ink }}> Sans quitter <span style={{ color: LC.greenDark }}>ton téléphone</span>.</div>
        <IconCheck size={30} color={LC.greenDark} />
      </div>
    </LCReveal>
  </AbsoluteFill>
);
