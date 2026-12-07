import React from "react";
import { AbsoluteFill } from "remotion";
import { LC, LC_FONT } from "../theme";
import { LCMask, LCReveal } from "../components/Motion";
import { LevelMark, IconArrow } from "../components/Icons";
import { LcHighlight, LcLabel, LcRule } from "../components/Ui";

const big: React.CSSProperties = {
  fontSize: 104,
  fontWeight: 800,
  lineHeight: 1,
  letterSpacing: "-0.045em",
  wordSpacing: "0.12em",
  color: LC.ink,
};

export const SceneTurn: React.FC = () => (
  <AbsoluteFill style={{ fontFamily: LC_FONT }}>
    <div style={{ position: "absolute", top: 220, left: 80 }}>
      <LcLabel at={14.45} tone="green">
        LE BON CÔTÉ
      </LcLabel>
    </div>

    <div
      style={{
        position: "absolute",
        top: 308,
        left: 78,
        width: 930,
        display: "flex",
        flexDirection: "column",
      }}
    >
      <LCMask at={14.54}>
        <div style={big}>AU PAYS,</div>
      </LCMask>
      <LCMask at={14.92}>
        <div style={big}>IL Y A</div>
      </LCMask>
      <LCMask at={15.34}>
        <div style={big}>TOUJOURS</div>
      </LCMask>
      <LCMask at={15.95}>
        <div style={{ ...big, fontSize: 96, display: "flex", alignItems: "center", gap: 14 }}>
          UN
          <LcHighlight style={{ padding: "0 18px 6px" }}>BON CÔTÉ.</LcHighlight>
        </div>
      </LCMask>
    </div>

    <LCReveal
      at={17.62}
      fromX={64}
      fromY={8}
      fromScale={0.96}
      style={{ position: "absolute", top: 782, right: 74, width: 400 }}
    >
      <div
        style={{
          position: "relative",
          overflow: "hidden",
          borderRadius: 30,
          background: LC.ink,
          padding: "26px 26px 24px",
          boxShadow: "0 32px 64px rgba(6,6,15,0.20)",
          color: LC.white,
        }}
      >
        <div
          style={{
            position: "absolute",
            width: 180,
            height: 180,
            borderRadius: "50%",
            border: `1px solid ${LC.green}`,
            opacity: 0.3,
            right: -70,
            top: -80,
          }}
        />
        <div style={{ display: "flex", alignItems: "center", gap: 12 }}>
          <LevelMark size={34} radius={10} />
          <div
            style={{
              fontSize: 11,
              fontWeight: 800,
              letterSpacing: "0.17em",
              color: LC.green,
            }}
          >
            LA DÉCOUVERTE
          </div>
        </div>
        <div
          style={{
            marginTop: 22,
            fontSize: 31,
            fontWeight: 800,
            lineHeight: 1.05,
            letterSpacing: "-0.045em",
          }}
        >
          UNE APP POUR
          <br />
          GAGNER.
        </div>
        <div style={{ marginTop: 16, display: "flex", alignItems: "center", gap: 12 }}>
          <LcRule at={18.1} width={54} />
          <IconArrow size={22} color={LC.green} />
        </div>
      </div>
    </LCReveal>
  </AbsoluteFill>
);
