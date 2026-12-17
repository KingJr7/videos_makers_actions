import React from "react";
import { AbsoluteFill } from "remotion";
import { LC, LC_FONT } from "../../theme";
import { LCCounter, LCMask, LCReveal } from "../../components/Motion";
import { IconCash, IconSearch, IconArrowRight } from "../../components/Icons";
import { LcLabel } from "../../components/Ui";

export const SceneHowTo: React.FC<{ from: number }> = ({ from }) => (
  <AbsoluteFill style={{ fontFamily: LC_FONT }}>
    <div style={{ position: "absolute", right: 70, top: 150, fontSize: 300, lineHeight: 0.8, fontWeight: 800, letterSpacing: "-0.09em", color: LC.green, opacity: 0.06 }}> 2K </div>
    <div style={{ position: "absolute", top: 218, left: 80 }}><LcLabel at={from + 0.1} tone="green"> COMMENT COMMENCER </LcLabel></div>
    <div style={{ position: "absolute", top: 300, left: 78, width: 930 }}>
      <LCMask at={from + 0.2}><div style={{ fontSize: 62, fontWeight: 800, lineHeight: 0.98, letterSpacing: "-0.04em", color: LC.ink }}> CAPITAL DE DÉPART </div></LCMask>
      <LCMask at={from + 0.6}>
        <div style={{ marginTop: 6, display: "inline-block", background: LC.green, color: LC.ink, borderRadius: 20, padding: "2px 18px 9px", fontSize: 62, fontWeight: 800, lineHeight: 0.98, letterSpacing: "-0.04em", boxShadow: "0 20px 44px rgba(92,200,100,0.22)" }}>
          <LCCounter at={from + 0.7} duration={1.0} to={2000} /> FCFA
        </div>
      </LCMask>
    </div>

    <LCReveal at={from + 1.8} fromY={28} fromScale={0.98} style={{ position: "absolute", top: 540, left: 70, width: 940 }}>
      <div style={{ boxSizing: "border-box", borderRadius: 30, background: "rgba(255,255,255,0.94)", border: "1px solid rgba(6,6,15,0.09)", boxShadow: "0 26px 64px rgba(6,6,15,0.09)", padding: "30px 34px" }}>
        <div style={{ display: "flex", alignItems: "center", gap: 18, marginBottom: 22 }}>
          <div style={{ width: 60, height: 60, borderRadius: 16, background: LC.greenMist, display: "flex", alignItems: "center", justifyContent: "center" }}><IconSearch size={32} color={LC.greenDark} /></div>
          <div>
            <div style={{ fontSize: 12, fontWeight: 800, letterSpacing: "0.18em", color: "rgba(6,6,15,0.4)" }}> SUR GOOGLE </div>
            <div style={{ marginTop: 3, fontSize: 30, fontWeight: 800, letterSpacing: "-0.03em", color: LC.ink }}> RENDS-TOI SUR GOOGLE </div>
          </div>
        </div>
        <div style={{ display: "flex", flexDirection: "column", gap: 14 }}>
          <div style={{ display: "flex", alignItems: "center", gap: 14, borderRadius: 20, background: LC.greenSoft, border: "1.5px solid rgba(92,200,100,0.55)", padding: "16px 20px" }}>
            <div style={{ width: 46, height: 46, borderRadius: 13, background: LC.green, display: "flex", alignItems: "center", justifyContent: "center" }}><IconSearch size={24} color={LC.ink} /></div>
            <div style={{ flex: 1 }}>
              <div style={{ fontSize: 12, fontWeight: 800, letterSpacing: "0.16em", color: LC.greenDark }}> ÉTAPE 01 </div>
              <div style={{ marginTop: 2, fontSize: 28, fontWeight: 800, letterSpacing: "-0.03em", color: LC.ink }}> TAPE LEVELCASH </div>
            </div>
          </div>
          <div style={{ display: "flex", alignItems: "center", gap: 14, borderRadius: 20, background: "rgba(6,6,15,0.04)", border: "1px solid rgba(6,6,15,0.08)", padding: "16px 20px" }}>
            <div style={{ width: 46, height: 46, borderRadius: 13, background: LC.ink, display: "flex", alignItems: "center", justifyContent: "center" }}><IconArrowRight size={24} color={LC.green} /></div>
            <div style={{ flex: 1 }}>
              <div style={{ fontSize: 12, fontWeight: 800, letterSpacing: "0.16em", color: "rgba(6,6,15,0.45)" }}> ÉTAPE 02 </div>
              <div style={{ marginTop: 2, fontSize: 28, fontWeight: 800, letterSpacing: "-0.03em", color: LC.ink }}> CLIQUE LE PREMIER LIEN </div>
            </div>
          </div>
        </div>
      </div>
    </LCReveal>

    <div style={{ position: "absolute", top: 1010, left: 78, display: "flex", alignItems: "center", gap: 12 }}>
      <IconCash size={28} color={LC.green} />
      <span style={{ fontSize: 22, fontWeight: 600, color: LC.muted }}> Un simple téléphone et une connexion internet suffisent. </span>
    </div>
  </AbsoluteFill>
);
