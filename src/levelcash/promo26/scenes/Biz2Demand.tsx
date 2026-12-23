import React from "react";
import { AbsoluteFill } from "remotion";
import { LC, LC_FONT } from "../../theme";
import { LCMask, LCReveal } from "../../components/Motion";
import { IconChair } from "../../components/Icons";
import { LcLabel } from "../../components/Ui";

const EVENTS = [
  { label: "VEILLÉE", at: 3.25 },
  { label: "MARIAGE", at: 3.95 },
  { label: "BAPTÊME", at: 4.7 },
];

export const SceneBiz2Demand: React.FC<{ from: number }> = ({ from }) => (
  <AbsoluteFill style={{ fontFamily: LC_FONT }}>
    <div style={{ position: "absolute", right: -20, top: 130, fontSize: 300, lineHeight: 0.8, fontWeight: 800, letterSpacing: "-0.09em", color: LC.green, opacity: 0.055 }}> 200 </div>
    <div style={{ position: "absolute", top: 218, left: 80 }}><LcLabel at={from + 0.1} tone="green"> DANS CHAQUE QUARTIER </LcLabel></div>
    <div style={{ position: "absolute", top: 300, left: 78, width: 930 }}>
      <LCMask at={from + 0.35}><div style={{ fontSize: 86, fontWeight: 800, lineHeight: 0.95, letterSpacing: "-0.055em", color: LC.ink }}> IL Y A TOUJOURS </div></LCMask>
      <div style={{ marginTop: 8, display: "flex", alignItems: "baseline", gap: 16 }}>
        <LCMask at={from + 1.9}><div style={{ display: "inline-block", background: LC.green, color: LC.ink, borderRadius: 20, padding: "2px 22px 10px", fontSize: 88, fontWeight: 800, lineHeight: 0.98, letterSpacing: "-0.04em", boxShadow: "0 20px 44px rgba(92,200,100,0.22)" }}> UNE FAMILLE </div></LCMask>
        <LCMask at={from + 2.7}><div style={{ fontSize: 30, fontWeight: 800, letterSpacing: "-0.01em", color: LC.muted }}> QUI ORGANISE </div></LCMask>
      </div>
    </div>

    <div style={{ position: "absolute", top: 522, left: 78, display: "flex", gap: 10 }}>
      {EVENTS.map((e) => (
        <LCReveal key={e.label} at={from + e.at} fromX={26} fromY={8} fromScale={0.98}>
          <div style={{ borderRadius: 100, background: "rgba(255,255,255,0.94)", border: "1px solid rgba(6,6,15,0.08)", boxShadow: "0 14px 34px rgba(6,6,15,0.07)", padding: "11px 22px 12px", fontSize: 27, fontWeight: 800, letterSpacing: "-0.01em", color: LC.ink }}> {e.label} </div>
        </LCReveal>
      ))}
    </div>

    <div style={{ position: "absolute", top: 595, left: 78, width: 930 }}>
      <div style={{ display: "flex", alignItems: "baseline", gap: 16 }}>
        <LCMask at={from + 6.2}><div style={{ fontSize: 128, fontWeight: 800, lineHeight: 0.88, letterSpacing: "-0.07em", color: LC.ink }}> 100 </div></LCMask>
        <LCMask at={from + 6.55}><div style={{ fontSize: 44, fontWeight: 800, letterSpacing: "-0.03em", color: LC.faint }}> ou </div></LCMask>
        <LCMask at={from + 6.8}><div style={{ fontSize: 128, fontWeight: 800, lineHeight: 0.88, letterSpacing: "-0.07em", color: LC.greenDark }}> 200 </div></LCMask>
      </div>
      <LCMask at={from + 7.2}><div style={{ marginTop: 8, fontSize: 32, fontWeight: 700, letterSpacing: "-0.02em", color: LC.muted }}> personnes à asseoir </div></LCMask>
    </div>

    <LCReveal at={from + 8.0} fromY={24} fromScale={0.98} style={{ position: "absolute", top: 775, left: 70, width: 940 }}>
      <div style={{ boxSizing: "border-box", borderRadius: 30, background: "linear-gradient(145deg, #06060F, #0E1119)", boxShadow: "0 32px 72px rgba(6,6,15,0.22)", padding: "22px 28px", color: LC.white, display: "flex", alignItems: "center", gap: 18 }}>
        <div style={{ width: 54, height: 54, borderRadius: 15, background: LC.green, display: "flex", alignItems: "center", justifyContent: "center", flexShrink: 0 }}><IconChair size={28} color={LC.ink} /></div>
        <div style={{ flex: 1 }}>
          <div style={{ fontSize: 11, fontWeight: 800, letterSpacing: "0.18em", color: "rgba(255,255,255,0.5)" }}> LE PROBLÈME </div>
          <div style={{ marginTop: 4, fontSize: 28, fontWeight: 800, letterSpacing: "-0.03em", lineHeight: 1.08 }}> Personne n&apos;achète <span style={{ color: LC.green }}>100 chaises</span> pour une seule cérémonie.</div>
        </div>
      </div>
    </LCReveal>
  </AbsoluteFill>
);
