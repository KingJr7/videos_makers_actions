import React from "react";
import { AbsoluteFill } from "remotion";
import { LC, LC_FONT } from "../../theme";
import { LCMask, LCReveal } from "../../components/Motion";
import { IconCheck } from "../../components/Icons";
import { LcFootnote, LcHighlight, LcLabel } from "../../components/Ui";

const Star: React.FC<{ size?: number }> = ({ size = 26 }) => (
  <svg width={size} height={size} viewBox="0 0 24 24" style={{ display: "block" }}>
    <path
      d="M12 2.6l2.9 6.2 6.8.8-5 4.6 1.4 6.7-6.1-3.4-6.1 3.4 1.4-6.7-5-4.6 6.8-.8L12 2.6Z"
      fill={LC.green}
    />
  </svg>
);

export const SceneOpinions: React.FC = () => (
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
      ★
    </div>

    <div style={{ position: "absolute", top: 218, left: 80 }}>
      <LcLabel at={14.3} tone="green">
        SUR LA PLATEFORME
      </LcLabel>
    </div>

    <div style={{ position: "absolute", top: 300, left: 78, width: 930 }}>
      <LCMask at={14.48}>
        <div
          style={{
            fontSize: 90,
            fontWeight: 800,
            lineHeight: 0.94,
            letterSpacing: "-0.06em",
            wordSpacing: "0.06em",
            color: LC.ink,
          }}
        >
          DONNE TON AVIS.
        </div>
      </LCMask>
      <LCMask at={15.82}>
        <div
          style={{
            marginTop: 10,
            display: "inline-block",
            background: LC.green,
            color: LC.ink,
            borderRadius: 22,
            padding: "0 20px 9px",
            fontSize: 92,
            fontWeight: 800,
            lineHeight: 0.96,
            letterSpacing: "-0.06em",
            boxShadow: "0 22px 48px rgba(92,200,100,0.22)",
          }}
        >
          SOIS PAYÉ.
        </div>
      </LCMask>
    </div>

    <div
      style={{
        position: "absolute",
        top: 660,
        left: 70,
        width: 940,
        display: "flex",
        gap: 16,
      }}
    >
      <LCReveal at={15.95} fromY={28} style={{ flex: 1.7 }}>
        <div
          style={{
            height: 392,
            boxSizing: "border-box",
            borderRadius: 32,
            background: "rgba(255,255,255,0.94)",
            border: "1px solid rgba(6,6,15,0.09)",
            boxShadow: "0 30px 70px rgba(6,6,15,0.10)",
            padding: "24px 26px",
            display: "flex",
            flexDirection: "column",
            justifyContent: "space-between",
          }}
        >
          <div
            style={{
              display: "flex",
              alignItems: "center",
              justifyContent: "space-between",
            }}
          >
            <div
              style={{
                fontSize: 11,
                fontWeight: 800,
                letterSpacing: "0.17em",
                color: LC.faint,
              }}
            >
              ENTREPRISE / PRODUIT
            </div>
            <div
              style={{
                height: 26,
                padding: "0 10px",
                borderRadius: 100,
                background: LC.greenSoft,
                display: "flex",
                alignItems: "center",
                fontSize: 9,
                fontWeight: 800,
                letterSpacing: "0.1em",
                color: LC.greenDark,
              }}
            >
              AVIS VÉRIFIÉ
            </div>
          </div>

          <div>
            <div
              style={{
                width: 54,
                height: 54,
                borderRadius: 17,
                background: LC.ink,
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
                fontSize: 22,
                fontWeight: 800,
                color: LC.green,
              }}
            >
              A
            </div>
            <div
              style={{
                marginTop: 12,
                fontSize: 24,
                fontWeight: 800,
                letterSpacing: "-0.03em",
                color: LC.ink,
              }}
            >
              Ton expérience compte.
            </div>
            <div
              style={{
                marginTop: 4,
                fontSize: 16,
                fontWeight: 600,
                color: LC.muted,
              }}
            >
              Note l’entreprise et son produit.
            </div>
          </div>

          <div style={{ display: "flex", gap: 5 }}>
            {[0, 1, 2, 3, 4].map((star) => (
              <Star key={star} size={27} />
            ))}
          </div>
        </div>
      </LCReveal>

      <LCReveal at={17.95} fromY={28} style={{ flex: 1 }}>
        <div
          style={{
            height: 392,
            boxSizing: "border-box",
            borderRadius: 32,
            background: LC.ink,
            boxShadow: "0 30px 70px rgba(6,6,15,0.20)",
            padding: "24px 24px",
            display: "flex",
            flexDirection: "column",
            justifyContent: "space-between",
            position: "relative",
            overflow: "hidden",
          }}
        >
          <div
            style={{
              position: "absolute",
              right: -70,
              top: -70,
              width: 230,
              height: 230,
              borderRadius: "50%",
              border: `1px solid ${LC.green}`,
              opacity: 0.22,
            }}
          />
          <div
            style={{
              width: 56,
              height: 56,
              borderRadius: 18,
              background: LC.green,
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
            }}
          >
            <IconCheck size={30} color={LC.ink} />
          </div>
          <div>
            <div
              style={{
                fontSize: 11,
                fontWeight: 800,
                letterSpacing: "0.18em",
                color: "rgba(255,255,255,0.46)",
              }}
            >
              POUR CHAQUE AVIS
            </div>
            <div
              style={{
                marginTop: 6,
                fontSize: 54,
                fontWeight: 800,
                lineHeight: 0.92,
                letterSpacing: "-0.055em",
                color: LC.green,
              }}
            >
              TU ES
              <br />
              PAYÉ.
            </div>
          </div>
          <div
            style={{
              fontSize: 13,
              fontWeight: 700,
              lineHeight: 1.25,
              color: "rgba(255,255,255,0.58)",
            }}
          >
            TON AVIS A UNE VRAIE VALEUR.
          </div>
        </div>
      </LCReveal>
    </div>

    <div style={{ position: "absolute", top: 1100, left: 84 }}>
      <LcFootnote at={18.35}>
        DONNE TON AVIS.{" "}
        <LcHighlight style={{ padding: "0 7px 2px" }}>GAGNE POUR ÇA.</LcHighlight>
      </LcFootnote>
    </div>
  </AbsoluteFill>
);
