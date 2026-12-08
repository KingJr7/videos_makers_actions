import React from "react";
import { AbsoluteFill } from "remotion";
import { LC, LC_FONT } from "../../theme";
import { LCMask, LCReveal } from "../../components/Motion";
import { IconComment, IconSend } from "../../components/Icons";
import { LcFootnote, LcHighlight, LcLabel } from "../../components/Ui";

export const SceneFinal: React.FC = () => (
  <AbsoluteFill style={{ fontFamily: LC_FONT }}>
    <div
      style={{
        position: "absolute",
        right: -8,
        top: 150,
        fontSize: 420,
        lineHeight: 0.8,
        fontWeight: 800,
        letterSpacing: "-0.08em",
        color: LC.green,
        opacity: 0.09,
      }}
    >
      ?
    </div>

    <div style={{ position: "absolute", top: 218, left: 80 }}>
      <LcLabel at={32.65} tone="green">
        ET TOI ?
      </LcLabel>
    </div>

    <div style={{ position: "absolute", top: 300, left: 78, width: 930 }}>
      <LCMask at={32.8}>
        <div
          style={{
            fontSize: 94,
            fontWeight: 800,
            lineHeight: 0.96,
            letterSpacing: "-0.06em",
            color: LC.ink,
          }}
        >
          D’AUTRES
        </div>
      </LCMask>
      <LCMask at={33.28}>
        <div
          style={{
            marginTop: 2,
            display: "inline-block",
            background: LC.green,
            color: LC.ink,
            borderRadius: 22,
            padding: "0 20px 9px",
            fontSize: 100,
            fontWeight: 800,
            lineHeight: 0.96,
            letterSpacing: "-0.06em",
            boxShadow: "0 22px 48px rgba(92,200,100,0.22)",
          }}
        >
          BUSINESS ?
        </div>
      </LCMask>
      <LCMask at={34.45}>
        <div
          style={{
            marginTop: 16,
            fontSize: 38,
            fontWeight: 800,
            letterSpacing: "0.02em",
            color: LC.muted,
          }}
        >
          DIS-LE EN COMMENTAIRE.
        </div>
      </LCMask>
    </div>

    <LCReveal
      at={34.15}
      fromY={26}
      style={{ position: "absolute", top: 720, left: 78, width: 924 }}
    >
      <div
        style={{
          height: 180,
          boxSizing: "border-box",
          borderRadius: 30,
          background: "rgba(255,255,255,0.94)",
          border: "1px solid rgba(6,6,15,0.09)",
          boxShadow: LC.shadowSoft,
          padding: "0 24px",
          display: "flex",
          alignItems: "center",
          gap: 16,
        }}
      >
        <div
          style={{
            width: 62,
            height: 62,
            borderRadius: 20,
            background: LC.greenSoft,
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            flexShrink: 0,
          }}
        >
          <IconComment size={32} color={LC.greenDark} />
        </div>
        <div style={{ flex: 1 }}>
          <div
            style={{
              fontSize: 11,
              fontWeight: 800,
              letterSpacing: "0.17em",
              color: LC.faint,
            }}
          >
            DANS LES COMMENTAIRES
          </div>
          <div
            style={{
              marginTop: 5,
              fontSize: 26,
              fontWeight: 800,
              letterSpacing: "-0.03em",
              color: LC.ink,
            }}
          >
            Un business à lancer depuis ton téléphone.
          </div>
        </div>
        <IconSend size={26} color={LC.greenDark} />
      </div>
    </LCReveal>

    <div style={{ position: "absolute", top: 960, left: 84 }}>
      <LcFootnote at={35.1}>
        À TOI DE JOUER.{" "}
        <LcHighlight style={{ padding: "0 8px 2px" }}>RÉPONDS EN COMMENTAIRE.</LcHighlight>
      </LcFootnote>
    </div>
  </AbsoluteFill>
);
