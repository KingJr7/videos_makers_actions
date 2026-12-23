import React from "react";
import { AbsoluteFill } from "remotion";
import { LC, LC_FONT } from "../../theme";
import { LCMask, LCReveal } from "../../components/Motion";
import { IconStudent } from "../../components/Icons";
import { LcLabel } from "../../components/Ui";

const CHIPS = [
  { label: "SANS DIPLÔME", at: 5.65 },
  { label: "SANS BOUTIQUE", at: 6.7 },
  { label: "SANS EXPÉRIENCE", at: 7.7 },
];

export const SceneHook: React.FC<{ from: number }> = ({ from }) => (
  <AbsoluteFill style={{ fontFamily: LC_FONT }}>
    <div style={{ position: "absolute", right: -10, top: 140, fontSize: 260, lineHeight: 0.8, fontWeight: 800, letterSpacing: "-0.09em", color: LC.green, opacity: 0.06 }}>+</div>
    <div style={{ position: "absolute", top: 218, left: 80 }}><LcLabel at={from + 0.05} tone="green">SPÉCIAL ÉTUDIANTS</LcLabel></div>
    <div style={{ position: "absolute", top: 300, left: 78, width: 930 }}>
      <div style={{ display: "flex", alignItems: "center", gap: 18 }}>
        <LCMask at={from + 0.45}><div style={{ display: "inline-block", background: LC.green, color: LC.ink, borderRadius: 20, padding: "2px 22px 10px", fontSize: 88, fontWeight: 800, lineHeight: 0.98, letterSpacing: "-0.04em", boxShadow: "0 20px 44px rgba(92,200,100,0.22)" }}>ÉTUDIANT</div></LCMask>
        <LCMask at={from + 0.6}><div style={{ display: "flex" }}><IconStudent size={84} color={LC.greenDark} /></div></LCMask>
      </div>
      <LCMask at={from + 1.8}><div style={{ marginTop: 10, fontSize: 64, fontWeight: 800, lineHeight: 0.98, letterSpacing: "-0.045em", color: LC.ink }}>UN REVENU EN PLUS</div></LCMask>
      <LCMask at={from + 2.65}><div style={{ marginTop: 8, fontSize: 34, fontWeight: 700, letterSpacing: "-0.02em", color: LC.muted }}>sans quitter ta chambre.</div></LCMask>
    </div>

    <div style={{ position: "absolute", top: 575, left: 70, width: 940, display: "flex", flexWrap: "wrap", gap: 10 }}>
      {CHIPS.map((c) => (
        <LCReveal key={c.label} at={from + c.at} fromX={26} fromY={8} fromScale={0.98}>
          <div style={{ borderRadius: 100, background: "rgba(255,255,255,0.94)", border: "1px solid rgba(6,6,15,0.08)", boxShadow: "0 14px 34px rgba(6,6,15,0.07)", padding: "11px 20px 12px", fontSize: 25, fontWeight: 800, letterSpacing: "-0.01em", color: LC.ink }}>{c.label}</div>
        </LCReveal>
      ))}
    </div>
  </AbsoluteFill>
);
