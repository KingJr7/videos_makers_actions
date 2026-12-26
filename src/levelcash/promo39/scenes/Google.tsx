import React from "react";
import { AbsoluteFill } from "remotion";
import { LC, LC_FONT } from "../../theme";
import { LCMask, LCReveal } from "../../components/Motion";
import { IconSearch, IconCash } from "../../components/Icons";
import { LcLabel } from "../../components/Ui";

const Chip: React.FC<{ at: number; children: React.ReactNode }> = ({ at, children }) => (
  <LCReveal at={at} fromY={18} fromScale={0.96}>
    <div style={{ display: "inline-flex", alignItems: "center", gap: 10, padding: "13px 24px", borderRadius: 100, background: "rgba(255,255,255,0.94)", border: "1.5px solid rgba(92,200,100,0.55)", boxShadow: "0 16px 38px rgba(6,6,15,0.07)", fontSize: 29, fontWeight: 800, letterSpacing: "-0.02em", color: LC.ink }}>
      <IconCash size={24} color={LC.greenDark} />
      {children}
    </div>
  </LCReveal>
);

export const SceneGoogle: React.FC<{ from: number }> = ({ from }) => (
  <AbsoluteFill style={{ fontFamily: LC_FONT }}>
    <div style={{ position: "absolute", right: 40, top: 800, fontSize: 300, lineHeight: 0.8, fontWeight: 800, letterSpacing: "-0.09em", color: LC.green, opacity: 0.05 }}> GO </div>
    <div style={{ position: "absolute", top: 218, left: 80 }}><LcLabel at={from + 0.05} tone="green"> IL OUVRE GOOGLE </LcLabel></div>
    <div style={{ position: "absolute", top: 300, left: 78, width: 930 }}>
      <LCMask at={from + 0.2}><div style={{ fontSize: 84, fontWeight: 800, lineHeight: 0.95, letterSpacing: "-0.05em", color: LC.ink }}> LEVELCASH </div></LCMask>
    </div>

    <LCReveal at={from + 0.8} fromY={22} fromScale={0.98} style={{ position: "absolute", top: 430, left: 70, width: 940 }}>
      <div style={{ display: "flex", alignItems: "center", gap: 14, borderRadius: 100, background: "rgba(255,255,255,0.94)", border: "1.5px solid rgba(6,6,15,0.10)", boxShadow: LC.shadow, padding: "15px 24px" }}>
        <div style={{ width: 46, height: 46, borderRadius: 13, background: LC.greenSoft, display: "flex", alignItems: "center", justifyContent: "center", flexShrink: 0 }}><IconSearch size={25} color={LC.greenDark} /></div>
        <div style={{ fontSize: 32, fontWeight: 700, letterSpacing: "-0.02em", color: LC.ink }}> tape LevelCash </div>
        <div style={{ marginLeft: "auto", borderRadius: 100, background: LC.green, color: LC.ink, fontSize: 17, fontWeight: 800, padding: "9px 18px" }}> Rechercher </div>
      </div>
    </LCReveal>

    <LCReveal at={from + 2.7} fromY={16} fromScale={0.98} style={{ position: "absolute", top: 585, left: 78 }}>
      <div style={{ fontSize: 26, fontWeight: 600, color: LC.muted }}> Il découvre une plateforme qui propose :</div>
    </LCReveal>

    <div style={{ position: "absolute", top: 650, left: 78, width: 930, display: "flex", gap: 12, flexWrap: "wrap" }}>
      <Chip at={from + 4.4}> Sondages </Chip>
      <Chip at={from + 4.8}> Missions </Chip>
      <Chip at={from + 5.2}> Parrainage </Chip>
    </div>
  </AbsoluteFill>
);
