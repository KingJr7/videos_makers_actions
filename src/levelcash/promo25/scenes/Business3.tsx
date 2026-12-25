import React from "react";
import { AbsoluteFill } from "remotion";
import { LC, LC_FONT } from "../../theme";
import { LCMask, LCReveal } from "../../components/Motion";
import { IconPhone, IconCash } from "../../components/Icons";
import { LcLabel } from "../../components/Ui";

export const SceneBusiness3: React.FC<{ from: number }> = ({ from }) => (
  <AbsoluteFill style={{ fontFamily: LC_FONT }}>
    <div style={{ position: "absolute", right: -10, top: 160, fontSize: 300, lineHeight: 0.8, fontWeight: 800, letterSpacing: "-0.09em", color: LC.green, opacity: 0.07 }}> 3 </div>
    <div style={{ position: "absolute", top: 218, left: 80 }}><LcLabel at={from + 0.05} tone="green"> BUSINESS N°3 </LcLabel></div>
    <div style={{ position: "absolute", top: 300, left: 78, width: 930 }}>
      <LCMask at={from + 0.15}><div style={{ fontSize: 96, fontWeight: 800, lineHeight: 0.94, letterSpacing: "-0.05em", color: LC.ink }}> MARKETING </div></LCMask>
      <LCMask at={from + 0.3}><div style={{ marginTop: 6, display: "inline-block", background: LC.green, color: LC.ink, borderRadius: 20, padding: "2px 18px 9px", fontSize: 62, fontWeight: 800, lineHeight: 0.98, letterSpacing: "-0.04em", boxShadow: "0 20px 44px rgba(92,200,100,0.22)" }}> D&apos;AFFILIATION </div></LCMask>
    </div>

    <LCReveal at={from + 0.5} fromY={20} fromScale={0.98} style={{ position: "absolute", top: 530, left: 70, width: 940 }}>
      <div style={{ display: "flex", gap: 12 }}>
        {["2000 FCFA", "TON TÉLÉPHONE"].map((x, i) => (
          <div key={x} style={{ display: "inline-flex", alignItems: "center", gap: 9, padding: "12px 22px", borderRadius: 100, background: "rgba(255,255,255,0.94)", border: "1px solid rgba(6,6,15,0.09)", boxShadow: LC.shadowSoft, fontSize: 24, fontWeight: 800, letterSpacing: "-0.02em", color: LC.ink }}>
            {i === 0 ? <IconCash size={22} color={LC.greenDark} /> : <IconPhone size={22} color={LC.greenDark} />}
            {x}
          </div>
        ))}
      </div>
    </LCReveal>

    <LCReveal at={from + 3.9} fromY={26} fromScale={0.97} style={{ position: "absolute", top: 640, left: 70, width: 940 }}>
      <div style={{ boxSizing: "border-box", borderRadius: 34, background: "linear-gradient(145deg, #06060F, #0E1119)", boxShadow: "0 38px 84px rgba(6,6,15,0.22)", padding: "30px 36px", color: LC.white, display: "flex", alignItems: "center", gap: 20 }}>
        <div style={{ width: 68, height: 68, borderRadius: 20, background: LC.green, display: "flex", alignItems: "center", justifyContent: "center", flexShrink: 0 }}><IconCash size={36} color={LC.ink} /></div>
        <div style={{ flex: 1 }}>
          <div style={{ fontSize: 11, fontWeight: 800, letterSpacing: "0.18em", color: "rgba(255,255,255,0.5)" }}> VIA LA PLATEFORME </div>
          <div style={{ marginTop: 4, fontSize: 46, fontWeight: 800, letterSpacing: "-0.04em", color: LC.green }}> LevelCash </div>
        </div>
      </div>
    </LCReveal>
  </AbsoluteFill>
);
