import React from "react";
import {
  AbsoluteFill,
  interpolate,
  useCurrentFrame,
  useVideoConfig,
} from "remotion";
import { LC, LC_FONT } from "../../theme";
import { LCMask, LCReveal } from "../../components/Motion";
import { IconArrow, IconSearch, LevelMark } from "../../components/Icons";
import { LcFootnote, LcLabel } from "../../components/Ui";

export const SceneCta: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const typed = Math.floor(
    interpolate(frame, [29.5 * fps, 30.35 * fps], [0, 9], {
      extrapolateLeft: "clamp",
      extrapolateRight: "clamp",
    }),
  );
  const text = "LevelCash".slice(0, typed);
  const cursor = Math.floor(frame / 8) % 2 === 0 ? 1 : 0.22;

  return (
    <AbsoluteFill style={{ fontFamily: LC_FONT }}>
      <div style={{ position: "absolute", top: 218, left: 80 }}>
        <LcLabel at={27.55} tone="dark">
          TESTE GRATUITEMENT
        </LcLabel>
      </div>

      <div style={{ position: "absolute", top: 300, left: 78, width: 930 }}>
        <LCMask at={27.72}>
          <div
            style={{
              fontSize: 62,
              fontWeight: 800,
              lineHeight: 1,
              letterSpacing: "-0.04em",
              wordSpacing: "0.08em",
              color: LC.ink,
            }}
          >
            VA SUR GOOGLE.
          </div>
        </LCMask>
        <LCMask at={28.55}>
          <div
            style={{
              marginTop: 12,
              fontSize: 54,
              fontWeight: 800,
              lineHeight: 1,
              letterSpacing: "-0.04em",
              color: LC.muted,
            }}
          >
            PUIS TAPE
          </div>
        </LCMask>
        <LCMask at={28.72}>
          <div
            style={{
              marginTop: 2,
              display: "inline-block",
              background: LC.green,
              color: LC.ink,
              borderRadius: 20,
              padding: "2px 18px 9px",
              fontSize: 96,
              fontWeight: 800,
              lineHeight: 0.96,
              letterSpacing: "-0.06em",
              boxShadow: "0 22px 48px rgba(92,200,100,0.22)",
            }}
          >
            LEVELCASH
          </div>
        </LCMask>
      </div>

      <LCReveal
        at={28.85}
        fromY={28}
        style={{ position: "absolute", top: 628, left: 78, width: 924 }}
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
              boxSizing: "border-box",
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
        at={30.9}
        fromY={34}
        fromScale={0.98}
        style={{ position: "absolute", top: 810, left: 70, width: 940 }}
      >
        <div
          style={{
            height: 222,
            boxSizing: "border-box",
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
              <div style={{ display: "flex", alignItems: "center", gap: 12 }}>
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
                Teste la plateforme gratuitement.
              </div>
              <div
                style={{
                  marginTop: 5,
                  fontSize: 14,
                  fontWeight: 700,
                  color: LC.greenDark,
                }}
              >
                SUR GOOGLE
              </div>
            </div>
            <IconArrow size={26} color={LC.greenDark} />
          </div>
        </div>
      </LCReveal>

      <div style={{ position: "absolute", top: 1086, left: 84 }}>
        <LcFootnote at={31.65}>CLIQUE SUR LE PREMIER LIEN.</LcFootnote>
      </div>
    </AbsoluteFill>
  );
};
