import React from "react";
import { AbsoluteFill } from "remotion";
import { LC, LC_FONT } from "../../theme";
import { LCMask, LCReveal } from "../../components/Motion";
import { IconCalendar, IconMonitor, IconPhone } from "../../components/Icons";
import { LcLabel } from "../../components/Ui";

const EVENTS = [
  { label: "MARIAGES", at: 1.9 },
  { label: "DOTS", at: 2.95 },
  { label: "ANNIVERSAIRES", at: 3.6 },
  { label: "BAPTÊMES", at: 4.4 },
];

export const SceneBiz1Demand: React.FC<{ from: number }> = ({ from }) => (
  <AbsoluteFill style={{ fontFamily: LC_FONT }}>
    <div style={{ position: "absolute", right: -90, top: 150, fontSize: 250, lineHeight: 0.8, fontWeight: 800, letterSpacing: "-0.08em", color: LC.green, opacity: 0.055 }}> FILME </div>
    <div style={{ position: "absolute", top: 218, left: 80 }}><LcLabel at={from + 0.15} tone="green"> LA DEMANDE </LcLabel></div>
    <div style={{ position: "absolute", top: 300, left: 78, width: 930 }}>
      <LCMask at={from + 0.3}><div style={{ fontSize: 94, fontWeight: 800, lineHeight: 0.95, letterSpacing: "-0.055em", color: LC.ink }}> TOUT LE MONDE </div></LCMask>
      <LCMask at={from + 1.4}><div style={{ marginTop: 8, display: "inline-block", background: LC.green, color: LC.ink, borderRadius: 20, padding: "2px 22px 10px", fontSize: 82, fontWeight: 800, lineHeight: 0.98, letterSpacing: "-0.04em", boxShadow: "0 20px 44px rgba(92,200,100,0.22)" }}> FILME </div></LCMask>
    </div>

    <div style={{ position: "absolute", top: 522, left: 70, width: 940, display: "flex", flexWrap: "wrap", gap: 12 }}>
      {EVENTS.map((e) => (
        <LCReveal key={e.label} at={from + e.at} fromX={30} fromY={8} fromScale={0.98} style={{ width: 464 }}>
          <div style={{ display: "flex", alignItems: "center", gap: 14, borderRadius: 20, background: "rgba(255,255,255,0.94)", border: "1px solid rgba(6,6,15,0.08)", boxShadow: "0 16px 40px rgba(6,6,15,0.07)", padding: "12px 20px" }}>
            <div style={{ width: 44, height: 44, borderRadius: 12, background: LC.greenSoft, display: "flex", alignItems: "center", justifyContent: "center", flexShrink: 0 }}><IconCalendar size={24} color={LC.greenDark} /></div>
            <div style={{ fontSize: 28, fontWeight: 800, letterSpacing: "-0.02em", color: LC.ink }}> {e.label} </div>
          </div>
        </LCReveal>
      ))}
    </div>

    <LCReveal at={from + 5.2} fromY={14} fromScale={0.98} style={{ position: "absolute", top: 690, left: 78 }}>
      <div style={{ display: "flex", alignItems: "center", gap: 12, fontSize: 28, fontWeight: 700, color: LC.muted }}>
        <IconPhone size={28} color={LC.greenDark} />
        <span> &hellip; avec son <span style={{ color: LC.ink, fontWeight: 800 }}>téléphone</span>.</span>
      </div>
    </LCReveal>

    <LCReveal at={from + 6.1} fromY={24} fromScale={0.98} style={{ position: "absolute", top: 748, left: 70, width: 940 }}>
      <div style={{ boxSizing: "border-box", borderRadius: 30, background: "linear-gradient(145deg, #06060F, #0E1119)", boxShadow: "0 32px 72px rgba(6,6,15,0.22)", padding: "22px 28px", color: LC.white, display: "flex", alignItems: "center", gap: 18 }}>
        <div style={{ width: 54, height: 54, borderRadius: 15, background: LC.green, display: "flex", alignItems: "center", justifyContent: "center", flexShrink: 0 }}><IconMonitor size={28} color={LC.ink} /></div>
        <div style={{ flex: 1 }}>
          <div style={{ fontSize: 11, fontWeight: 800, letterSpacing: "0.18em", color: "rgba(255,255,255,0.5)" }}> LE PROBLÈME </div>
          <div style={{ marginTop: 4, fontSize: 28, fontWeight: 800, letterSpacing: "-0.03em", lineHeight: 1.08 }}> Presque personne ne sait en faire un <span style={{ color: LC.green }}>vrai souvenir présentable</span>.</div>
        </div>
      </div>
    </LCReveal>
  </AbsoluteFill>
);
