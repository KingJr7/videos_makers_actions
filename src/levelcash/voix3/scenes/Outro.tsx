import React from "react";
import {
  AbsoluteFill,
  interpolate,
  useCurrentFrame,
  useVideoConfig,
} from "remotion";
import { LC, LC_FONT } from "../../theme";
import { LCMask, LCReveal } from "../../components/Motion";
import {
  IconArrow,
  IconChair,
  IconSearch,
  IconTools,
  LevelMark,
} from "../../components/Icons";
import { LcFootnote, LcHighlight, LcLabel } from "../../components/Ui";

const choices = [
  { index: "01", label: "CHAISES", icon: <IconChair size={44} color={LC.ink} /> },
  { index: "02", label: "OUTILS", icon: <IconTools size={44} color={LC.ink} /> },
  {
    index: "03",
    label: "LEVELCASH",
    icon: <LevelMark size={44} />,
  },
];

export const SceneCta: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const typed = Math.floor(
    interpolate(frame, [64.35 * fps, 65.15 * fps], [0, 9], {
      extrapolateLeft: "clamp",
      extrapolateRight: "clamp",
    }),
  );
  const text = "LevelCash".slice(0, typed);
  const cursor = Math.floor(frame / 8) % 2 === 0 ? 1 : 0.22;

  return (
    <AbsoluteFill style={{ fontFamily: LC_FONT }}>
      <div style={{ position: "absolute", top: 218, left: 80 }}>
        <LcLabel at={62.52} tone="dark">
          LE DÉPART
        </LcLabel>
      </div>

      <div style={{ position: "absolute", top: 300, left: 78, width: 930 }}>
        <LCMask at={62.66}>
          <div
            style={{
              fontSize: 66,
              fontWeight: 800,
              lineHeight: 1,
              letterSpacing: "-0.04em",
              wordSpacing: "0.12em",
              color: LC.ink,
            }}
          >
            CHERCHE
          </div>
        </LCMask>
        <LCMask at={62.9}>
          <div
            style={{
              marginTop: 2,
              display: "inline-block",
              background: LC.green,
              color: LC.ink,
              borderRadius: 22,
              padding: "2px 20px 10px",
              fontSize: 106,
              fontWeight: 800,
              lineHeight: 0.98,
              letterSpacing: "-0.06em",
              boxShadow: "0 22px 48px rgba(92,200,100,0.22)",
            }}
          >
            LEVELCASH
          </div>
        </LCMask>
        <LCMask at={63.7}>
          <div
            style={{
              marginTop: 10,
              fontSize: 62,
              fontWeight: 800,
              lineHeight: 1,
              letterSpacing: "-0.04em",
              wordSpacing: "0.1em",
              color: LC.ink,
            }}
          >
            SUR GOOGLE.
          </div>
        </LCMask>
      </div>

      <LCReveal
        at={64.08}
        fromY={28}
        style={{ position: "absolute", top: 666, left: 78, width: 924 }}
      >
        <div style={{ height: 110 }}>
          <div
            style={{
              marginBottom: 10,
              fontSize: 11,
              fontWeight: 800,
              letterSpacing: "0.18em",
              color: LC.faint,
            }}
          >
            GOOGLE
          </div>
          <div
            style={{
              height: 86,
              borderRadius: 28,
              background: "rgba(255,255,255,0.94)",
              border: "1.5px solid rgba(6,6,15,0.11)",
              boxShadow: "0 26px 62px rgba(6,6,15,0.10)",
              display: "flex",
              alignItems: "center",
              gap: 16,
              padding: "0 22px",
            }}
          >
            <IconSearch size={30} color={LC.greenDark} />
            <div
              style={{
                flex: 1,
                fontSize: 28,
                fontWeight: 700,
                letterSpacing: "-0.02em",
                color: text ? LC.ink : LC.faint,
              }}
            >
              {text || "Rechercher"}
              {text ? (
                <span
                  style={{
                    display: "inline-block",
                    width: 3,
                    height: 30,
                    marginLeft: 4,
                    verticalAlign: "-5px",
                    borderRadius: 2,
                    background: LC.greenDark,
                    opacity: cursor,
                  }}
                />
              ) : null}
            </div>
            <div
              style={{
                width: 38,
                height: 38,
                borderRadius: "50%",
                background: LC.greenSoft,
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
              }}
            >
              <IconArrow size={20} color={LC.greenDark} />
            </div>
          </div>
        </div>
      </LCReveal>

      <LCReveal
        at={65.45}
        fromY={34}
        fromScale={0.98}
        style={{ position: "absolute", top: 848, left: 70, width: 940 }}
      >
        <div
          style={{
            height: 216,
            borderRadius: 30,
            background: "rgba(255,255,255,0.94)",
            border: "1.5px solid rgba(92,200,100,0.55)",
            boxShadow: "0 32px 72px rgba(6,6,15,0.11)",
            padding: "26px 26px 24px",
            position: "relative",
            overflow: "hidden",
          }}
        >
          <div
            style={{
              position: "absolute",
              left: 0,
              top: 24,
              bottom: 24,
              width: 7,
              borderRadius: 7,
              background: LC.green,
            }}
          />
          <div
            style={{
              display: "flex",
              alignItems: "center",
              gap: 20,
              paddingLeft: 10,
            }}
          >
            <div
              style={{
                width: 70,
                height: 70,
                borderRadius: 20,
                background: LC.ink,
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
                flexShrink: 0,
              }}
            >
              <LevelMark size={48} bg={LC.ink} radius={12} />
            </div>
            <div style={{ flex: 1 }}>
              <div
                style={{
                  display: "flex",
                  alignItems: "center",
                  gap: 12,
                }}
              >
                <span
                  style={{
                    fontSize: 31,
                    fontWeight: 800,
                    letterSpacing: "-0.03em",
                    color: LC.ink,
                  }}
                >
                  LevelCash
                </span>
                <span
                  style={{
                    height: 28,
                    padding: "0 10px",
                    borderRadius: 100,
                    background: LC.green,
                    display: "flex",
                    alignItems: "center",
                    fontSize: 10,
                    fontWeight: 800,
                    letterSpacing: "0.1em",
                    color: LC.ink,
                  }}
                >
                  PREMIER LIEN
                </span>
              </div>
              <div
                style={{
                  marginTop: 5,
                  fontSize: 18,
                  fontWeight: 600,
                  color: LC.muted,
                }}
              >
                Gagne avec ton avis.
              </div>
              <div
                style={{
                  marginTop: 5,
                  fontSize: 14,
                  fontWeight: 700,
                  color: LC.greenDark,
                }}
              >
                levelcash.app
              </div>
            </div>
            <IconArrow size={26} color={LC.greenDark} />
          </div>
        </div>
      </LCReveal>

      <div style={{ position: "absolute", top: 1110, left: 84 }}>
        <LcFootnote at={66.55}>C’EST LE PREMIER LIEN.</LcFootnote>
      </div>
    </AbsoluteFill>
  );
};

export const SceneFinal: React.FC = () => (
  <AbsoluteFill style={{ fontFamily: LC_FONT }}>
    <div
      style={{
        position: "absolute",
        right: -10,
        top: 150,
        fontSize: 430,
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
      <LcLabel at={68.24} tone="green">
        ET TOI ?
      </LcLabel>
    </div>

    <div style={{ position: "absolute", top: 300, left: 78, width: 930 }}>
      <LCMask at={68.3}>
        <div
          style={{
            fontSize: 54,
            fontWeight: 800,
            lineHeight: 1,
            letterSpacing: "0.02em",
            color: LC.muted,
          }}
        >
          LEQUEL T’A
        </div>
      </LCMask>
      <LCMask at={68.4}>
        <div
          style={{
            marginTop: 2,
            fontSize: 104,
            fontWeight: 800,
            lineHeight: 0.96,
            letterSpacing: "-0.055em",
            wordSpacing: "0.08em",
            color: LC.ink,
          }}
        >
          LE PLUS
        </div>
      </LCMask>
      <LCMask at={68.52}>
        <div
          style={{
            marginTop: 2,
            display: "flex",
            alignItems: "center",
            gap: 12,
            fontSize: 104,
            fontWeight: 800,
            lineHeight: 0.96,
            letterSpacing: "-0.055em",
            color: LC.ink,
          }}
        >
          <LcHighlight style={{ padding: "0 20px 8px" }}>
            SURPRIS ?
          </LcHighlight>
        </div>
      </LCMask>
      <LCMask at={68.68}>
        <div
          style={{
            marginTop: 18,
            fontSize: 30,
            fontWeight: 700,
            letterSpacing: "0.06em",
            color: LC.muted,
          }}
        >
          DIS-MOI.
        </div>
      </LCMask>
    </div>

    <div
      style={{
        position: "absolute",
        top: 790,
        left: 78,
        width: 924,
        display: "flex",
        gap: 14,
      }}
    >
      {choices.map((choice, index) => (
        <LCReveal
          key={choice.index}
          at={68.78 + index * 0.1}
          fromY={26}
          style={{ flex: 1 }}
        >
          <div
            style={{
              height: 184,
              borderRadius: 26,
              background:
                index === choices.length - 1
                  ? LC.green
                  : "rgba(255,255,255,0.9)",
              border: `1.5px solid ${
                index === choices.length - 1
                  ? "rgba(92,200,100,0.45)"
                  : "rgba(6,6,15,0.09)"
              }`,
              boxShadow:
                index === choices.length - 1
                  ? "0 20px 44px rgba(92,200,100,0.22)"
                  : LC.shadowSoft,
              padding: "18px 18px 16px",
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
              <span
                style={{
                  fontSize: 11,
                  fontWeight: 800,
                  letterSpacing: "0.16em",
                  color:
                    index === choices.length - 1
                      ? "rgba(6,6,15,0.58)"
                      : LC.faint,
                }}
              >
                {choice.index}
              </span>
              {choice.icon}
            </div>
            <div
              style={{
                fontSize: 21,
                fontWeight: 800,
                letterSpacing: "-0.03em",
                color: LC.ink,
              }}
            >
              {choice.label}
            </div>
          </div>
        </LCReveal>
      ))}
    </div>

    <div style={{ position: "absolute", top: 1044, left: 84 }}>
      <LcFootnote at={69.2}>RÉPONDS EN COMMENTAIRE.</LcFootnote>
    </div>
  </AbsoluteFill>
);
