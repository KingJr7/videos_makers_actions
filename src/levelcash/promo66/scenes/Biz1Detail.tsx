import React from "react";
import { AbsoluteFill } from "remotion";
import { LC, LC_FONT } from "../../theme";
import { LCMask, LCReveal } from "../../components/Motion";
import { IconCalendar, IconChair } from "../../components/Icons";
import { LcLabel } from "../../components/Ui";

export const SceneBiz1Detail: React.FC<{ from: number }> = ({ from }) => (
  <AbsoluteFill style={{ fontFamily: LC_FONT }}>
    <div style={{ position: "absolute", right: -6, top: 140, fontSize: 300, lineHeight: 0.8, fontWeight: 800, letterSpacing: "-0.09em", color: LC.green, opacity: 0.06 }}>01</div>
    <div style={{ position: "absolute", top: 218, left: 80 }}><LcLabel at={from + 0.05} tone="green">LE BESOIN</LcLabel></div>
    <div style={{ position: "absolute", top: 300, left: 78, width: 930 }}>
      <LCMask at={from + 0.35}><div style={{ fontSize: 88, fontWeight: 800, lineHeight: 0.95, letterSpacing: "-0.055em", color: LC.ink }}>RIDICULE ?</div></LCMask>
      <LCMask at={from + 1.55}><div style={{ marginTop: 8, display: "inline-block", background: LC.green, color: LC.ink, borderRadius: 20, padding: "2px 22px 10px", fontSize: 72, fontWeight: 800, lineHeight: 0.98, letterSpacing: "-0.04em", boxShadow: "0 20px 44px rgba(92,200,100,0.22)" }}>MAIS INDISPENSABLE</div></LCMask>
    </div>
    <LCReveal at={from + 3.2} fromY={24} fromScale={0.98} style={{ position: "absolute", top: 550, left: 70, width: 940 }}>
      <div style={{ boxSizing: "border-box", borderRadius: 30, background: "linear-gradient(145deg, #06060F, #0E1119)", boxShadow: "0 32px 72px rgba(6,6,15,0.22)", padding: "24px 30px", color: LC.white, display: "flex", alignItems: "center", gap: 18 }}>
        <div style={{ width: 58, height: 58, borderRadius: 16, background: LC.green, display: "flex", alignItems: "center", justifyContent: "center", flexShrink: 0 }}><IconChair size={30} color={LC.ink} /></div>
        <div style={{ flex: 1 }}>
          <div style={{ fontSize: 11, fontWeight: 800, letterSpacing: "0.18em", color: "rgba(255,255,255,0.5)" }}>DANS TOUS LES QUARTIERS</div>
          <div style={{ marginTop: 4, fontSize: 30, fontWeight: 800, letterSpacing: "-0.03em", lineHeight: 1.05 }}>Toujours besoin de <span style={{ color: LC.green }}>chaises en plastique.</span></div>
        </div>
      </div>
    </LCReveal>
    <div style={{ position: "absolute", top: 730, left: 70, width: 940, display: "flex", flexDirection: "column", gap: 12 }}>
      <LCReveal at={from + 6.2} fromX={30} fromY={8} fromScale={0.98}>
        <div style={{ display: "flex", alignItems: "center", gap: 16, borderRadius: 22, background: "rgba(255,255,255,0.94)", border: "1px solid rgba(6,6,15,0.08)", boxShadow: "0 18px 44px rgba(6,6,15,0.07)", padding: "13px 22px" }}>
          <div style={{ width: 46, height: 46, borderRadius: 13, background: LC.greenSoft, display: "flex", alignItems: "center", justifyContent: "center", flexShrink: 0 }}><IconCalendar size={24} color={LC.greenDark} /></div>
          <div style={{ fontSize: 28, fontWeight: 800, letterSpacing: "-0.03em", color: LC.ink }}>Anniversaires</div>
        </div>
      </LCReveal>
      <LCReveal at={from + 7.15} fromX={30} fromY={8} fromScale={0.98}>
        <div style={{ display: "flex", alignItems: "center", gap: 16, borderRadius: 22, background: "rgba(255,255,255,0.94)", border: "1px solid rgba(6,6,15,0.08)", boxShadow: "0 18px 44px rgba(6,6,15,0.07)", padding: "13px 22px" }}>
          <div style={{ width: 46, height: 46, borderRadius: 13, background: LC.greenSoft, display: "flex", alignItems: "center", justifyContent: "center", flexShrink: 0 }}><IconCalendar size={24} color={LC.greenDark} /></div>
          <div style={{ fontSize: 28, fontWeight: 800, letterSpacing: "-0.03em", color: LC.ink }}>Mariages</div>
        </div>
      </LCReveal>
    </div>
  </AbsoluteFill>
);
