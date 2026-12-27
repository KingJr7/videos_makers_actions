import React from "react";
import { AbsoluteFill } from "remotion";
import { LC, LC_FONT } from "../../theme";
import { LCMask, LCReveal } from "../../components/Motion";
import { IconStudent } from "../../components/Icons";
import { LcLabel } from "../../components/Ui";

export const SceneBiz2Detail: React.FC<{ from: number }> = ({ from }) => (
  <AbsoluteFill style={{ fontFamily: LC_FONT }}>
    <div style={{ position: "absolute", right: -6, top: 140, fontSize: 300, lineHeight: 0.8, fontWeight: 800, letterSpacing: "-0.09em", color: LC.green, opacity: 0.06 }}>02</div>
    <div style={{ position: "absolute", top: 218, left: 80 }}><LcLabel at={from + 0.05} tone="green">LE BESOIN</LcLabel></div>
    <div style={{ position: "absolute", top: 300, left: 78, width: 930 }}>
      <LCMask at={from + 0.35}><div style={{ fontSize: 92, fontWeight: 800, lineHeight: 0.95, letterSpacing: "-0.055em", color: LC.ink }}>NÉGLIGÉ</div></LCMask>
      <LCMask at={from + 1.15}><div style={{ marginTop: 8, display: "inline-block", background: LC.green, color: LC.ink, borderRadius: 20, padding: "2px 22px 10px", fontSize: 72, fontWeight: 800, lineHeight: 0.98, letterSpacing: "-0.04em", boxShadow: "0 20px 44px rgba(92,200,100,0.22)" }}>MAIS RENTABLE</div></LCMask>
    </div>
    <LCReveal at={from + 2.9} fromY={24} fromScale={0.98} style={{ position: "absolute", top: 560, left: 70, width: 940 }}>
      <div style={{ boxSizing: "border-box", borderRadius: 30, background: "linear-gradient(145deg, #06060F, #0E1119)", boxShadow: "0 32px 72px rgba(6,6,15,0.22)", padding: "24px 30px", color: LC.white, display: "flex", alignItems: "center", gap: 18 }}>
        <div style={{ width: 58, height: 58, borderRadius: 16, background: LC.green, display: "flex", alignItems: "center", justifyContent: "center", flexShrink: 0 }}><IconStudent size={30} color={LC.ink} /></div>
        <div style={{ flex: 1 }}>
          <div style={{ fontSize: 11, fontWeight: 800, letterSpacing: "0.18em", color: "rgba(255,255,255,0.5)" }}>SI TU ES BIEN SITUÉ</div>
          <div style={{ marginTop: 4, fontSize: 30, fontWeight: 800, letterSpacing: "-0.03em", lineHeight: 1.05 }}>Proche d&apos;une <span style={{ color: LC.green }}>école</span>, par exemple.</div>
        </div>
      </div>
    </LCReveal>
  </AbsoluteFill>
);
