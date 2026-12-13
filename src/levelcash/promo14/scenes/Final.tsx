import React from "react";
import {
  AbsoluteFill,
  interpolate,
  useCurrentFrame,
  useVideoConfig,
} from "remotion";
import { LC, LC_FONT } from "../../theme";
import { LCMask, LCReveal } from "../../components/Motion";
import { IconArrowRight, IconComment, LevelMark } from "../../components/Icons";
import { LcLabel } from "../../components/Ui";

export const SceneFinal: React.FC<{ from: number }> = ({ from }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const typed = Math.floor(
    interpolate(
      frame,
      [(from + 4.2) * fps, (from + 5.1) * fps],
      [0, 9],
      { extrapolateLeft: "clamp", extrapolateRight: "clamp" },
    ),
  );
  const text = "LevelCash".slice(0, typed);

  return (
    <AbsoluteFill style={{ fontFamily: LC_FONT }}>
      <div
        style={{
          position: "absolute",
          right: -20,
          top: 136,
          fontSize: 400,
          lineHeight: 0.8,
          fontWeight: 800,
          letterSpacing: "-0.09em",
          color: LC.green,
          opacity: 0.07,
        }}
      >
        LC
      </div>

      <div style={{ position: "absolute", top: 218, left: 80 }}>
        <LcLabel at={from + 0.12} tone="dark">
          À TOI DE JOUER
        </LcLabel>
      </div>

      <div style={{ position: "absolute", top: 300, left: 78, width: 930 }}>
        <LCMask at={from + 0.25}>
          <div
            style={{
              fontSize: 66,
              fontWeight: 800,
              lineHeight: 0.98,
              letterSpacing: "-0.05em",
              color: LC.ink,
            }}
          >
            ARRÊTE LES COTES DE 2.
          </div>
        </LCMask>
        <LCMask at={from + 0.8}>
          <div
            style={{
              marginTop: 6,
              display: "inline-block",
              background: LC.green,
              color: LC.ink,
              borderRadius: 20,
              padding: "2px 18px 9px",
              fontSize: 64,
              fontWeight: 800,
              lineHeight: 0.98,
              letterSpacing: "-0.05em",
              boxShadow: "0 20px 44px rgba(92,200,100,0.22)",
            }}
          >
            COMMENCE À INVESTIR.
          </div>
        </LCMask>
      </div>

      <LCReveal
        at={from + 1.6}
        fromY={30}
        fromScale={0.98}
        style={{ position: "absolute", top: 588, left: 70, width: 940 }}
      >
        <div
          style={{
            boxSizing: "border-box",
            borderRadius: 34,
            background: "rgba(255,255,255,0.94)",
            border: "1px solid rgba(6,6,15,0.09)",
            boxShadow: "0 32px 74px rgba(6,6,15,0.10)",
            padding: "28px 32px",
          }}
        >
          <div style={{ display: "flex", alignItems: "center", gap: 16 }}>
            <div
              style={{
                width: 70,
                height: 70,
                borderRadius: 20,
                background: LC.greenSoft,
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
                flexShrink: 0,
              }}
            >
              <IconComment size={36} color={LC.greenDark} />
            </div>
            <div style={{ flex: 1 }}>
              <div
                style={{
                  fontSize: 11,
                  fontWeight: 800,
                  letterSpacing: "0.16em",
                  color: LC.faint,
                }}
              >
                DIS-MOI EN COMMENTAIRE
              </div>
              <div
                style={{
                  marginTop: 6,
                  fontSize: 30,
                  fontWeight: 800,
                  letterSpacing: "-0.035em",
                  lineHeight: 1.1,
                  color: LC.ink,
                }}
              >
                Tu connais des plateformes similaires ?
              </div>
            </div>
          </div>
          <div style={{ marginTop: 20, display: "flex", gap: 12 }}>
            {["OUI", "NON"].map((answer) => (
              <div
                key={answer}
                style={{
                  flex: 1,
                  borderRadius: 100,
                  background: answer === "OUI" ? LC.green : LC.ink,
                  color: answer === "OUI" ? LC.ink : LC.white,
                  padding: "13px 0 15px",
                  textAlign: "center",
                  fontSize: 24,
                  fontWeight: 800,
                  letterSpacing: "0.08em",
                }}
              >
                {answer}
              </div>
            ))}
          </div>
        </div>
      </LCReveal>

      <LCReveal
        at={from + 3.2}
        fromY={24}
        style={{ position: "absolute", top: 934, left: 70, width: 940 }}
      >
        <div
          style={{
            boxSizing: "border-box",
            borderRadius: 28,
            background: LC.ink,
            padding: "20px 24px",
            display: "flex",
            alignItems: "center",
            gap: 16,
          }}
        >
          <LevelMark size={52} bg="#FFFFFF" color="#5CC864" radius={14} />
          <div style={{ flex: 1 }}>
            <div
              style={{
                fontSize: 28,
                fontWeight: 800,
                letterSpacing: "-0.03em",
                color: LC.white,
              }}
            >
              {text || "LevelCash"}
              <span
                style={{
                  display: "inline-block",
                  width: 3,
                  height: 26,
                  marginLeft: 3,
                  verticalAlign: "-3px",
                  borderRadius: 2,
                  background: LC.green,
                  opacity: Math.floor(frame / 8) % 2 === 0 ? 1 : 0.2,
                }}
              />
            </div>
            <div
              style={{
                marginTop: 3,
                fontSize: 15,
                fontWeight: 600,
                color: "rgba(255,255,255,0.55)",
              }}
            >
              Recherche LevelCash sur Google.
            </div>
          </div>
          <div
            style={{
              width: 46,
              height: 46,
              borderRadius: "50%",
              background: LC.green,
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              flexShrink: 0,
            }}
          >
            <IconArrowRight size={24} color={LC.ink} />
          </div>
        </div>
      </LCReveal>
    </AbsoluteFill>
  );
};
