import React from "react";
import {
  AbsoluteFill,
  interpolate,
  useCurrentFrame,
  useVideoConfig,
} from "remotion";
import { LC, LC_FONT } from "../../theme";
import { LCMask, LCReveal } from "../../components/Motion";
import { IconArrow, IconCheck, IconSearch } from "../../components/Icons";
import { LcLabel } from "../../components/Ui";

export const SceneHowTo: React.FC<{ from: number }> = ({ from }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const typed = Math.floor(
    interpolate(
      frame,
      [(from + 0.55) * fps, (from + 1.45) * fps],
      [0, 9],
      { extrapolateLeft: "clamp", extrapolateRight: "clamp" },
    ),
  );
  const text = "LevelCash".slice(0, typed);
  const cursor = Math.floor(frame / 8) % 2 === 0 ? 1 : 0.22;

  return (
    <AbsoluteFill style={{ fontFamily: LC_FONT }}>
      <div
        style={{
          position: "absolute",
          right: -18,
          top: 140,
          fontSize: 360,
          lineHeight: 0.8,
          fontWeight: 800,
          letterSpacing: "-0.09em",
          color: LC.green,
          opacity: 0.07,
        }}
      >
        1
      </div>

      <div style={{ position: "absolute", top: 218, left: 80 }}>
        <LcLabel at={from + 0.12} tone="green">
          ÉTAPE 1
        </LcLabel>
      </div>

      <div style={{ position: "absolute", top: 300, left: 78, width: 930 }}>
        <LCMask at={from + 0.25}>
          <div
            style={{
              fontSize: 62,
              fontWeight: 800,
              lineHeight: 1,
              letterSpacing: "-0.045em",
              color: LC.ink,
            }}
          >
            OUVRE GOOGLE.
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
              fontSize: 88,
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
        at={from + 1.2}
        fromY={28}
        style={{ position: "absolute", top: 632, left: 78, width: 924 }}
      >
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
      </LCReveal>

      <LCReveal
        at={from + 2.2}
        fromY={24}
        fromScale={0.98}
        style={{ position: "absolute", top: 852, left: 78, width: 924 }}
      >
        <div
          style={{
            boxSizing: "border-box",
            borderRadius: 26,
            background: LC.greenSoft,
            border: "1.5px solid rgba(92,200,100,0.45)",
            padding: "20px 24px",
            display: "flex",
            alignItems: "center",
            gap: 18,
          }}
        >
          <div
            style={{
              width: 64,
              height: 64,
              borderRadius: 19,
              background: LC.white,
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              boxShadow: LC.shadowSoft,
              flexShrink: 0,
            }}
          >
            <span
              style={{
                fontSize: 30,
                fontWeight: 800,
                color: LC.greenDark,
              }}
            >
              L
            </span>
          </div>
          <div style={{ flex: 1 }}>
            <div
              style={{
                fontSize: 28,
                fontWeight: 800,
                letterSpacing: "-0.03em",
                color: LC.ink,
              }}
            >
              levelcash
            </div>
            <div
              style={{
                marginTop: 3,
                fontSize: 16,
                fontWeight: 600,
                color: LC.muted,
              }}
            >
              Le premier résultat
            </div>
          </div>
          <div
            style={{
              display: "flex",
              alignItems: "center",
              gap: 8,
              background: LC.green,
              borderRadius: 100,
              padding: "8px 14px",
              fontSize: 13,
              fontWeight: 800,
              letterSpacing: "0.08em",
              color: LC.ink,
            }}
          >
            <IconCheck size={16} color={LC.ink} />
            CLIQUER
          </div>
        </div>
      </LCReveal>
    </AbsoluteFill>
  );
};
