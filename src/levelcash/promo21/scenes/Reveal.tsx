import React from "react";
import { AbsoluteFill } from "remotion";
import { LC, LC_FONT } from "../../theme";
import { LCMask, LCReveal } from "../../components/Motion";
import { IconComment, IconWallet, IconCheck } from "../../components/Icons";
import { LcLabel } from "../../components/Ui";

export const SceneReveal: React.FC<{ from: number }> = ({ from }) => (
  <AbsoluteFill style={{ fontFamily: LC_FONT }}>
    <div style={{ position: "absolute", right: -20, top: 150, fontSize: 300, lineHeight: 0.8, fontWeight: 800, letterSpacing: "-0.09em", color: LC.green, opacity: 0.07 }}> &amp; </div>
    <div style={{ position: "absolute", top: 218, left: 80 }}><LcLabel at={from + 0.1} tone="green"> CE BUSINESS MIRACULEUX </LcLabel></div>
    <div style={{ position: "absolute", top: 300, left: 78, width: 930 }}>
      <LCMask at={from + 1.9}><div style={{ fontSize: 66, fontWeight: 800, lineHeight: 0.98, letterSpacing: "-0.045em", color: LC.ink }}> C&apos;EST LE </div></LCMask>
      <LCMask at={from + 2.1}><div style={{ marginTop: 2, display: "inline-block", background: LC.green, color: LC.ink, borderRadius: 20, padding: "2px 18px 9px", fontSize: 72, fontWeight: 800, lineHeight: 0.96, letterSpacing: "-0.045em", boxShadow: "0 20px 44px rgba(92,200,100,0.22)" }}> MARKETING </div></LCMask>
      <LCMask at={from + 2.5}><div style={{ marginTop: 4, fontSize: 58, fontWeight: 800, lineHeight: 0.98, letterSpacing: "-0.04em", color: LC.ink }}> D&apos;AFFILIATION </div></LCMask>
    </div>

    <LCReveal at={from + 4.2} fromY={26} fromScale={0.97} style={{ position: "absolute", top: 580, left: 70, width: 940 }}>
      <div style={{ boxSizing: "border-box", borderRadius: 34, background: "linear-gradient(145deg, #06060F, #0E1119)", boxShadow: "0 38px 84px rgba(6,6,15,0.22)", padding: "30px 38px", color: LC.white, display: "flex", alignItems: "center", gap: 22 }}>
        <div style={{ width: 84, height: 84, borderRadius: 26, background: LC.green, display: "flex", alignItems: "center", justifyContent: "center", flexShrink: 0 }}><IconComment size={44} color={LC.ink} /></div>
        <div>
          <div style={{ fontSize: 12, fontWeight: 800, letterSpacing: "0.18em", color: "rgba(255,255,255,0.5)" }}> LE PRINCIPE </div>
          <div style={{ marginTop: 6, fontSize: 34, fontWeight: 800, letterSpacing: "-0.035em", lineHeight: 1.05 }}> TU UTILISES TON <span style={{ color: LC.green }}>RÉSEAU DE CONTACTS</span></div>
        </div>
      </div>
    </LCReveal>

    <div style={{ position: "absolute", top: 830, left: 78, width: 930, display: "flex", flexDirection: "column", gap: 16 }}>
      <LCReveal at={from + 5.2} fromX={-24} fromY={6}>
        <div style={{ display: "flex", alignItems: "center", gap: 14, fontSize: 29, fontWeight: 700, color: LC.ink }}>
          <div style={{ width: 38, height: 38, borderRadius: 12, background: LC.greenSoft, display: "flex", alignItems: "center", justifyContent: "center" }}><IconCheck size={20} color={LC.greenDark} /></div>
          Comme <span style={{ fontWeight: 800 }}>WhatsApp</span>
        </div>
      </LCReveal>
      <LCReveal at={from + 6.2} fromX={-24} fromY={6}>
        <div style={{ display: "flex", alignItems: "center", gap: 14, fontSize: 29, fontWeight: 700, color: LC.ink }}>
          <div style={{ width: 38, height: 38, borderRadius: 12, background: LC.greenSoft, display: "flex", alignItems: "center", justifyContent: "center" }}><IconWallet size={20} color={LC.greenDark} /></div>
          pour <span style={{ fontWeight: 800, color: LC.greenDark }}>gagner de l&apos;argent.</span>
        </div>
      </LCReveal>
    </div>
  </AbsoluteFill>
);
