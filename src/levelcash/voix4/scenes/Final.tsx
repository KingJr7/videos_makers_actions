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
      <LcLabel at={35.2} tone="green">
        ET TOI ?
      </LcLabel>
    </div>

    <div style={{ position: "absolute", top: 300, left: 78, width: 930 }}>
      <LCMask at={35.38}>
        <div
          style={{
            fontSize: 56,
            fontWeight: 800,
            lineHeight: 1,
            letterSpacing: "0.02em",
            color: LC.muted,
          }}
        >
          TU CONNAIS
        </div>
      </LCMask>
      <LCMask at={35.62}>
        <div
          style={{
            marginTop: 2,
            display: "flex",
            alignItems: "center",
            gap: 12,
            fontSize: 102,
            fontWeight: 800,
            lineHeight: 0.96,
            letterSpacing: "-0.055em",
            color: LC.ink,
          }}
        >
          <LcHighlight style={{ padding: "0 20px 8px" }}>
            D’AUTRES APPS ?
          </LcHighlight>
        </div>
      </LCMask>
      <LCMask at={36.35}>
        <div
          style={{
            marginTop: 16,
            fontSize: 34,
            fontWeight: 700,
            letterSpacing: "0.03em",
            color: LC.muted,
          }}
        >
          ÉCRIS-LES EN COMMENTAIRE.
        </div>
      </LCMask>
    </div>

    <LCReveal
      at={37.45}
      fromY={24}
      style={{ position: "absolute", top: 654, left: 78, width: 924 }}
    >
      <div
        style={{
          height: 138,
          borderRadius: 28,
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
            width: 58,
            height: 58,
            borderRadius: 18,
            background: LC.greenSoft,
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            flexShrink: 0,
          }}
        >
          <IconComment size={30} color={LC.greenDark} />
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
              marginTop: 4,
              fontSize: 27,
              fontWeight: 800,
              letterSpacing: "-0.03em",
              color: LC.ink,
            }}
          >
            Les apps que tu utilises déjà.
          </div>
        </div>
        <IconSend size={26} color={LC.greenDark} />
      </div>
    </LCReveal>

    <LCReveal
      at={38.25}
      fromY={30}
      fromScale={0.98}
      style={{ position: "absolute", top: 834, left: 70, width: 940 }}
    >
      <div
        style={{
          height: 218,
          borderRadius: 32,
          background: LC.ink,
          boxShadow: "0 30px 70px rgba(6,6,15,0.20)",
          padding: "24px 28px 26px",
          position: "relative",
          overflow: "hidden",
        }}
      >
        <div
          style={{
            position: "absolute",
            right: -60,
            top: -90,
            width: 250,
            height: 250,
            borderRadius: "50%",
            border: `1px solid ${LC.green}`,
            opacity: 0.24,
          }}
        />
        <div
          style={{
            fontSize: 12,
            fontWeight: 800,
            letterSpacing: "0.18em",
            color: "rgba(255,255,255,0.52)",
          }}
        >
          TU VEUX UN TUTO ?
        </div>
        <div
          style={{
            marginTop: 12,
            display: "flex",
            alignItems: "center",
            gap: 14,
            flexWrap: "wrap",
          }}
        >
          <span
            style={{
              fontSize: 34,
              fontWeight: 800,
              letterSpacing: "-0.03em",
              color: LC.white,
            }}
          >
            ÉCRIS
          </span>
          <span
            style={{
              display: "inline-flex",
              alignItems: "center",
              height: 76,
              padding: "0 26px",
              borderRadius: 22,
              background: LC.green,
              color: LC.ink,
              fontSize: 42,
              fontWeight: 800,
              letterSpacing: "-0.03em",
            }}
          >
            « COURS »
          </span>
          <span
            style={{
              fontSize: 30,
              fontWeight: 800,
              letterSpacing: "0.02em",
              color: LC.white,
            }}
          >
            EN COMMENTAIRE.
          </span>
        </div>
      </div>
    </LCReveal>

    <div style={{ position: "absolute", top: 1110, left: 84 }}>
      <LcFootnote at={41.35}>
        JE TE RÉPONDS EN COMMENTAIRE.{" "}
        <LcHighlight style={{ padding: "0 8px 2px" }}>À TOI DE JOUER.</LcHighlight>
      </LcFootnote>
    </div>
  </AbsoluteFill>
);
