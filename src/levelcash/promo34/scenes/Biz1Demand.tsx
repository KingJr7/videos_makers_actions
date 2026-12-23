import React from "react";
import { AbsoluteFill } from "remotion";
import { LC, LC_FONT } from "../../theme";
import { LCMask, LCReveal } from "../../components/Motion";
import { IconParasol } from "../../components/Icons";
import { LcLabel } from "../../components/Ui";

const PLACES = [
  { label: "MARCHÉS", at: 0.7 },
  { label: "CARREFOURS", at: 1.15 },
  { label: "SOLEIL", at: 4.35 },
  { label: "PLUIE", at: 5.0 },
];

export const SceneBiz1Demand: React.FC<{ from: number }> = ({ from }) => (
  <AbsoluteFill style={{ fontFamily: LC_FONT }}>
    <div style={{ position: "absolute", right: -20, top: 130, fontSize: 240, lineHeight: 0.8, fontWeight: 800, letterSpacing: "-0.09em", color: LC.green, opacity: 0.055 }}>RUE</div>
    <div style={{ position: "absolute", top: 218, left: 80 }}><LcLabel at={from + 0.05} tone="green">LA DEMANDE</LcLabel></div>
    <div style={{ position: "absolute", top: 300, left: 78, width: 930 }}>
      <LCMask at={from + 2.05}><div style={{ fontSize: 84, fontWeight: 800, lineHeight: 0.95, letterSpacing: "-0.055em", color: LC.ink }}>DES DIZAINES DE</div></LCMask>
      <LCMask at={from + 2.8}><div style={{ marginTop: 8, display: "inline-block", background: LC.green, color: LC.ink, borderRadius: 20, padding: "2px 22px 10px", fontSize: 82, fontWeight: 800, lineHeight: 0.98, letterSpacing: "-0.04em", boxShadow: "0 20px 44px rgba(92,200,100,0.22)" }}>COMMERÇANTS</div></LCMask>
    </div>

    <div style={{ position: "absolute", top: 525, left: 70, width: 940, display: "flex", flexWrap: "wrap", gap: 10 }}>
      {PLACES.map((p) => (
        <LCReveal key={p.label} at={from + p.at} fromX={26} fromY={8} fromScale={0.98}>
          <div style={{ borderRadius: 100, background: "rgba(255,255,255,0.94)", border: "1px solid rgba(6,6,15,0.08)", boxShadow: "0 14px 34px rgba(6,6,15,0.07)", padding: "11px 22px 12px", fontSize: 26, fontWeight: 800, letterSpacing: "-0.01em", color: LC.ink }}>{p.label}</div>
        </LCReveal>
      ))}
    </div>

    <LCReveal at={from + 5.75} fromY={24} fromScale={0.98} style={{ position: "absolute", top: 635, left: 70, width: 940 }}>
      <div style={{ boxSizing: "border-box", borderRadius: 30, background: "linear-gradient(145deg, #06060F, #0E1119)", boxShadow: "0 32px 72px rgba(6,6,15,0.22)", padding: "24px 30px", color: LC.white, display: "flex", alignItems: "center", gap: 18 }}>
        <div style={{ width: 58, height: 58, borderRadius: 16, background: LC.green, display: "flex", alignItems: "center", justifyContent: "center", flexShrink: 0 }}><IconParasol size={30} color={LC.ink} /></div>
        <div style={{ flex: 1 }}>
          <div style={{ fontSize: 11, fontWeight: 800, letterSpacing: "0.18em", color: "rgba(255,255,255,0.5)" }}>LE PROBLÈME</div>
          <div style={{ marginTop: 4, fontSize: 28, fontWeight: 800, letterSpacing: "-0.03em", lineHeight: 1.08 }}><span>Pas envie d&apos;acheter un <span style={{ color: LC.green }}>grand parasol</span> dès le départ.</span></div>
        </div>
      </div>
    </LCReveal>
  </AbsoluteFill>
);
