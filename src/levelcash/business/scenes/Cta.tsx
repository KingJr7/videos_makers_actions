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

export const SceneCta: React.FC<{
  from: number;
  to: number;
  typeAt: number;
  resultAt: number;
}> = ({ from, to, typeAt, resultAt }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const typed = Math.floor(
    interpolate(
      frame,
      [(typeAt - 0.05) * fps, (typeAt + 0.78) * fps],
      [0, 9],
      { extrapolateLeft: "clamp", extrapolateRight: "clamp" },
    ),
  );
  const text = "LevelCash".slice(0, typed);
  const cursor = Math.floor(frame / 8) % 2 === 0 ? 1 : 0.22;
  const resAt = Math.min(resultAt, to - 1.6);

  return (
    <AbsoluteFill style={{ fontFamily: LC_FONT }}>
      <div style={{ position: "absolute", top: 218, left: 80 }}>
        <LcLabel at={from + 0.1} tone="dark">
          TESTE GRATUITEMENT
        </LcLabel>
      </div>

      <div style={{ position: "absolute", top: 300, left: 78, width: 930 }}>
        <LCMask at={from + 0.22}>
          <div
            style={{
              fontSize: 60,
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
        <LCMask at={from + 0.9}>
          <div
            style={{
              marginTop: 8,
              fontSize: 44,
              fontWeight: 800,
              lineHeight: 1,
              letterSpacing: "-0.04em",
              color: LC.muted,
            }}
          >
            PUIS TAPE
          </div>
        </LCMask>
        <LCMask at={from + 1.05}>
          <div
            style={{
              marginTop: 2,
              display: "inline-block",
              background: LC.green,
              color: LC.ink,
              borderRadius: 20,
              padding: "2px 18px 9px",
              fontSize: 94,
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
        at={from + 1.15}
        fromY={28}
        style={{ position: "absolute", top: 630, left: 78, width: 924 }}
      >
        <div style={{ height: 108 }}>
          <div
            style={{
              marginBottom: 9,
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
              height: 84,
              boxSizing: "border-box",
              borderRadius: 28,
              background: "rgba(255,255,255,0.94)",
              border: "1.5px solid rgba(6,6,15,0.11)",
              boxShadow: "0 26px 62px rgba(6,6,15,0.10)",
              display: "flex",
              alignItems: "center",
              gap: 15,
              padding: "0 22px",
            }}
          >
            <IconSearch size={29} color={LC.greenDark} />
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
                    height: 29,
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
                width: 37,
                height: 37,
                borderRadius: "50%",
                background: LC.greenSoft,
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
              }}
            >
              <IconArrow size={19} color={LC.greenDark} />
            </div>
          </div>
        </div>
      </LCReveal>

      <LCReveal
        at={Math.max(from + 2.2, resAt)}
        fromY={34}
        fromScale={0.98}
        style={{ position: "absolute", top: 808, left: 70, width: 940 }}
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
        <LcFootnote at={Math.max(from + 2.7, resAt + 0.25)}>
          CLIQUE SUR LE PREMIER LIEN.
        </LcFootnote>
      </div>
    </AbsoluteFill>
  );
};
