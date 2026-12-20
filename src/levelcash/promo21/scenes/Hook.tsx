import React from "react";
import { AbsoluteFill } from "remotion";
import { LC, LC_FONT } from "../../theme";
import { LCMask, LCReveal } from "../../components/Motion";
import { IconCheck } from "../../components/Icons";
import { LcLabel } from "../../components/Ui";

const Chip: React.FC<{ children: React.ReactNode }> = ({ children }) => (
  <div style={{ display: "inline-flex", alignItems: "center", gap: 8, padding: "10px 16px", borderRadius: 100, background: "rgba(255,255,255,0.92)", border: "1px solid rgba(6,6,15,0.09)", boxShadow: LC.shadowSoft, fontSize: 20, fontWeight: 800, letterSpacing: "-0.02em", color: LC.ink }}>
    <IconCheck size={17} color={LC.greenDark} />
    {children}
  </div>
);

export const SceneHook: React.FC<{ from: number }> = ({ from }) => (
  <AbsoluteFill style={{ fontFamily: LC_FONT }}>
    <div style={{ position: "absolute", right: -18, top: 150, fontSize: 300, lineHeight: 0.8, fontWeight: 800, letterSpacing: "-0.09em", color: LC.green, opacity: 0.07 }}> ? </div>
    <div style={{ position: "absolute", top: 218, left: 80 }}><LcLabel at={from + 0.1} tone="green"> UN BUSINESS DONT PERSONNE PARLE </LcLabel></div>
    <div style={{ position: "absolute", top: 300, left: 78, width: 930 }}>
      <LCMask at={from + 0.2}><div style={{ fontSize: 62, fontWeight: 800, lineHeight: 0.98, letterSpacing: "-0.045em", color: LC.ink }}> UN BUSINESS </div></LCMask>
      <LCMask at={from + 0.5}><div style={{ marginTop: 2, fontSize: 50, fontWeight: 800, lineHeight: 0.98, letterSpacing: "-0.04em", color: LC.ink }}> DONT PERSONNE NE PARLE </div></LCMask>
      <LCMask at={from + 2.1}><div style={{ marginTop: 8, display: "inline-block", background: LC.green, color: LC.ink, borderRadius: 20, padding: "2px 18px 9px", fontSize: 54, fontWeight: 800, lineHeight: 0.98, letterSpacing: "-0.04em", boxShadow: "0 20px 44px rgba(92,200,100,0.22)" }}> LANCE-LE AVEC 2000 FCFA </div></LCMask>
    </div>

    <LCReveal at={from + 3.9} fromY={20} fromScale={0.98} style={{ position: "absolute", top: 520, left: 78, width: 930 }}>
      <div style={{ display: "flex", flexWrap: "wrap", gap: 12 }}>
        <Chip> SANS STOCK </Chip>
        <Chip> SANS PRODUIT </Chip>
        <Chip> SANS BOUTIQUE </Chip>
      </div>
    </LCReveal>

    <LCReveal at={from + 6.2} fromY={18} fromScale={0.98} style={{ position: "absolute", top: 620, left: 78, width: 930 }}>
      <div style={{ display: "flex", alignItems: "center", gap: 14, fontSize: 27, fontWeight: 600, color: LC.muted }}>
        <span style={{ width: 10, height: 10, borderRadius: 50, background: LC.green, display: "inline-block" }} />
        depuis ton téléphone, <span style={{ fontWeight: 800, color: LC.ink }}>sans bouger de chez toi.</span>
      </div>
    </LCReveal>

    <LCReveal at={from + 8.3} fromY={26} fromScale={0.97} style={{ position: "absolute", top: 740, left: 70, width: 940 }}>
      <div style={{ boxSizing: "border-box", borderRadius: 34, background: "linear-gradient(145deg, #06060F, #0E1119)", boxShadow: "0 38px 84px rgba(6,6,15,0.22)", padding: "30px 38px", color: LC.white, display: "flex", alignItems: "center", gap: 20 }}>
        <div style={{ width: 74, height: 74, borderRadius: 22, background: LC.green, display: "flex", alignItems: "center", justifyContent: "center", fontSize: 38, fontWeight: 800, color: LC.ink, flexShrink: 0 }}> ! </div>
        <div>
          <div style={{ fontSize: 12, fontWeight: 800, letterSpacing: "0.18em", color: "rgba(255,255,255,0.5)" }}> NE PARTEZ PAS </div>
          <div style={{ marginTop: 4, fontSize: 34, fontWeight: 800, letterSpacing: "-0.035em", lineHeight: 1.05 }}> Reste jusqu&apos;à la fin pour<br /><span style={{ color: LC.green }}>comprendre le business.</span></div>
        </div>
      </div>
    </LCReveal>
  </AbsoluteFill>
);
