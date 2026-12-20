import React from "react";
import { AbsoluteFill } from "remotion";
import { LC, LC_FONT } from "../../theme";
import { LCCounter, LCMask, LCReveal } from "../../components/Motion";
import { IconComment, IconCheck, IconCash, IconWallet } from "../../components/Icons";
import { LcLabel } from "../../components/Ui";

export const SceneReveal: React.FC<{ from: number }> = ({ from }) => (
  <AbsoluteFill style={{ fontFamily: LC_FONT }}>
    <div style={{ position: "absolute", right: -20, top: 140, fontSize: 300, lineHeight: 0.8, fontWeight: 800, letterSpacing: "-0.09em", color: LC.green, opacity: 0.07 }}> &amp; </div>
    <div style={{ position: "absolute", top: 218, left: 80 }}><LcLabel at={from + 0.1} tone="green"> CE BUSINESS, C&apos;EST </LcLabel></div>
    <div style={{ position: "absolute", top: 296, left: 78, width: 930 }}>
      <LCMask at={from + 1.0}><div style={{ display: "inline-block", background: LC.green, color: LC.ink, borderRadius: 22, padding: "4px 22px 12px", fontSize: 96, fontWeight: 800, lineHeight: 0.92, letterSpacing: "-0.05em", boxShadow: "0 22px 48px rgba(92,200,100,0.24)" }}> LEVELCASH </div></LCMask>
      <LCReveal at={from + 2.2} fromY={14}><div style={{ marginTop: 12, fontSize: 32, fontWeight: 700, letterSpacing: "-0.02em", color: LC.muted }}> Plateforme de <span style={{ fontWeight: 800, color: LC.ink }}>marketing d&apos;affiliation</span></div></LCReveal>
    </div>

    <div style={{ position: "absolute", top: 540, left: 70, width: 940, display: "flex", flexDirection: "column", gap: 14 }}>
      <LCReveal at={from + 4.0} fromY={22} fromScale={0.98}>
        <div style={{ display: "flex", alignItems: "center", gap: 18, borderRadius: 24, background: "rgba(255,255,255,0.94)", border: "1px solid rgba(6,6,15,0.09)", boxShadow: LC.shadowSoft, padding: "18px 24px" }}>
          <div style={{ width: 54, height: 54, borderRadius: 15, background: LC.greenSoft, display: "flex", alignItems: "center", justifyContent: "center", flexShrink: 0 }}><IconComment size={28} color={LC.greenDark} /></div>
          <div style={{ fontSize: 27, fontWeight: 700, letterSpacing: "-0.02em", color: LC.ink }}> Ton réseau de contacts <span style={{ fontWeight: 800, color: LC.greenDark }}>WhatsApp</span></div>
        </div>
      </LCReveal>
      <LCReveal at={from + 6.6} fromY={22} fromScale={0.98}>
        <div style={{ display: "flex", alignItems: "center", gap: 18, borderRadius: 24, background: "rgba(255,255,255,0.94)", border: "1px solid rgba(6,6,15,0.09)", boxShadow: LC.shadowSoft, padding: "18px 24px" }}>
          <div style={{ width: 54, height: 54, borderRadius: 15, background: LC.greenSoft, display: "flex", alignItems: "center", justifyContent: "center", flexShrink: 0 }}><IconWallet size={28} color={LC.greenDark} /></div>
          <div style={{ fontSize: 27, fontWeight: 700, letterSpacing: "-0.02em", color: LC.ink }}> Gagne en ligne, <span style={{ fontWeight: 800, color: LC.greenDark }}>partout en Afrique</span></div>
        </div>
      </LCReveal>
    </div>

    <LCReveal at={from + 8.5} fromY={26} fromScale={0.97} style={{ position: "absolute", top: 790, left: 70, width: 940 }}>
      <div style={{ boxSizing: "border-box", borderRadius: 34, background: "linear-gradient(145deg, #06060F, #0E1119)", boxShadow: "0 38px 84px rgba(6,6,15,0.22)", padding: "26px 36px", color: LC.white, display: "flex", alignItems: "center", justifyContent: "space-between" }}>
        <div>
          <div style={{ fontSize: 12, fontWeight: 800, letterSpacing: "0.18em", color: "rgba(255,255,255,0.5)" }}> JUSQU&apos;À </div>
          <div style={{ marginTop: 6, display: "flex", alignItems: "baseline", gap: 10 }}>
            <LCCounter at={from + 8.6} duration={1.0} to={5000} style={{ fontSize: 76, fontWeight: 800, lineHeight: 0.9, letterSpacing: "-0.05em", color: LC.white }} />
            <span style={{ fontSize: 28, fontWeight: 800, color: LC.green }}> FCFA / JOUR </span>
          </div>
        </div>
        <IconCash size={46} color={LC.green} />
      </div>
    </LCReveal>
  </AbsoluteFill>
);
