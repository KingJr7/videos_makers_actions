import React from "react";
import { AbsoluteFill } from "remotion";
import { LC, LC_FONT } from "../../theme";
import { LCMask, LCReveal } from "../../components/Motion";
import { IconChair, IconCheck } from "../../components/Icons";
import { LcLabel } from "../../components/Ui";

const Point: React.FC<{ at: number; children: React.ReactNode }> = ({ at, children }) => (
  <LCReveal at={at} fromX={-24} fromY={6}>
    <div style={{ display: "flex", alignItems: "center", gap: 14, fontSize: 29, fontWeight: 700, letterSpacing: "-0.02em", color: LC.ink }}>
      <div style={{ width: 38, height: 38, borderRadius: 12, background: LC.greenSoft, display: "flex", alignItems: "center", justifyContent: "center", flexShrink: 0 }}>
        <IconCheck size={20} color={LC.greenDark} />
      </div>
      {children}
    </div>
  </LCReveal>
);

export const SceneBusiness1: React.FC<{ from: number }> = ({ from }) => (
  <AbsoluteFill style={{ fontFamily: LC_FONT }}>
    <div style={{ position: "absolute", right: -12, top: 150, fontSize: 320, lineHeight: 0.8, fontWeight: 800, letterSpacing: "-0.09em", color: LC.green, opacity: 0.07 }}> 01 </div>
    <div style={{ position: "absolute", top: 218, left: 80 }}><LcLabel at={from + 0.1} tone="green"> BUSINESS N°1 </LcLabel></div>
    <div style={{ position: "absolute", top: 300, left: 78, width: 930 }}>
      <LCMask at={from + 0.2}><div style={{ fontSize: 50, fontWeight: 800, lineHeight: 0.98, letterSpacing: "-0.04em", color: LC.muted }}> LOCATION DE </div></LCMask>
      <LCMask at={from + 0.4}><div style={{ marginTop: 2, display: "inline-block", background: LC.green, color: LC.ink, borderRadius: 20, padding: "2px 18px 9px", fontSize: 74, fontWeight: 800, lineHeight: 0.96, letterSpacing: "-0.045em", boxShadow: "0 20px 44px rgba(92,200,100,0.22)" }}> CHAISES </div></LCMask>
      <LCMask at={from + 0.7}><div style={{ marginTop: 8, fontSize: 50, fontWeight: 800, lineHeight: 0.98, letterSpacing: "-0.04em", color: LC.ink }}> EN PLASTIQUE </div></LCMask>
    </div>

    <div style={{ position: "absolute", top: 660, left: 78, width: 930, display: "flex", flexDirection: "column", gap: 22 }}>
      <Point at={from + 3.2}> Fêtes &amp; événements dans tous les quartiers </Point>
      <Point at={from + 5.8}> Les gens en ont besoin, mais n&apos;en possèdent pas </Point>
      <Point at={from + 9.7}> Tu les achètes <span style={{ color: LC.greenDark }}>une seule fois</span> </Point>
    </div>

    <LCReveal at={from + 11.0} fromY={24} fromScale={0.97} style={{ position: "absolute", top: 920, left: 70, width: 940 }}>
      <div style={{ boxSizing: "border-box", borderRadius: 32, background: "linear-gradient(145deg, #06060F, #0E1119)", boxShadow: "0 36px 80px rgba(6,6,15,0.22)", padding: "28px 36px", display: "flex", alignItems: "center", gap: 24, color: LC.white }}>
        <div style={{ width: 88, height: 88, borderRadius: 26, background: LC.green, display: "flex", alignItems: "center", justifyContent: "center", flexShrink: 0 }}><IconChair size={52} color={LC.ink} /></div>
        <div>
          <div style={{ fontSize: 12, fontWeight: 800, letterSpacing: "0.18em", color: "rgba(255,255,255,0.5)" }}> LE MODÈLE </div>
          <div style={{ marginTop: 6, fontSize: 38, fontWeight: 800, letterSpacing: "-0.035em", lineHeight: 1 }}> ACHÈTE 1 FOIS.<br /><span style={{ color: LC.green }}>LOUE AUTANT QUE TU VEUX.</span></div>
        </div>
      </div>
    </LCReveal>
  </AbsoluteFill>
);
