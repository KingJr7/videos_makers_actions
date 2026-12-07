import React from "react";
import { AbsoluteFill } from "remotion";
import { LC, LC_FONT } from "../../theme";
import { LCMask, LCReveal } from "../../components/Motion";
import { IconPhone, IconStudent } from "../../components/Icons";
import { LcFootnote, LcHighlight, LcLabel } from "../../components/Ui";

const items = [
  { index: "01", label: "CHAISES", at: 9.18, active: false },
  { index: "02", label: "OUTILS", at: 9.5, active: false },
  { index: "03", label: "???", at: 9.82, active: true },
];

export const SceneTease: React.FC = () => (
  <AbsoluteFill style={{ fontFamily: LC_FONT }}>
    <div
      style={{
        position: "absolute",
        right: 42,
        top: 216,
        fontSize: 360,
        lineHeight: 0.8,
        fontWeight: 800,
        letterSpacing: "-0.08em",
        color: LC.green,
        opacity: 0.1,
      }}
    >
      3
    </div>

    <div style={{ position: "absolute", top: 218, left: 80 }}>
      <LcLabel at={6.55} tone="green">
        LE #3
      </LcLabel>
    </div>

    <div style={{ position: "absolute", top: 308, left: 78, width: 920 }}>
      <LCMask at={6.72}>
        <div
          style={{
            fontSize: 72,
            fontWeight: 800,
            lineHeight: 1,
            letterSpacing: "-0.045em",
            wordSpacing: "0.12em",
            color: LC.ink,
          }}
        >
          CELUI QUE JE
        </div>
      </LCMask>
      <LCMask at={7.08}>
        <div
          style={{
            marginTop: 4,
            fontSize: 104,
            fontWeight: 800,
            lineHeight: 0.98,
            letterSpacing: "-0.055em",
            wordSpacing: "0.1em",
            color: LC.ink,
          }}
        >
          RECOMMANDE.
        </div>
      </LCMask>
    </div>

    <LCReveal
      at={7.7}
      fromY={38}
      fromScale={0.97}
      style={{ position: "absolute", top: 590, left: 70, width: 940 }}
    >
      <div
        style={{
          height: 322,
          borderRadius: 34,
          background: "rgba(255,255,255,0.9)",
          border: "1px solid rgba(6,6,15,0.09)",
          boxShadow: "0 30px 72px rgba(6,6,15,0.10)",
          padding: "0 32px",
          display: "flex",
          alignItems: "center",
          gap: 24,
          position: "relative",
          overflow: "hidden",
        }}
      >
        <div
          style={{
            position: "absolute",
            left: 0,
            top: 28,
            bottom: 28,
            width: 7,
            borderRadius: 7,
            background: LC.green,
          }}
        />
        <div
          style={{
            width: 92,
            height: 92,
            borderRadius: 26,
            background: LC.greenSoft,
            border: "1px solid rgba(92,200,100,0.28)",
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            flexShrink: 0,
          }}
        >
          <IconStudent size={46} color={LC.greenDark} />
        </div>
        <div style={{ flex: 1 }}>
          <div
            style={{
              fontSize: 12,
              fontWeight: 800,
              letterSpacing: "0.17em",
              color: LC.greenDark,
            }}
          >
            POUR LES ÉTUDIANTS
          </div>
          <div
            style={{
              marginTop: 10,
              fontSize: 46,
              fontWeight: 800,
              lineHeight: 1.06,
              letterSpacing: "-0.045em",
              color: LC.ink,
            }}
          >
            QUI VEULENT GAGNER
            <br />
            DEPUIS LEUR TÉLÉPHONE.
          </div>
        </div>
        <div
          style={{
            width: 76,
            height: 76,
            borderRadius: "50%",
            background: LC.ink,
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            flexShrink: 0,
          }}
        >
          <IconPhone size={34} color={LC.green} />
        </div>
      </div>
    </LCReveal>

    <div
      style={{
        position: "absolute",
        top: 972,
        left: 78,
        width: 924,
        display: "flex",
        gap: 14,
      }}
    >
      {items.map((item) => (
        <LCReveal key={item.index} at={item.at} fromY={22} style={{ flex: 1 }}>
          <div
            style={{
              height: 126,
              borderRadius: 24,
              border: `1.5px solid ${
                item.active ? "rgba(92,200,100,0.75)" : "rgba(6,6,15,0.09)"
              }`,
              background: item.active ? LC.green : "rgba(255,255,255,0.82)",
              boxShadow: item.active
                ? "0 18px 40px rgba(92,200,100,0.20)"
                : LC.shadowSoft,
              padding: "18px 18px 16px",
              display: "flex",
              flexDirection: "column",
              justifyContent: "space-between",
            }}
          >
            <div
              style={{
                fontSize: 11,
                fontWeight: 800,
                letterSpacing: "0.16em",
                color: item.active ? "rgba(6,6,15,0.62)" : LC.faint,
              }}
            >
              {item.index}
            </div>
            <div
              style={{
                fontSize: 26,
                fontWeight: 800,
                letterSpacing: "-0.03em",
                color: LC.ink,
              }}
            >
              {item.label}
            </div>
          </div>
        </LCReveal>
      ))}
    </div>

    <div style={{ position: "absolute", top: 1188, left: 84 }}>
      <LcFootnote at={10.25}>
        <span style={{ display: "inline-flex", alignItems: "center", gap: 8 }}>
          LE #3 EST <LcHighlight style={{ padding: "0 8px 2px" }}>UNE APP</LcHighlight>.
        </span>
      </LcFootnote>
    </div>
  </AbsoluteFill>
);
