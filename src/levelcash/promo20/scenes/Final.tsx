import React from "react";
import { AbsoluteFill } from "remotion";
import { LC, LC_FONT } from "../../theme";
import { LCMask, LCReveal } from "../../components/Motion";
import { IconChair, IconTools, IconCash, IconComment } from "../../components/Icons";
import { LcLabel } from "../../components/Ui";

const Option: React.FC<{ at: number; n: string; title: string; icon: React.ReactNode }> = ({ at, n, title, icon }) => (
  <LCReveal at={at} fromY={20} fromScale={0.98}>
    <div style={{ display: "flex", alignItems: "center", gap: 18, borderRadius: 24, background: "rgba(255,255,255,0.94)", border: "1px solid rgba(6,6,15,0.09)", boxShadow: LC.shadowSoft, padding: "16px 24px" }}>
      <div style={{ width: 56, height: 56, borderRadius: 16, background: LC.greenSoft, display: "flex", alignItems: "center", justifyContent: "center", flexShrink: 0 }}>{icon}</div>
      <div style={{ flex: 1, fontSize: 30, fontWeight: 800, letterSpacing: "-0.03em", color: LC.ink }}> {title} </div>
      <div style={{ fontSize: 38, fontWeight: 800, color: LC.green, letterSpacing: "-0.04em" }}> {n} </div>
    </div>
  </LCReveal>
);

export const SceneFinal: React.FC<{ from: number }> = ({ from }) => (
  <AbsoluteFill style={{ fontFamily: LC_FONT }}>
    <div style={{ position: "absolute", right: -18, top: 850, fontSize: 300, lineHeight: 0.8, fontWeight: 800, letterSpacing: "-0.09em", color: LC.green, opacity: 0.05 }}> ? </div>
    <div style={{ position: "absolute", top: 218, left: 80 }}><LcLabel at={from + 0.1} tone="green"> EN COMMENTAIRE </LcLabel></div>
    <div style={{ position: "absolute", top: 300, left: 78, width: 930 }}>
      <LCMask at={from + 0.2}><div style={{ fontSize: 74, fontWeight: 800, lineHeight: 0.96, letterSpacing: "-0.05em", color: LC.ink }}> LEQUEL T&apos;INTÉRESSE ? </div></LCMask>
    </div>

    <div style={{ position: "absolute", top: 470, left: 70, width: 940, display: "flex", flexDirection: "column", gap: 16 }}>
      <Option at={from + 0.5} n="1" title="Chaises en plastique" icon={<IconChair size={32} color={LC.greenDark} />} />
      <Option at={from + 0.95} n="2" title="Échafaudages" icon={<IconTools size={32} color={LC.greenDark} />} />
      <Option at={from + 1.4} n="3" title="Affiliation LevelCash" icon={<IconCash size={32} color={LC.greenDark} />} />
    </div>

    <LCReveal at={from + 2.0} fromY={18} style={{ position: "absolute", top: 810, left: 78 }}>
      <div style={{ display: "flex", alignItems: "center", gap: 12, fontSize: 28, fontWeight: 600, color: LC.muted }}>
        <IconComment size={30} color={LC.green} />
        Dis-le moi en commentaire
      </div>
    </LCReveal>
  </AbsoluteFill>
);
