import React from "react";
import { AbsoluteFill } from "remotion";
import { LC, LC_FONT } from "../../theme";
import { LCMask, LCReveal } from "../../components/Motion";
import { IconCalendar, IconSpark } from "../../components/Icons";
import { LcFootnote, LcHighlight, LcLabel } from "../../components/Ui";

export const SceneDaily: React.FC = () => (
  <AbsoluteFill style={{ fontFamily: LC_FONT }}>
    <div style={{ position: "absolute", top: 218, left: 80 }}>
      <LcLabel at={6.7} tone="green">
        CHAQUE JOUR
      </LcLabel>
    </div>

    <div style={{ position: "absolute", top: 306, left: 78, width: 930 }}>
      <LCMask at={6.86}>
        <div
          style={{
            fontSize: 114,
            fontWeight: 800,
            lineHeight: 0.94,
            letterSpacing: "-0.06em",
            wordSpacing: "0.1em",
            color: LC.ink,
          }}
        >
          1 IDÉE.
        </div>
      </LCMask>
      <LCMask at={7.18}>
        <div
          style={{
            marginTop: 3,
            fontSize: 114,
            fontWeight: 800,
            lineHeight: 0.94,
            letterSpacing: "-0.06em",
            wordSpacing: "0.1em",
            color: LC.ink,
            display: "flex",
            alignItems: "center",
            gap: 14,
          }}
        >
          <LcHighlight style={{ padding: "0 20px 8px" }}>1 REVENU.</LcHighlight>
        </div>
      </LCMask>
      <LCMask at={8.15}>
        <div
          style={{
            marginTop: 16,
            fontSize: 42,
            fontWeight: 700,
            letterSpacing: "0.04em",
            color: LC.muted,
          }}
        >
          POUR GAGNER EN LIGNE.
        </div>
      </LCMask>
    </div>

    <LCReveal
      at={7.9}
      fromY={30}
      fromScale={0.98}
      style={{ position: "absolute", top: 748, left: 70, width: 940 }}
    >
      <div
        style={{
          height: 236,
          borderRadius: 34,
          background: "rgba(255,255,255,0.92)",
          border: "1px solid rgba(6,6,15,0.09)",
          boxShadow: "0 28px 68px rgba(6,6,15,0.09)",
          padding: "28px 30px",
          display: "flex",
          alignItems: "center",
          gap: 24,
        }}
      >
        <div
          style={{
            width: 92,
            height: 92,
            borderRadius: 28,
            background: LC.greenSoft,
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            flexShrink: 0,
          }}
        >
          <IconCalendar size={48} color={LC.greenDark} />
        </div>
        <div style={{ flex: 1 }}>
          <div
            style={{
              fontSize: 12,
              fontWeight: 800,
              letterSpacing: "0.17em",
              color: LC.faint,
            }}
          >
            ICI, ON TE MONTRE
          </div>
          <div
            style={{
              marginTop: 7,
              fontSize: 36,
              fontWeight: 800,
              lineHeight: 1.04,
              letterSpacing: "-0.04em",
              color: LC.ink,
            }}
          >
            Des moyens concrets de te faire de l’argent.
          </div>
        </div>
      </div>
    </LCReveal>

    <LCReveal
      at={9.38}
      fromY={20}
      fromScale={0.96}
      style={{ position: "absolute", top: 1030, left: 78 }}
    >
      <div
        style={{
          display: "inline-flex",
          alignItems: "center",
          gap: 14,
          height: 86,
          padding: "0 30px 0 24px",
          borderRadius: 100,
          background: LC.ink,
          boxShadow: "0 24px 54px rgba(6,6,15,0.18)",
        }}
      >
        <div
          style={{
            width: 46,
            height: 46,
            borderRadius: "50%",
            background: LC.green,
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
          }}
        >
          <IconSpark size={24} color={LC.ink} />
        </div>
        <span
          style={{
            fontSize: 28,
            fontWeight: 800,
            letterSpacing: "0.02em",
            color: LC.white,
          }}
        >
          ABONNE-TOI
        </span>
      </div>
    </LCReveal>

    <div style={{ position: "absolute", top: 1168, left: 84 }}>
      <LcFootnote at={9.8}>POUR NE PAS RATER LES PROCHAINES IDÉES.</LcFootnote>
    </div>
  </AbsoluteFill>
);
