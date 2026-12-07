import React from "react";
import { AbsoluteFill } from "remotion";
import { LC, LC_FONT } from "../../theme";
import { LCMask, LCReveal } from "../../components/Motion";
import { IconArrow } from "../../components/Icons";
import { LcFootnote, LcLabel, LcRule } from "../../components/Ui";

export const SceneCompetition: React.FC = () => (
  <AbsoluteFill style={{ fontFamily: LC_FONT }}>
    <div style={{ position: "absolute", top: 218, left: 80 }}>
      <LcLabel at={3.16} tone="dark">
        LE PARADOXE
      </LcLabel>
    </div>

    <LCReveal
      at={3.2}
      fromY={40}
      fromScale={0.97}
      style={{ position: "absolute", top: 306, left: 70, width: 940 }}
    >
      <div
        style={{
          position: "relative",
          overflow: "hidden",
          borderRadius: 40,
          background: "linear-gradient(145deg, #06060F 0%, #10131C 100%)",
          boxShadow: "0 46px 96px rgba(6,6,15,0.26)",
          padding: "48px 52px 44px",
          height: 692,
        }}
      >
        <div
          style={{
            position: "absolute",
            width: 430,
            height: 430,
            borderRadius: "50%",
            border: `1px solid ${LC.green}`,
            opacity: 0.22,
            right: -190,
            top: -130,
          }}
        />
        <div
          style={{
            position: "absolute",
            width: 14,
            height: 14,
            borderRadius: 4,
            background: LC.green,
            right: 52,
            top: 50,
            transform: "rotate(18deg)",
          }}
        />
        <div
          style={{
            display: "flex",
            alignItems: "center",
            justifyContent: "space-between",
            color: "rgba(255,255,255,0.48)",
            fontSize: 13,
            fontWeight: 700,
            letterSpacing: "0.18em",
          }}
        >
          <span>CE QUE PERSONNE NE VEUT FAIRE</span>
          <span>01</span>
        </div>

        <div style={{ marginTop: 86 }}>
          <LCMask at={3.26}>
            <div
              style={{
                fontSize: 106,
                fontWeight: 800,
                lineHeight: 0.95,
                letterSpacing: "-0.06em",
                wordSpacing: "0.12em",
                color: LC.white,
              }}
            >
              ENNUYEUX.
            </div>
          </LCMask>
          <div style={{ marginTop: 34 }}>
            <LcRule at={4.25} width={92} color={LC.green} />
          </div>
          <LCMask at={4.36}>
            <div
              style={{
                marginTop: 26,
                fontSize: 62,
                fontWeight: 800,
                lineHeight: 1.02,
                letterSpacing: "-0.05em",
                wordSpacing: "0.1em",
                color: LC.green,
              }}
            >
              PEU DE
              <br />
              CONCURRENCE.
            </div>
          </LCMask>
        </div>

        <div
          style={{
            position: "absolute",
            left: 52,
            right: 52,
            bottom: 44,
            display: "flex",
            alignItems: "center",
            gap: 16,
          }}
        >
          <IconArrow size={26} color={LC.green} />
          <span
            style={{
              fontSize: 17,
              fontWeight: 600,
              lineHeight: 1.3,
              letterSpacing: "0.02em",
              color: "rgba(255,255,255,0.58)",
            }}
          >
            C’est exactement là que se trouve l’argent.
          </span>
        </div>
      </div>
    </LCReveal>

    <div style={{ position: "absolute", top: 1118, left: 84 }}>
      <LcFootnote at={5.55}>MOINS DE MONDE. PLUS DE PLACE POUR TOI.</LcFootnote>
    </div>
  </AbsoluteFill>
);
