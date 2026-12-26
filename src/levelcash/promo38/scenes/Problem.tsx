import React from "react";
import { AbsoluteFill } from "remotion";
import { LC, LC_FONT } from "../../theme";
import { LCMask, LCReveal } from "../../components/Motion";
import { IconSearch, IconBolt, IconCash, IconComment } from "../../components/Icons";
import { LcLabel } from "../../components/Ui";

export const SceneProblem: React.FC<{ from: number }> = ({ from }) => (
  <AbsoluteFill style={{ fontFamily: LC_FONT }}>
    <div style={{ position: "absolute", right: -10, top: 160, fontSize: 300, lineHeight: 0.8, fontWeight: 800, letterSpacing: "-0.09em", color: LC.green, opacity: 0.05 }}> ! </div>
    <div style={{ position: "absolute", top: 218, left: 80 }}><LcLabel at={from + 0.05} tone="green"> SUR INTERNET </LcLabel></div>
    <div style={{ position: "absolute", top: 300, left: 78, width: 930 }}>
      <LCMask at={from + 0.3}><div style={{ fontSize: 78, fontWeight: 800, lineHeight: 0.95, letterSpacing: "-0.05em", color: LC.ink }}> PROMESSES </div></LCMask>
      <LCMask at={from + 0.45}><div style={{ marginTop: 6, display: "inline-block", background: LC.green, color: LC.ink, borderRadius: 20, padding: "2px 18px 9px", fontSize: 66, fontWeight: 800, lineHeight: 0.96, letterSpacing: "-0.04em", boxShadow: "0 20px 44px rgba(92,200,100,0.22)" }}> INCROYABLES </div></LCMask>
    </div>

    <div style={{ position: "absolute", top: 500, left: 70, width: 940, display: "flex", flexDirection: "column", gap: 12 }}>
      <LCReveal at={from + 2.2} fromX={40} fromY={10} fromScale={0.98}>
        <div style={{ display: "flex", alignItems: "center", gap: 16, borderRadius: 22, background: "rgba(255,255,255,0.94)", border: "1px solid rgba(6,6,15,0.08)", boxShadow: "0 18px 44px rgba(6,6,15,0.07)", padding: "16px 24px" }}>
          <div style={{ width: 50, height: 50, borderRadius: 14, background: LC.greenSoft, display: "flex", alignItems: "center", justifyContent: "center", flexShrink: 0 }}><IconSearch size={26} color={LC.greenDark} /></div>
          <div style={{ fontSize: 29, fontWeight: 700, letterSpacing: "-0.02em", color: LC.ink }}> Des <span style={{ fontWeight: 800 }}>applications mystérieuses</span></div>
        </div>
      </LCReveal>
      <LCReveal at={from + 4.1} fromX={40} fromY={10} fromScale={0.98}>
        <div style={{ display: "flex", alignItems: "center", gap: 16, borderRadius: 22, background: "rgba(255,255,255,0.94)", border: "1px solid rgba(6,6,15,0.08)", boxShadow: "0 18px 44px rgba(6,6,15,0.07)", padding: "16px 24px" }}>
          <div style={{ width: 50, height: 50, borderRadius: 14, background: LC.greenSoft, display: "flex", alignItems: "center", justifyContent: "center", flexShrink: 0 }}><IconCash size={26} color={LC.greenDark} /></div>
          <div style={{ fontSize: 29, fontWeight: 700, letterSpacing: "-0.02em", color: LC.ink }}> Des <span style={{ fontWeight: 800 }}>milliers de francs chaque jour</span></div>
        </div>
      </LCReveal>
    </div>

    <LCReveal at={from + 9.0} fromY={24} fromScale={0.97} style={{ position: "absolute", top: 710, left: 70, width: 940 }}>
      <div style={{ boxSizing: "border-box", borderRadius: 30, background: "linear-gradient(145deg, #06060F, #0E1119)", boxShadow: "0 32px 72px rgba(6,6,15,0.22)", padding: "24px 30px", color: LC.white, display: "flex", alignItems: "center", gap: 18 }}>
        <div style={{ width: 56, height: 56, borderRadius: 16, background: LC.green, display: "flex", alignItems: "center", justifyContent: "center", flexShrink: 0 }}><IconComment size={30} color={LC.ink} /></div>
        <div style={{ flex: 1, fontSize: 29, fontWeight: 800, letterSpacing: "-0.03em", lineHeight: 1.08 }}> Comment savoir ce qui <span style={{ color: LC.green }}>existe réellement</span> ?</div>
      </div>
    </LCReveal>
  </AbsoluteFill>
);
