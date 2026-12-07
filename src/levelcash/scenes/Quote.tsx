import React from "react";
import { AbsoluteFill } from "remotion";
import { LC, LC_FONT } from "../theme";
import { LCFade, LCMask } from "../components/Motion";
import { LcFootnote, LcHighlight, LcLabel, LcRule } from "../components/Ui";

const line: React.CSSProperties = {
  fontSize: 92,
  fontWeight: 800,
  lineHeight: 0.98,
  letterSpacing: "-0.05em",
  wordSpacing: "0.14em",
  color: LC.ink,
};

export const SceneQuote: React.FC = () => (
  <AbsoluteFill style={{ fontFamily: LC_FONT }}>
    <div
      style={{
        position: "absolute",
        top: 268,
        right: 36,
        fontSize: 360,
        lineHeight: 0.72,
        fontWeight: 800,
        color: LC.green,
        opacity: 0.16,
        letterSpacing: "-0.08em",
      }}
    >
      “
    </div>

    <div style={{ position: "absolute", top: 226, left: 80 }}>
      <LcLabel at={0.2}>UN GRAND SAGE A DIT</LcLabel>
    </div>

    <div
      style={{
        position: "absolute",
        top: 338,
        left: 78,
        width: 930,
        display: "flex",
        flexDirection: "column",
        gap: 2,
      }}
    >
      <LCMask at={0.42}>
        <div style={line}>VIVRE AU CONGO,</div>
      </LCMask>
      <LCMask at={0.82}>
        <div style={line}>C'EST COMME</div>
      </LCMask>
      <LCMask at={1.2}>
        <div style={line}>FAIRE UN STAGE</div>
      </LCMask>
      <LCMask at={1.62}>
        <div style={{ ...line, display: "flex", alignItems: "center", gap: 14 }}>
          EN
          <LcHighlight style={{ padding: "0 18px 6px" }}>ENFER.</LcHighlight>
        </div>
      </LCMask>
    </div>

    <div style={{ position: "absolute", top: 790, left: 84 }}>
      <LCFade at={2.25}>
        <LcRule at={2.3} width={96} />
      </LCFade>
      <LcFootnote at={2.45} style={{ marginTop: 18 }}>
        CONGO-BRAZZAVILLE · AU QUOTIDIEN
      </LcFootnote>
    </div>
  </AbsoluteFill>
);
