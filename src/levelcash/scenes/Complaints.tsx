import React from "react";
import { AbsoluteFill } from "remotion";
import { LC, LC_FONT } from "../theme";
import { LCFade, LCMask, LCReveal } from "../components/Motion";
import { LcFootnote, LcHighlight, LcLabel } from "../components/Ui";

const line: React.CSSProperties = {
  fontSize: 70,
  fontWeight: 800,
  lineHeight: 1.04,
  letterSpacing: "-0.04em",
  wordSpacing: "0.12em",
  color: LC.ink,
};

export const SceneComplaints: React.FC = () => (
  <AbsoluteFill style={{ fontFamily: LC_FONT }}>
    <div style={{ position: "absolute", top: 220, left: 80 }}>
      <LcLabel at={10.9} tone="dark">
        LE PARADOXE
      </LcLabel>
    </div>

    <div
      style={{
        position: "absolute",
        top: 310,
        left: 80,
        width: 920,
        display: "flex",
        flexDirection: "column",
        gap: 0,
      }}
    >
      <LCMask at={10.96}>
        <div style={line}>J'AI TELLEMENT</div>
      </LCMask>
      <LCMask at={11.4}>
        <div style={line}>D'INSPIRATIONS</div>
      </LCMask>
      <LCMask at={11.88}>
        <div style={line}>DE PLAINTES</div>
      </LCMask>
      <LCMask at={12.36}>
        <div style={line}>QUE JE POURRAIS</div>
      </LCMask>
      <LCMask at={12.82}>
        <div style={{ ...line, display: "flex", alignItems: "center", gap: 12 }}>
          ÉCRIRE
          <LcHighlight style={{ padding: "0 16px 5px" }}>UN LIVRE.</LcHighlight>
        </div>
      </LCMask>
    </div>

    <LCReveal
      at={12.72}
      fromX={90}
      fromY={0}
      fromScale={0.9}
      style={{ position: "absolute", top: 842, right: 74 }}
    >
      <div
        style={{
          width: 254,
          height: 342,
          borderRadius: 8,
          background: LC.ink,
          transform: "rotate(-7deg)",
          boxShadow: "0 34px 60px rgba(6,6,15,0.24)",
          position: "relative",
          overflow: "hidden",
        }}
      >
        <div
          style={{
            position: "absolute",
            left: 0,
            top: 0,
            bottom: 0,
            width: 20,
            background: LC.green,
          }}
        />
        <div
          style={{
            position: "absolute",
            left: 44,
            top: 48,
            right: 24,
          }}
        >
          <div
            style={{
              fontSize: 11,
              fontWeight: 700,
              letterSpacing: "0.18em",
              color: "rgba(255,255,255,0.5)",
            }}
          >
            ÉDITION 2026
          </div>
          <div
            style={{
              marginTop: 18,
              fontSize: 39,
              fontWeight: 800,
              lineHeight: 0.92,
              letterSpacing: "-0.06em",
              color: LC.white,
            }}
          >
            PLAINTES
          </div>
          <div
            style={{
              marginTop: 12,
              width: 60,
              height: 6,
              borderRadius: 6,
              background: LC.green,
            }}
          />
          <div
            style={{
              marginTop: 74,
              fontSize: 12,
              fontWeight: 700,
              letterSpacing: "0.12em",
              color: "rgba(255,255,255,0.55)",
            }}
          >
            LE LIVRE
            <br />
            QUE PERSONNE
            <br />
            N'A LE TEMPS
            <br />
            D'ÉCRIRE.
          </div>
        </div>
      </div>
    </LCReveal>

    <div style={{ position: "absolute", top: 1242, left: 84 }}>
      <LCFade at={13.35}>
        <LcFootnote at={13.4}>UNE IDÉE DE LIVRE. PAS UNE PLAINTE DE PLUS.</LcFootnote>
      </LCFade>
    </div>
  </AbsoluteFill>
);
