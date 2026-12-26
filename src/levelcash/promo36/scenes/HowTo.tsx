import React from "react";
import { AbsoluteFill } from "remotion";
import { LC, LC_FONT } from "../../theme";
import { LCMask, LCReveal } from "../../components/Motion";
import { IconSearch, IconArrowRight, IconPhone, IconCheck } from "../../components/Icons";
import { LcLabel } from "../../components/Ui";

const Step: React.FC<{ at: number; index: string; label: string; icon: React.ReactNode; active?: boolean }> = ({ at, index, label, icon, active = false }) => (
  <LCReveal at={at} fromX={42} fromY={10} fromScale={0.98}>
    <div style={{ display: "flex", alignItems: "center", gap: 16, borderRadius: 22, background: active ? LC.greenSoft : "rgba(6,6,15,0.04)", border: active ? "1.5px solid rgba(92,200,100,0.66)" : "1px solid rgba(6,6,15,0.08)", boxShadow: active ? "0 20px 46px rgba(92,200,100,0.16)" : "none", padding: "16px 22px" }}>
      <div style={{ width: 50, height: 50, borderRadius: 14, background: active ? LC.green : LC.ink, display: "flex", alignItems: "center", justifyContent: "center", flexShrink: 0 }}>{icon}</div>
      <div style={{ flex: 1 }}>
        <div style={{ fontSize: 11, fontWeight: 800, letterSpacing: "0.16em", color: active ? LC.greenDark : "rgba(6,6,15,0.45)" }}> ÉTAPE {index} </div>
        <div style={{ marginTop: 2, fontSize: 30, fontWeight: 800, letterSpacing: "-0.03em", color: LC.ink }}> {label} </div>
      </div>
    </div>
  </LCReveal>
);

export const SceneHowTo: React.FC<{ from: number }> = ({ from }) => (
  <AbsoluteFill style={{ fontFamily: LC_FONT }}>
    <div style={{ position: "absolute", right: 40, top: 790, fontSize: 300, lineHeight: 0.8, fontWeight: 800, letterSpacing: "-0.09em", color: LC.green, opacity: 0.05 }}> GO </div>
    <div style={{ position: "absolute", top: 218, left: 80 }}><LcLabel at={from + 0.05} tone="green"> POUR DÉBUTER </LcLabel></div>
    <div style={{ position: "absolute", top: 300, left: 78, width: 930 }}>
      <LCMask at={from + 1.0}><div style={{ fontSize: 74, fontWeight: 800, lineHeight: 0.96, letterSpacing: "-0.05em", color: LC.ink }}> GOOGLE </div></LCMask>
      <LCMask at={from + 1.1}><div style={{ marginTop: 4, display: "inline-block", background: LC.green, color: LC.ink, borderRadius: 20, padding: "2px 18px 9px", fontSize: 62, fontWeight: 800, lineHeight: 0.96, letterSpacing: "-0.04em", boxShadow: "0 20px 44px rgba(92,200,100,0.22)" }}> TAPE LEVELCASH </div></LCMask>
    </div>

    <div style={{ position: "absolute", top: 548, left: 70, width: 940, display: "flex", flexDirection: "column", gap: 14 }}>
      <Step at={from + 1.0} index="01" label="VA SUR GOOGLE" icon={<IconPhone size={26} color={LC.ink} />} active />
      <Step at={from + 3.8} index="02" label="CLIQUE LE PREMIER LIEN" icon={<IconArrowRight size={26} color={LC.green} />} />
    </div>

    <LCReveal at={from + 1.5} fromY={16} fromScale={0.98} style={{ position: "absolute", top: 760, left: 78 }}>
      <div style={{ display: "flex", alignItems: "center", gap: 10, fontSize: 26, fontWeight: 600, color: LC.muted }}>
        <IconSearch size={26} color={LC.greenDark} /> Il te suffit juste de faire ça.
      </div>
    </LCReveal>

    <LCReveal at={from + 4.2} fromY={14} fromScale={0.98} style={{ position: "absolute", top: 810, left: 78 }}>
      <div style={{ display: "flex", alignItems: "center", gap: 8, fontSize: 23, fontWeight: 700, color: LC.greenDark }}>
        <IconCheck size={22} color={LC.greenDark} /> Puis clique sur le premier lien.
      </div>
    </LCReveal>
  </AbsoluteFill>
);
