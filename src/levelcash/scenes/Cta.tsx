import React from "react";
import {
  AbsoluteFill,
  interpolate,
  spring,
  useCurrentFrame,
  useVideoConfig,
} from "remotion";
import { LC, LC_FONT, lcSnap } from "../theme";
import { LCReveal, LCMask } from "../components/Motion";
import { IconSend, LevelMark } from "../components/Icons";
import { LcLabel } from "../components/Ui";

export const SceneCta: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const typed = Math.floor(
    interpolate(frame, [33.45 * fps, 34.08 * fps], [0, 5], {
      extrapolateLeft: "clamp",
      extrapolateRight: "clamp",
    }),
  );
  const text = "POWER".slice(0, typed);
  const button = spring({
    frame: frame - 34.02 * fps,
    fps,
    config: lcSnap,
  });
  const pulse = interpolate(
    frame,
    [33.3 * fps, 33.44 * fps, 33.68 * fps],
    [1, 1.035, 1],
    { extrapolateLeft: "clamp", extrapolateRight: "clamp" },
  );

  return (
    <AbsoluteFill style={{ fontFamily: LC_FONT }}>
      <div style={{ position: "absolute", top: 220, left: 80 }}>
        <LcLabel at={30.42} tone="green">
          À TOI DE JOUER
        </LcLabel>
      </div>

      <div style={{ position: "absolute", top: 306, left: 78 }}>
        <LCMask at={31.18}>
          <div
            style={{
              fontSize: 84,
              fontWeight: 800,
              lineHeight: 1,
              letterSpacing: "-0.05em",
              wordSpacing: "0.12em",
              color: LC.ink,
            }}
          >
            ÉCRIS
          </div>
        </LCMask>
      </div>

      <div
        style={{
          position: "absolute",
          top: 394,
          left: 72,
          transform: `scale(${pulse})`,
          transformOrigin: "left center",
        }}
      >
        <LCMask at={32.12}>
          <div
            style={{
              display: "inline-block",
              background: LC.green,
              color: LC.ink,
              borderRadius: 26,
              padding: "2px 26px 12px",
              fontSize: 158,
              fontWeight: 800,
              lineHeight: 0.94,
              letterSpacing: "-0.075em",
              boxShadow: "0 28px 60px rgba(92,200,100,0.25)",
            }}
          >
            POWER
          </div>
        </LCMask>
      </div>

      <div style={{ position: "absolute", top: 604, left: 80 }}>
        <LCMask at={32.98}>
          <div
            style={{
              fontSize: 62,
              fontWeight: 800,
              lineHeight: 1,
              letterSpacing: "-0.04em",
              wordSpacing: "0.12em",
              color: LC.ink,
            }}
          >
            EN COMMENTAIRE.
          </div>
        </LCMask>
      </div>

      <LCReveal
        at={32.9}
        fromY={34}
        style={{ position: "absolute", top: 824, left: 108, width: 864 }}
      >
        <div
          style={{
            height: 148,
            borderRadius: 30,
            border: "1px solid rgba(6,6,15,0.09)",
            background: "rgba(255,255,255,0.92)",
            boxShadow: "0 28px 64px rgba(6,6,15,0.11)",
            display: "flex",
            alignItems: "center",
            gap: 14,
            padding: "0 22px",
          }}
        >
          <div
            style={{
              width: 52,
              height: 52,
              borderRadius: "50%",
              background: LC.ink,
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              flexShrink: 0,
            }}
          >
            <LevelMark size={30} bg={LC.ink} radius={9} />
          </div>

          <div
            style={{
              flex: 1,
              height: 62,
              borderRadius: 18,
              background: "#F3F6F3",
              border: "1px solid rgba(6,6,15,0.06)",
              display: "flex",
              alignItems: "center",
              padding: "0 20px",
              fontSize: 23,
              fontWeight: 700,
              color: text ? LC.ink : LC.faint,
              letterSpacing: text ? "0.04em" : 0,
            }}
          >
            {text || "Écris un commentaire..."}
            {text ? (
              <span
                style={{
                  width: 3,
                  height: 28,
                  marginLeft: 4,
                  background: LC.greenDark,
                  borderRadius: 2,
                  opacity: Math.floor(frame / 8) % 2 === 0 ? 1 : 0.25,
                }}
              />
            ) : null}
          </div>

          <div
            style={{
              width: 56,
              height: 56,
              borderRadius: "50%",
              background: LC.green,
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              transform: `scale(${1 + button * 0.06})`,
              flexShrink: 0,
            }}
          >
            <IconSend size={25} color={LC.ink} />
          </div>
        </div>
      </LCReveal>

      <div
        style={{
          position: "absolute",
          top: 1052,
          left: 0,
          right: 0,
          textAlign: "center",
          fontSize: 19,
          fontWeight: 700,
          letterSpacing: "0.04em",
          color: LC.muted,
        }}
      >
        levelcash.app · Congo-Brazzaville
      </div>
    </AbsoluteFill>
  );
};
