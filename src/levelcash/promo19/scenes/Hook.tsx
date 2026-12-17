import React from "react";
import { AbsoluteFill } from "remotion";
import { LC, LC_FONT } from "../../theme";
import { LCCounter, LCMask, LCReveal } from "../../components/Motion";
import { IconPhone, IconCheck } from "../../components/Icons";
import { LcLabel } from "../../components/Ui";

const Chip: React.FC<{ children: React.ReactNode }> = ({ children }) => (
  <div
    style={{
      display: "inline-flex",
      alignItems: "center",
      gap: 8,
      padding: "10px 16px",
      borderRadius: 100,
      background: "rgba(255,255,255,0.92)",
      border: "1px solid rgba(6,6,15,0.09)",
      boxShadow: LC.shadowSoft,
      fontSize: 20,
      fontWeight: 800,
      letterSpacing: "-0.02em",
      color: LC.ink,
    }}
  >
    <IconCheck size={18} color={LC.greenDark} />
    {children}
  </div>
);

export const SceneHook: React.FC<{ from: number }> = ({ from }) => (
  <AbsoluteFill style={{ fontFamily: LC_FONT }}>
    <div style={{ position: "absolute", right: -18, top: 150, fontSize: 300, lineHeight: 0.8, fontWeight: 800, letterSpacing: "-0.09em", color: LC.green, opacity: 0.07 }}> 5000 </div>
    <div style={{ position: "absolute", top: 218, left: 80 }}><LcLabel at={from + 0.1} tone="green"> SI TU AS 2000 FCFA </LcLabel></div>
    <div style={{ position: "absolute", top: 300, left: 78, width: 930 }}>
      <LCMask at={from + 0.2}><div style={{ fontSize: 78, fontWeight: 800, lineHeight: 0.98, letterSpacing: "-0.05em", color: LC.ink }}> 2000 FCFA </div></LCMask>
      <LCMask at={from + 2.3}><div style={{ marginTop: 6, display: "inline-block", background: LC.green, color: LC.ink, borderRadius: 20, padding: "2px 18px 9px", fontSize: 54, fontWeight: 800, lineHeight: 0.98, letterSpacing: "-0.04em", boxShadow: "0 20px 44px rgba(92,200,100,0.22)" }}> NE LES DÉPENSE PAS. </div></LCMask>
    </div>

    <LCReveal at={from + 4.9} fromY={30} fromScale={0.97} style={{ position: "absolute", top: 540, left: 70, width: 940 }}>
      <div style={{ boxSizing: "border-box", borderRadius: 38, background: "linear-gradient(145deg, #06060F, #0E1119)", boxShadow: "0 42px 90px rgba(6,6,15,0.24)", padding: "36px 44px", color: LC.white }}>
        <div style={{ fontSize: 12, fontWeight: 800, letterSpacing: "0.18em", color: "rgba(255,255,255,0.5)" }}> IL PEUT TE RAPPORTER </div>
        <div style={{ marginTop: 10, display: "flex", alignItems: "baseline", gap: 14 }}>
          <LCCounter at={from + 5.1} duration={1.2} to={5000} style={{ fontSize: 112, fontWeight: 800, lineHeight: 0.9, letterSpacing: "-0.06em", color: LC.white }} />
          <span style={{ fontSize: 40, fontWeight: 800, letterSpacing: "-0.03em", color: LC.green }}> /JOUR </span>
        </div>
        <div style={{ marginTop: 14, display: "flex", alignItems: "center", gap: 12 }}>
          <div style={{ width: 40, height: 40, borderRadius: 12, background: LC.green, display: "flex", alignItems: "center", justifyContent: "center" }}><IconPhone size={22} color={LC.ink} /></div>
          <span style={{ fontSize: 24, fontWeight: 600, color: "rgba(255,255,255,0.72)" }}> depuis ton téléphone </span>
        </div>
      </div>
    </LCReveal>

    <LCReveal at={from + 8.0} fromY={20} fromScale={0.98} style={{ position: "absolute", top: 900, left: 78, width: 930 }}>
      <div style={{ display: "flex", flexWrap: "wrap", gap: 12 }}>
        <Chip> SANS STOCK </Chip>
        <Chip> SANS PRODUIT </Chip>
        <Chip> SANS BOUTIQUE </Chip>
      </div>
    </LCReveal>
    <LCReveal at={from + 10.3} fromY={16} fromScale={0.98} style={{ position: "absolute", top: 1010, left: 78 }}>
      <div style={{ fontSize: 26, fontWeight: 600, color: LC.muted }}>
        Tout ça grâce au <span style={{ fontWeight: 800, color: LC.greenDark }}>marketing d&apos;affiliation.</span>
      </div>
    </LCReveal>
  </AbsoluteFill>
);
