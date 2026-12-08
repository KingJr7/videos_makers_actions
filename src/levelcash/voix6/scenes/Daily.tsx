import React from "react";
import { AbsoluteFill } from "remotion";
import { LC, LC_FONT } from "../../theme";
import { LCMask, LCReveal } from "../../components/Motion";
import { IconArrow, IconBolt, IconCash, IconSpark } from "../../components/Icons";
import { LcFootnote, LcHighlight, LcLabel } from "../../components/Ui";

const topics = [
  { label: "IDÉES", Icon: IconSpark },
  { label: "CONSEILS", Icon: IconBolt },
  { label: "BUSINESS", Icon: IconCash },
];

export const SceneDaily: React.FC = () => (
  <AbsoluteFill style={{ fontFamily: LC_FONT }}>
    <div
      style={{
        position: "absolute",
        right: -18,
        top: 150,
        fontSize: 400,
        lineHeight: 0.8,
        fontWeight: 800,
        letterSpacing: "-0.09em",
        color: LC.green,
        opacity: 0.08,
      }}
    >
      +
    </div>

    <div style={{ position: "absolute", top: 218, left: 80 }}>
      <LcLabel at={6.45} tone="green">
        TOUS LES JOURS
      </LcLabel>
    </div>

    <div style={{ position: "absolute", top: 300, left: 78, width: 930 }}>
      <LCMask at={6.6}>
        <div
          style={{
            fontSize: 98,
            fontWeight: 800,
            lineHeight: 0.94,
            letterSpacing: "-0.06em",
            wordSpacing: "0.06em",
            color: LC.ink,
          }}
        >
          BUSINESS.
        </div>
      </LCMask>
      <LCMask at={7.32}>
        <div
          style={{
            marginTop: 10,
            fontSize: 56,
            fontWeight: 800,
            lineHeight: 1,
            letterSpacing: "-0.04em",
            color: LC.greenDark,
          }}
        >
          TOUS LES JOURS.
        </div>
      </LCMask>
    </div>

    <div
      style={{
        position: "absolute",
        top: 596,
        left: 70,
        width: 940,
        display: "flex",
        gap: 14,
      }}
    >
      {topics.map(({ label, Icon }, index) => (
        <LCReveal
          key={label}
          at={7.9 + index * 0.14}
          fromY={22}
          style={{ flex: 1 }}
        >
          <div
            style={{
              height: 162,
              boxSizing: "border-box",
              borderRadius: 26,
              background: "rgba(255,255,255,0.92)",
              border: "1px solid rgba(6,6,15,0.09)",
              boxShadow: LC.shadowSoft,
              padding: "20px 18px",
              display: "flex",
              flexDirection: "column",
              justifyContent: "space-between",
            }}
          >
            <div
              style={{
                width: 50,
                height: 50,
                borderRadius: 16,
                background: LC.greenSoft,
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
              }}
            >
              <Icon size={27} color={LC.greenDark} />
            </div>
            <div
              style={{
                fontSize: 14,
                fontWeight: 800,
                letterSpacing: "0.12em",
                color: LC.ink,
              }}
            >
              {label}
            </div>
          </div>
        </LCReveal>
      ))}
    </div>

    <LCReveal
      at={9.55}
      fromY={26}
      style={{ position: "absolute", top: 826, left: 70, width: 940 }}
    >
      <div
        style={{
          height: 126,
          boxSizing: "border-box",
          borderRadius: 32,
          background: LC.ink,
          boxShadow: "0 30px 70px rgba(6,6,15,0.20)",
          padding: "0 28px",
          display: "flex",
          alignItems: "center",
          justifyContent: "space-between",
          gap: 18,
          position: "relative",
          overflow: "hidden",
        }}
      >
        <div
          style={{
            position: "absolute",
            right: -40,
            top: -80,
            width: 220,
            height: 220,
            borderRadius: "50%",
            border: `1px solid ${LC.green}`,
            opacity: 0.22,
          }}
        />
        <div>
          <div
            style={{
              fontSize: 11,
              fontWeight: 800,
              letterSpacing: "0.18em",
              color: "rgba(255,255,255,0.48)",
            }}
          >
            POUR NE RIEN MANQUER
          </div>
          <div
            style={{
              marginTop: 5,
              fontSize: 34,
              fontWeight: 800,
              letterSpacing: "-0.03em",
              color: LC.white,
            }}
          >
            ABONNE-TOI.
          </div>
        </div>
        <div
          style={{
            height: 58,
            padding: "0 20px",
            borderRadius: 100,
            background: LC.green,
            display: "flex",
            alignItems: "center",
            gap: 10,
            fontSize: 14,
            fontWeight: 800,
            letterSpacing: "0.06em",
            color: LC.ink,
            flexShrink: 0,
          }}
        >
          SUIVRE
          <IconArrow size={18} color={LC.ink} />
        </div>
      </div>
    </LCReveal>

    <div style={{ position: "absolute", top: 1000, left: 84 }}>
      <LcFootnote at={10.35}>
        DES IDÉES CONCRÈTES,{" "}
        <LcHighlight style={{ padding: "0 7px 2px" }}>CHAQUE JOUR.</LcHighlight>
      </LcFootnote>
    </div>
  </AbsoluteFill>
);
