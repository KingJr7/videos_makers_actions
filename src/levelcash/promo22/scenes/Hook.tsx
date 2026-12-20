import React from "react";
import { AbsoluteFill } from "remotion";
import { LC, LC_FONT } from "../../theme";
import { LCCounter, LCMask, LCReveal } from "../../components/Motion";
import { IconCash, IconCalendar, IconArrowRight } from "../../components/Icons";
import { LcLabel } from "../../components/Ui";

export const SceneHook: React.FC<{ from: number }> = ({ from }) => (
  <AbsoluteFill style={{ fontFamily: LC_FONT }}>
    <div style={{ position: "absolute", right: -18, top: 150, fontSize: 300, lineHeight: 0.8, fontWeight: 800, letterSpacing: "-0.09em", color: LC.green, opacity: 0.07 }}> 27 </div>
    <div style={{ position: "absolute", top: 218, left: 80 }}><LcLabel at={from + 0.1} tone="green"> TOUT CE QU&apos;IL TE FAUT </LcLabel></div>
    <div style={{ position: "absolute", top: 300, left: 78, width: 930 }}>
      <LCMask at={from + 0.2}><div style={{ fontSize: 72, fontWeight: 800, lineHeight: 0.96, letterSpacing: "-0.05em", color: LC.ink }}> 2000 FCFA </div></LCMask>
      <LCMask at={from + 0.8}><div style={{ marginTop: 4, fontSize: 40, fontWeight: 700, letterSpacing: "-0.02em", color: LC.muted }}> pour démarrer un business qui rapporte </div></LCMask>
    </div>

    <LCReveal at={from + 1.4} fromY={30} fromScale={0.97} style={{ position: "absolute", top: 500, left: 70, width: 940 }}>
      <div style={{ boxSizing: "border-box", borderRadius: 38, background: "linear-gradient(145deg, #06060F, #0E1119)", boxShadow: "0 42px 90px rgba(6,6,15,0.24)", padding: "34px 42px", color: LC.white }}>
        <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between" }}>
          <div style={{ fontSize: 12, fontWeight: 800, letterSpacing: "0.18em", color: "rgba(255,255,255,0.5)" }}> JUSQU&apos;À </div>
          <IconCash size={32} color={LC.green} />
        </div>
        <div style={{ marginTop: 10, display: "flex", alignItems: "baseline", gap: 14 }}>
          <LCCounter at={from + 2.6} duration={1.3} to={5000} style={{ fontSize: 116, fontWeight: 800, lineHeight: 0.9, letterSpacing: "-0.06em", color: LC.white }} />
          <span style={{ fontSize: 40, fontWeight: 800, color: LC.green }}> FCFA / JOUR </span>
        </div>
      </div>
    </LCReveal>

    <LCReveal at={from + 5.4} fromY={20} fromScale={0.98} style={{ position: "absolute", top: 760, left: 78, width: 930 }}>
      <div style={{ display: "inline-flex", alignItems: "center", gap: 14, borderRadius: 22, background: "rgba(255,255,255,0.94)", border: "1px solid rgba(6,6,15,0.09)", boxShadow: LC.shadowSoft, padding: "16px 24px" }}>
        <div style={{ width: 50, height: 50, borderRadius: 14, background: LC.green, display: "flex", alignItems: "center", justifyContent: "center" }}><IconCalendar size={28} color={LC.ink} /></div>
        <div style={{ fontSize: 28, fontWeight: 700, letterSpacing: "-0.02em", color: LC.ink }}> Parfait pour débuter <span style={{ fontWeight: 800, color: LC.greenDark }}>l&apos;année 2027.</span></div>
      </div>
    </LCReveal>

    <LCReveal at={from + 8.0} fromY={26} fromScale={0.97} style={{ position: "absolute", top: 900, left: 70, width: 940 }}>
      <div style={{ boxSizing: "border-box", borderRadius: 30, background: "rgba(255,255,255,0.94)", border: "1px solid rgba(6,6,15,0.09)", boxShadow: LC.shadowSoft, padding: "22px 28px", display: "flex", alignItems: "center", gap: 18 }}>
        <div style={{ width: 58, height: 58, borderRadius: 16, background: LC.ink, display: "flex", alignItems: "center", justifyContent: "center", flexShrink: 0 }}><IconArrowRight size={28} color={LC.green} /></div>
        <div style={{ fontSize: 27, fontWeight: 700, letterSpacing: "-0.02em", color: LC.ink }}> Attends la suite, <span style={{ color: LC.muted, fontWeight: 600 }}>je t&apos;explique comment ça se passe.</span></div>
      </div>
    </LCReveal>
  </AbsoluteFill>
);
