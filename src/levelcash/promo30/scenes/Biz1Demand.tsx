import React from "react";
import { AbsoluteFill } from "remotion";
import { LC, LC_FONT } from "../../theme";
import { LCMask, LCReveal } from "../../components/Motion";
import { IconSpeaker } from "../../components/Icons";
import { LcLabel } from "../../components/Ui";

const EVENTS = [
  { label: "ANNIVERSAIRES", at: 2.2 },
  { label: "VEILLÉES", at: 3.25 },
  { label: "PETITES FÊTES", at: 3.95 },
];

export const SceneBiz1Demand: React.FC<{ from: number }> = ({ from }) => (
  <AbsoluteFill style={{ fontFamily: LC_FONT }}>
    <div style={{ position: "absolute", right: -20, top: 130, fontSize: 260, lineHeight: 0.8, fontWeight: 800, letterSpacing: "-0.09em", color: LC.green, opacity: 0.055 }}>SON</div>
    <div style={{ position: "absolute", top: 218, left: 80 }}><LcLabel at={from + 0.05} tone="green">CHAQUE WEEK-END</LcLabel></div>
    <div style={{ position: "absolute", top: 300, left: 78, width: 930 }}>
      <LCMask at={from + 0.3}><div style={{ fontSize: 84, fontWeight: 800, lineHeight: 0.95, letterSpacing: "-0.055em", color: LC.ink }}>DANS LES</div></LCMask>
      <LCMask at={from + 1.2}><div style={{ marginTop: 8, display: "inline-block", background: LC.green, color: LC.ink, borderRadius: 20, padding: "2px 22px 10px", fontSize: 84, fontWeight: 800, lineHeight: 0.98, letterSpacing: "-0.04em", boxShadow: "0 20px 44px rgba(92,200,100,0.22)" }}>QUARTIERS</div></LCMask>
    </div>

    <div style={{ position: "absolute", top: 525, left: 70, width: 940, display: "flex", flexWrap: "wrap", gap: 10 }}>
      {EVENTS.map((e) => (
        <LCReveal key={e.label} at={from + e.at} fromX={26} fromY={8} fromScale={0.98}>
          <div style={{ borderRadius: 100, background: "rgba(255,255,255,0.94)", border: "1px solid rgba(6,6,15,0.08)", boxShadow: "0 14px 34px rgba(6,6,15,0.07)", padding: "11px 22px 12px", fontSize: 26, fontWeight: 800, letterSpacing: "-0.01em", color: LC.ink }}>{e.label}</div>
        </LCReveal>
      ))}
    </div>

    <LCReveal at={from + 4.85} fromY={24} fromScale={0.98} style={{ position: "absolute", top: 635, left: 70, width: 940 }}>
      <div style={{ boxSizing: "border-box", borderRadius: 30, background: "linear-gradient(145deg, #06060F, #0E1119)", boxShadow: "0 32px 72px rgba(6,6,15,0.22)", padding: "24px 30px", color: LC.white, display: "flex", alignItems: "center", gap: 18 }}>
        <div style={{ width: 58, height: 58, borderRadius: 16, background: LC.green, display: "flex", alignItems: "center", justifyContent: "center", flexShrink: 0 }}><IconSpeaker size={30} color={LC.ink} /></div>
        <div style={{ flex: 1 }}>
          <div style={{ fontSize: 11, fontWeight: 800, letterSpacing: "0.18em", color: "rgba(255,255,255,0.5)" }}>LE PROBLÈME</div>
          <div style={{ marginTop: 4, fontSize: 28, fontWeight: 800, letterSpacing: "-0.03em", lineHeight: 1.08 }}><span>Personne n&apos;achète une <span style={{ color: LC.green }}>grosse enceinte</span> pour une seule soirée.</span></div>
        </div>
      </div>
    </LCReveal>
  </AbsoluteFill>
);
