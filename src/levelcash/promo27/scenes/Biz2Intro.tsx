import React from "react";
import { AbsoluteFill } from "remotion";
import { LC, LC_FONT } from "../../theme";
import { LCCounter, LCMask, LCReveal } from "../../components/Motion";
import { IconCash, LevelMark } from "../../components/Icons";
import { LcLabel } from "../../components/Ui";

const CHIPS = [
  { label: "ARCHI FACILE", at: 1.35 },
  { label: "SANS EFFORT", at: 2.0 },
  { label: "PAS DE STOCK", at: 4.55 },
  { label: "PAS DE LOCAL", at: 5.35 },
];

export const SceneBiz2Intro: React.FC<{ from: number }> = ({ from }) => (
  <AbsoluteFill style={{ fontFamily: LC_FONT }}>
    <div style={{ position: "absolute", right: -6, top: 140, fontSize: 300, lineHeight: 0.8, fontWeight: 800, letterSpacing: "-0.09em", color: LC.green, opacity: 0.06 }}> 02 </div>
    <div style={{ position: "absolute", top: 218, left: 80 }}><LcLabel at={from + 0.05} tone="green"> BUSINESS 02 </LcLabel></div>
    <div style={{ position: "absolute", top: 300, left: 78, width: 930 }}>
      <LCMask at={from + 0.25}><div style={{ fontSize: 96, fontWeight: 800, lineHeight: 0.95, letterSpacing: "-0.055em", color: LC.ink }}> LE DEUXIÈME </div></LCMask>
      <div style={{ marginTop: 8, display: "flex", alignItems: "center", gap: 20 }}>
        <LCMask at={from + 3.05}><div style={{ display: "inline-block", background: LC.green, color: LC.ink, borderRadius: 20, padding: "2px 22px 10px", fontSize: 88, fontWeight: 800, lineHeight: 0.98, letterSpacing: "-0.04em", boxShadow: "0 20px 44px rgba(92,200,100,0.22)" }}> LEVELCASH </div></LCMask>
        <LCReveal at={from + 3.15} fromY={16} fromScale={0.85}><LevelMark size={78} bg={LC.ink} color={LC.green} radius={20} /></LCReveal>
      </div>
    </div>

    <div style={{ position: "absolute", top: 528, left: 70, width: 940, display: "flex", flexWrap: "wrap", gap: 10 }}>
      {CHIPS.map((c) => (
        <LCReveal key={c.label} at={from + c.at} fromX={26} fromY={8} fromScale={0.98}>
          <div style={{ borderRadius: 100, background: "rgba(255,255,255,0.94)", border: "1px solid rgba(6,6,15,0.08)", boxShadow: "0 14px 34px rgba(6,6,15,0.07)", padding: "11px 20px 12px", fontSize: 25, fontWeight: 800, letterSpacing: "-0.01em", color: LC.ink }}> {c.label} </div>
        </LCReveal>
      ))}
    </div>

    <LCReveal at={from + 6.15} fromY={24} fromScale={0.98} style={{ position: "absolute", top: 640, left: 70, width: 940 }}>
      <div style={{ boxSizing: "border-box", borderRadius: 30, background: "linear-gradient(145deg, #06060F, #0E1119)", boxShadow: "0 32px 72px rgba(6,6,15,0.22)", padding: "24px 30px", color: LC.white, display: "flex", alignItems: "center", gap: 18 }}>
        <div style={{ width: 58, height: 58, borderRadius: 16, background: LC.green, display: "flex", alignItems: "center", justifyContent: "center", flexShrink: 0 }}><IconCash size={30} color={LC.ink} /></div>
        <div style={{ flex: 1 }}>
          <div style={{ fontSize: 11, fontWeight: 800, letterSpacing: "0.18em", color: "rgba(255,255,255,0.5)" }}> JUSTE POUR DÉMARRER </div>
          <div style={{ marginTop: 4, display: "flex", alignItems: "baseline", gap: 8, flexWrap: "wrap" }}>
            <LCCounter at={from + 6.3} duration={0.7} to={2000} style={{ fontSize: 60, fontWeight: 800, lineHeight: 0.9, letterSpacing: "-0.05em", color: LC.green }} />
            <span style={{ fontSize: 28, fontWeight: 800, letterSpacing: "-0.02em" }}> FCFA </span>
            <LCReveal at={from + 7.9} fromY={8} style={{ display: "inline-block" }}>
              <span style={{ marginLeft: 4, fontSize: 26, fontWeight: 800, letterSpacing: "-0.02em", color: LC.green }}> de capital + un téléphone</span>
            </LCReveal>
          </div>
        </div>
      </div>
    </LCReveal>
  </AbsoluteFill>
);
