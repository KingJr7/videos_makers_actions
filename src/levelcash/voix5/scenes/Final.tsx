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
      <LcLabel at={38.9} tone="green">
        ET TOI ?
      </LcLabel>
    </div>

    <div style={{ position: "absolute", top: 300, left: 78, width: 930 }}>
      <LCMask at={39.05}>
        <div
          style={{
            fontSize: 54,
            fontWeight: 800,
            lineHeight: 1,
            letterSpacing: "0.02em",
            color: LC.muted,
          }}
        >
          TU CONNAIS
        </div>
      </LCMask>
      <LCMask at={39.2}>
        <div
          style={{
            marginTop: 2,
            fontSize: 96,
            fontWeight: 800,
            lineHeight: 0.96,
            letterSpacing: "-0.055em",
            color: LC.ink,
          }}
        >
          D’AUTRES
        </div>
      </LCMask>
      <LCMask at={39.35}>
        <div
          style={{
            marginTop: 2,
            display: "flex",
            alignItems: "center",
            gap: 10,
            fontSize: 88,
            fontWeight: 800,
            lineHeight: 0.96,
            letterSpacing: "-0.055em",
            color: LC.ink,
          }}
        >
          <LcHighlight style={{ padding: "0 18px 8px" }}>
            PLATEFORMES ?
          </LcHighlight>
        </div>
      </LCMask>
      <LCMask at={40.0}>
        <div
          style={{
            marginTop: 18,
            fontSize: 36,
            fontWeight: 700,
            letterSpacing: "0.03em",
            color: LC.muted,
          }}
        >
          DIS-MOI EN COMMENTAIRE.
        </div>
      </LCMask>
    </div>

    <LCReveal
      at={39.65}
      fromY={26}
      style={{ position: "absolute", top: 760, left: 78, width: 924 }}
    >
      <div
        style={{
          height: 160,
          borderRadius: 30,
          background: "rgba(255,255,255,0.92)",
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
              fontSize: 27,
              fontWeight: 800,
              letterSpacing: "-0.03em",
              color: LC.ink,
            }}
          >
            Les plateformes que tu connais.
          </div>
        </div>
        <IconSend size={26} color={LC.greenDark} />
      </div>
    </LCReveal>

    <div style={{ position: "absolute", top: 1036, left: 84 }}>
      <LcFootnote at={40.9}>
        À TOI DE JOUER.{" "}
        <LcHighlight style={{ padding: "0 8px 2px" }}>RÉPONDS EN COMMENTAIRE.</LcHighlight>
      </LcFootnote>
    </div>
  </AbsoluteFill>
);
