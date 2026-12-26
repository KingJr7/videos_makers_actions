import React from "react";
import { AbsoluteFill } from "remotion";
import { LC, LC_FONT } from "../../theme";
import { LCMask, LCReveal } from "../../components/Motion";
import { IconTools, IconSpark, IconCash, IconArrowRight } from "../../components/Icons";
import { LcLabel } from "../../components/Ui";

const Row: React.FC<{ at: number; icon: React.ReactNode; title: string; sub?: string; active?: boolean }> = ({ at, icon, title, sub, active = false }) => (
  <LCReveal at={at} fromX={40} fromY={10} fromScale={0.98}>
    <div style={{ display: "flex", alignItems: "center", gap: 16, borderRadius: 22, background: active ? LC.greenSoft : "rgba(255,255,255,0.94)", border: active ? "1.5px solid rgba(92,200,100,0.66)" : "1px solid rgba(6,6,15,0.08)", boxShadow: active ? "0 20px 46px rgba(92,200,100,0.16)" : "0 18px 44px rgba(6,6,15,0.07)", padding: "14px 22px" }}>
      <div style={{ width: 52, height: 52, borderRadius: 15, background: active ? LC.green : LC.greenSoft, display: "flex", alignItems: "center", justifyContent: "center", flexShrink: 0 }}>{icon}</div>
      <div style={{ flex: 1 }}>
        <div style={{ fontSize: 28, fontWeight: 800, letterSpacing: "-0.03em", color: LC.ink, lineHeight: 1.08 }}> {title} </div>
        {sub ? <div style={{ marginTop: 1, fontSize: 19, fontWeight: 600, color: LC.muted }}> {sub} </div> : null}
      </div>
    </div>
  </LCReveal>
);

export const SceneApp: React.FC<{ from: number }> = ({ from }) => (
  <AbsoluteFill style={{ fontFamily: LC_FONT }}>
    <div style={{ position: "absolute", right: -14, top: 160, fontSize: 300, lineHeight: 0.8, fontWeight: 800, letterSpacing: "-0.09em", color: LC.green, opacity: 0.06 }}> LC </div>
    <div style={{ position: "absolute", top: 218, left: 80 }}><LcLabel at={from + 0.05} tone="green"> L&apos;APPLICATION </LcLabel></div>
    <div style={{ position: "absolute", top: 300, left: 78, width: 930 }}>
      <LCMask at={from + 0.15}><div style={{ fontSize: 84, fontWeight: 800, lineHeight: 0.95, letterSpacing: "-0.05em", color: LC.ink }}> INVESTIS </div></LCMask>
      <LCMask at={from + 0.3}><div style={{ marginTop: 6, display: "inline-block", background: LC.green, color: LC.ink, borderRadius: 20, padding: "2px 18px 9px", fontSize: 54, fontWeight: 800, lineHeight: 0.98, letterSpacing: "-0.04em", boxShadow: "0 20px 44px rgba(92,200,100,0.22)" }}> TON ARGENT </div></LCMask>
    </div>

    <div style={{ position: "absolute", top: 480, left: 70, width: 940, display: "flex", flexDirection: "column", gap: 12 }}>
      <Row at={from + 2.8} icon={<IconTools size={28} color={LC.greenDark} />} title="Des machines à acheter" sub="directement sur l'application" />
      <Row at={from + 6.5} icon={<IconSpark size={28} color={LC.greenDark} />} title="Elles investissent en bourse" sub="sur des actions d'entreprises" active />
    </div>

    <LCReveal at={from + 8.65} fromY={26} fromScale={0.97} style={{ position: "absolute", top: 730, left: 70, width: 940 }}>
      <div style={{ boxSizing: "border-box", borderRadius: 32, background: "linear-gradient(145deg, #06060F, #0E1119)", boxShadow: "0 38px 84px rgba(6,6,15,0.22)", padding: "28px 34px", color: LC.white, display: "flex", alignItems: "center", gap: 18 }}>
        <div style={{ width: 64, height: 64, borderRadius: 18, background: LC.green, display: "flex", alignItems: "center", justifyContent: "center", flexShrink: 0 }}><IconCash size={34} color={LC.ink} /></div>
        <div style={{ flex: 1 }}>
          <div style={{ fontSize: 11, fontWeight: 800, letterSpacing: "0.18em", color: "rgba(255,255,255,0.5)" }}> ET TU PEUX AVOIR </div>
          <div style={{ marginTop: 4, fontSize: 34, fontWeight: 800, letterSpacing: "-0.035em", lineHeight: 1.02 }}> Un revenu stable <span style={{ color: LC.green }}>tous les jours</span></div>
        </div>
        <IconArrowRight size={32} color={LC.green} />
      </div>
    </LCReveal>
  </AbsoluteFill>
);
