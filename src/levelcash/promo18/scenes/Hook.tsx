import React from "react";
import { AbsoluteFill, Img, staticFile } from "remotion";
import { LC, LC_FONT } from "../../theme";
import { LCMask, LCReveal } from "../../components/Motion";
import { LcLabel } from "../../components/Ui";

export const SceneHook: React.FC<{ from: number }> = ({ from }) => (
  <AbsoluteFill style={{ fontFamily: LC_FONT }}>
    <div style={{ position: "absolute", right: -18, top: 150, fontSize: 300, lineHeight: 0.8, fontWeight: 800, letterSpacing: "-0.09em", color: LC.green, opacity: 0.07 }}> 600K </div>
    <div style={{ position: "absolute", top: 218, left: 80 }}><LcLabel at={from + 0.1} tone="green"> PREUVE </LcLabel></div>
    <div style={{ position: "absolute", top: 300, left: 78, width: 930 }}>
      <LCMask at={from + 0.2}><div style={{ fontSize: 78, fontWeight: 800, lineHeight: 0.98, letterSpacing: "-0.05em", color: LC.ink }}> 600 000 FCFA </div></LCMask>
      <LCMask at={from + 0.55}><div style={{ marginTop: 4, display: "inline-block", background: LC.green, color: LC.ink, borderRadius: 20, padding: "2px 18px 9px", fontSize: 62, fontWeight: 800, lineHeight: 0.98, letterSpacing: "-0.04em", boxShadow: "0 20px 44px rgba(92,200,100,0.22)" }}> GÉNÉRÉS. </div></LCMask>
    </div>
    <LCReveal at={from + 1.2} fromY={24} fromScale={0.98} style={{ position: "absolute", top: 500, left: 78, width: 930 }}>
      <div style={{ fontSize: 28, fontWeight: 600, lineHeight: 1.2, color: LC.muted }}>
        sans article, sans boutique,<br />sans produit sur place.
      </div>
    </LCReveal>
    <LCReveal at={from + 2.2} fromY={30} fromScale={0.96} style={{ position: "absolute", top: 636, left: 70, width: 940 }}>
      <div style={{ display: "flex", justifyContent: "center" }}>
        <Img
          src={staticFile("levelcash/voix18-proof.jpg")}
          style={{
            width: 760,
            borderRadius: 32,
            boxShadow: "0 30px 70px rgba(6,6,15,0.14)",
            border: "1px solid rgba(6,6,15,0.08)",
          }}
        />
      </div>
    </LCReveal>
  </AbsoluteFill>
);
