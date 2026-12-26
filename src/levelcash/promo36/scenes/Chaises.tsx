import React from "react";
import { AbsoluteFill } from "remotion";
import { LC, LC_FONT } from "../../theme";
import { LCMask, LCReveal } from "../../components/Motion";
import { IconChair, IconCalendar, IconArrowRight } from "../../components/Icons";
import { LcLabel } from "../../components/Ui";

const Chip: React.FC<{ at: number; children: React.ReactNode }> = ({ at, children }) => (
  <LCReveal at={at} fromY={18} fromScale={0.96}>
    <div style={{ display: "inline-flex", alignItems: "center", gap: 10, padding: "12px 22px", borderRadius: 100, background: "rgba(255,255,255,0.94)", border: "1.5px solid rgba(92,200,100,0.55)", boxShadow: "0 16px 38px rgba(6,6,15,0.07)", fontSize: 27, fontWeight: 800, letterSpacing: "-0.02em", color: LC.ink }}>
      <IconCalendar size={24} color={LC.greenDark} />
      {children}
    </div>
  </LCReveal>
);

export const SceneChaises: React.FC<{ from: number }> = ({ from }) => (
  <AbsoluteFill style={{ fontFamily: LC_FONT }}>
    <div style={{ position: "absolute", right: -10, top: 160, fontSize: 300, lineHeight: 0.8, fontWeight: 800, letterSpacing: "-0.09em", color: LC.green, opacity: 0.06 }}> 2 </div>
    <div style={{ position: "absolute", top: 218, left: 80 }}><LcLabel at={from + 0.05} tone="green"> BUSINESS N°2 </LcLabel></div>
    <div style={{ position: "absolute", top: 300, left: 78, width: 930 }}>
      <LCMask at={from + 0.8}><div style={{ fontSize: 78, fontWeight: 800, lineHeight: 0.96, letterSpacing: "-0.05em", color: LC.ink }}> LOCATION DE </div></LCMask>
      <LCMask at={from + 0.95}><div style={{ marginTop: 8, display: "inline-block", background: LC.green, color: LC.ink, borderRadius: 20, padding: "2px 18px 9px", fontSize: 46, fontWeight: 800, lineHeight: 0.98, letterSpacing: "-0.04em", boxShadow: "0 20px 44px rgba(92,200,100,0.22)" }}> CHAISES EN PLASTIQUE </div></LCMask>
    </div>

    <LCReveal at={from + 3.2} fromY={20} fromScale={0.98} style={{ position: "absolute", top: 500, left: 78, width: 900 }}>
      <div style={{ display: "flex", alignItems: "center", gap: 12, fontSize: 28, fontWeight: 600, lineHeight: 1.15, color: LC.muted }}>
        <IconChair size={30} color={LC.greenDark} />
        <span> Dans un quartier, <span style={{ fontWeight: 800, color: LC.ink }}>presque toutes les semaines</span>, un événement.</span>
      </div>
    </LCReveal>

    <div style={{ position: "absolute", top: 610, left: 78, width: 930, display: "flex", gap: 14, flexWrap: "wrap" }}>
      <Chip at={from + 5.0}> Anniversaires </Chip>
      <Chip at={from + 5.4}> Mariages </Chip>
    </div>

    <LCReveal at={from + 9.8} fromY={26} fromScale={0.97} style={{ position: "absolute", top: 740, left: 70, width: 940 }}>
      <div style={{ boxSizing: "border-box", borderRadius: 34, background: "linear-gradient(145deg, #06060F, #0E1119)", boxShadow: "0 38px 84px rgba(6,6,15,0.22)", padding: "28px 34px", color: LC.white, display: "flex", alignItems: "center", gap: 18 }}>
        <div style={{ width: 64, height: 64, borderRadius: 18, background: LC.green, display: "flex", alignItems: "center", justifyContent: "center", flexShrink: 0 }}><IconArrowRight size={34} color={LC.ink} /></div>
        <div style={{ flex: 1 }}>
          <div style={{ fontSize: 11, fontWeight: 800, letterSpacing: "0.18em", color: "rgba(255,255,255,0.5)" }}> TOUJOURS BESOIN DE CHAISES </div>
          <div style={{ marginTop: 6, fontSize: 34, fontWeight: 800, letterSpacing: "-0.035em", lineHeight: 1.02 }}> Et c&apos;est là que <span style={{ color: LC.green }}>tu interviens</span></div>
        </div>
      </div>
    </LCReveal>
  </AbsoluteFill>
);
