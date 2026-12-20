import React from "react";
import { AbsoluteFill } from "remotion";
import { LC, LC_FONT } from "../../theme";
import { LCMask, LCReveal } from "../../components/Motion";
import { IconComment, IconCheck, IconWallet } from "../../components/Icons";
import { LcLabel } from "../../components/Ui";

export const SceneReveal: React.FC<{ from: number }> = ({ from }) => (
  <AbsoluteFill style={{ fontFamily: LC_FONT }}>
    <div style={{ position: "absolute", right: -20, top: 150, fontSize: 300, lineHeight: 0.8, fontWeight: 800, letterSpacing: "-0.09em", color: LC.green, opacity: 0.07 }}> &amp; </div>
    <div style={{ position: "absolute", top: 218, left: 80 }}><LcLabel at={from + 0.1} tone="green"> LE BUSINESS QUI PERMET ÇA </LcLabel></div>
    <div style={{ position: "absolute", top: 300, left: 78, width: 930 }}>
      <LCMask at={from + 1.6}><div style={{ fontSize: 64, fontWeight: 800, lineHeight: 0.98, letterSpacing: "-0.045em", color: LC.ink }}> LE MARKETING </div></LCMask>
      <LCMask at={from + 1.8}><div style={{ marginTop: 4, display: "inline-block", background: LC.green, color: LC.ink, borderRadius: 20, padding: "2px 18px 9px", fontSize: 72, fontWeight: 800, lineHeight: 0.96, letterSpacing: "-0.045em", boxShadow: "0 20px 44px rgba(92,200,100,0.22)" }}> D&apos;AFFILIATION </div></LCMask>
    </div>

    <LCReveal at={from + 3.4} fromY={26} fromScale={0.97} style={{ position: "absolute", top: 540, left: 70, width: 940 }}>
      <div style={{ boxSizing: "border-box", borderRadius: 34, background: "linear-gradient(145deg, #06060F, #0E1119)", boxShadow: "0 38px 84px rgba(6,6,15,0.22)", padding: "28px 38px", color: LC.white, display: "flex", alignItems: "center", gap: 22 }}>
        <div style={{ width: 82, height: 82, borderRadius: 24, background: LC.green, display: "flex", alignItems: "center", justifyContent: "center", flexShrink: 0 }}><IconCheck size={44} color={LC.ink} /></div>
        <div>
          <div style={{ fontSize: 12, fontWeight: 800, letterSpacing: "0.18em", color: "rgba(255,255,255,0.5)" }}> GRÂCE À LA PLATEFORME </div>
          <div style={{ marginTop: 6, fontSize: 46, fontWeight: 800, letterSpacing: "-0.04em", lineHeight: 1 }}> LevelCash </div>
        </div>
      </div>
    </LCReveal>

    <div style={{ position: "absolute", top: 830, left: 78, width: 930, display: "flex", flexDirection: "column", gap: 16 }}>
      <LCReveal at={from + 6.6} fromX={-24} fromY={6}>
        <div style={{ display: "flex", alignItems: "center", gap: 14, fontSize: 29, fontWeight: 700, color: LC.ink }}>
          <div style={{ width: 38, height: 38, borderRadius: 12, background: LC.greenSoft, display: "flex", alignItems: "center", justifyContent: "center" }}><IconComment size={20} color={LC.greenDark} /></div>
          Ton réseau de contacts <span style={{ fontWeight: 800 }}>WhatsApp</span>
        </div>
      </LCReveal>
      <LCReveal at={from + 7.6} fromX={-24} fromY={6}>
        <div style={{ display: "flex", alignItems: "center", gap: 14, fontSize: 29, fontWeight: 700, color: LC.ink }}>
          <div style={{ width: 38, height: 38, borderRadius: 12, background: LC.greenSoft, display: "flex", alignItems: "center", justifyContent: "center" }}><IconWallet size={20} color={LC.greenDark} /></div>
          pour <span style={{ fontWeight: 800, color: LC.greenDark }}>te faire de l&apos;argent.</span>
        </div>
      </LCReveal>
    </div>
  </AbsoluteFill>
);
