import React from "react";
import { AbsoluteFill } from "remotion";
import { LC, LC_FONT } from "../../theme";
import { LCCounter, LCMask, LCReveal } from "../../components/Motion";
import { IconBolt } from "../../components/Icons";
import { LcLabel } from "../../components/Ui";

const CHIPS = [
  { label: "SANS BOUTIQUE", at: 3.35 },
  { label: "SANS STOCK", at: 4.1 },
  { label: "SANS PRODUIT À VENDRE", at: 4.85 },
];

export const SceneHook: React.FC<{ from: number }> = ({ from }) => (
  <AbsoluteFill style={{ fontFamily: LC_FONT }}>
    <div style={{ position: "absolute", right: -10, top: 140, fontSize: 300, lineHeight: 0.8, fontWeight: 800, letterSpacing: "-0.09em", color: LC.green, opacity: 0.06 }}> LC </div>
    <div style={{ position: "absolute", top: 218, left: 80 }}><LcLabel at={from + 0.1} tone="green"> LEVELCASH </LcLabel></div>
    <div style={{ position: "absolute", top: 300, left: 78, width: 930 }}>
      <LCMask at={from + 0.3}><div style={{ fontSize: 88, fontWeight: 800, lineHeight: 0.94, letterSpacing: "-0.055em", color: LC.ink }}> TON TÉLÉPHONE </div></LCMask>
      <div style={{ marginTop: 10, display: "flex", alignItems: "center", gap: 16 }}>
        <LCMask at={from + 1.3}><div style={{ display: "inline-flex", alignItems: "baseline", gap: 10, background: LC.green, color: LC.ink, borderRadius: 20, padding: "2px 22px 10px", boxShadow: "0 20px 44px rgba(92,200,100,0.22)" }}><LCCounter at={from + 1.45} duration={0.7} to={5000} style={{ fontSize: 88, fontWeight: 800, lineHeight: 0.98, letterSpacing: "-0.04em" }} /><span style={{ fontSize: 34, fontWeight: 800, letterSpacing: "-0.03em" }}> FCFA </span></div></LCMask>
        <LCMask at={from + 1.7}><div style={{ fontSize: 32, fontWeight: 800, letterSpacing: "-0.02em", color: LC.muted }}> PAR JOUR </div></LCMask>
      </div>
    </div>

    <div style={{ position: "absolute", top: 530, left: 70, width: 940, display: "flex", flexWrap: "wrap", gap: 10 }}>
      {CHIPS.map((c) => (
        <LCReveal key={c.label} at={from + c.at} fromX={26} fromY={8} fromScale={0.98}>
          <div style={{ borderRadius: 100, background: "rgba(255,255,255,0.94)", border: "1px solid rgba(6,6,15,0.08)", boxShadow: "0 14px 34px rgba(6,6,15,0.07)", padding: "11px 20px 12px", fontSize: 25, fontWeight: 800, letterSpacing: "-0.01em", color: LC.ink }}> {c.label} </div>
        </LCReveal>
      ))}
    </div>

    <LCReveal at={from + 6.35} fromY={24} fromScale={0.98} style={{ position: "absolute", top: 640, left: 70, width: 940 }}>
      <div style={{ boxSizing: "border-box", borderRadius: 30, background: "linear-gradient(145deg, #06060F, #0E1119)", boxShadow: "0 32px 72px rgba(6,6,15,0.22)", padding: "24px 30px", color: LC.white, display: "flex", alignItems: "center", gap: 18 }}>
        <div style={{ width: 58, height: 58, borderRadius: 16, background: LC.green, display: "flex", alignItems: "center", justifyContent: "center", flexShrink: 0 }}><IconBolt size={30} color={LC.ink} /></div>
        <div style={{ flex: 1 }}>
          <div style={{ fontSize: 11, fontWeight: 800, letterSpacing: "0.18em", color: "rgba(255,255,255,0.5)" }}> ATTENDS LA SUITE </div>
          <div style={{ marginTop: 4, fontSize: 28, fontWeight: 800, letterSpacing: "-0.03em", lineHeight: 1.08 }}> Je t&apos;explique en <span style={{ color: LC.green }}>3 étapes</span>.</div>
        </div>
        <div style={{ display: "inline-block", background: LC.green, color: LC.ink, borderRadius: 16, padding: "9px 14px 11px", fontSize: 20, fontWeight: 800, letterSpacing: "-0.02em", whiteSpace: "nowrap", boxShadow: "0 14px 30px rgba(92,200,100,0.24)" }}> 3 ÉTAPES </div>
      </div>
    </LCReveal>
  </AbsoluteFill>
);
