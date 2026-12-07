import React from "react";
import { AbsoluteFill, interpolate, spring, useCurrentFrame, useVideoConfig } from "remotion";
import { LC, LC_FONT, lcSnap } from "../../theme";
import { LCMask, LCReveal } from "../../components/Motion";
import { IconCalendar, IconSpark } from "../../components/Icons";
import { LcFootnote, LcHighlight, LcLabel } from "../../components/Ui";

const days = ["L", "M", "M", "J", "V", "S", "D"];

export const SceneDaily: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const pulse = spring({
    frame: frame - 13.55 * fps,
    fps,
    config: lcSnap,
  });
  const scale = interpolate(pulse, [0, 0.6, 1], [1, 1.06, 1]);

  return (
    <AbsoluteFill style={{ fontFamily: LC_FONT }}>
      <div style={{ position: "absolute", top: 218, left: 80 }}>
        <LcLabel at={11.58} tone="green">
          CHAQUE JOUR
        </LcLabel>
      </div>

      <div style={{ position: "absolute", top: 312, left: 78, width: 930 }}>
        <LCMask at={11.66}>
          <div
            style={{
              fontSize: 112,
              fontWeight: 800,
              lineHeight: 0.96,
              letterSpacing: "-0.06em",
              wordSpacing: "0.1em",
              color: LC.ink,
            }}
          >
            1 JOUR.
          </div>
        </LCMask>
        <LCMask at={12.02}>
          <div
            style={{
              marginTop: 4,
              fontSize: 112,
              fontWeight: 800,
              lineHeight: 0.96,
              letterSpacing: "-0.06em",
              wordSpacing: "0.1em",
              color: LC.ink,
              display: "flex",
              alignItems: "center",
              gap: 16,
            }}
          >
            <LcHighlight style={{ padding: "0 22px 8px" }}>1 IDÉE.</LcHighlight>
          </div>
        </LCMask>
      </div>

      <LCReveal
        at={12.8}
        fromY={32}
        style={{ position: "absolute", top: 656, left: 70, width: 940 }}
      >
        <div
          style={{
            height: 316,
            borderRadius: 34,
            background: "rgba(255,255,255,0.9)",
            border: "1px solid rgba(6,6,15,0.09)",
            boxShadow: "0 28px 68px rgba(6,6,15,0.09)",
            padding: "28px 30px 26px",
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
                display: "flex",
                alignItems: "center",
                gap: 10,
                fontSize: 12,
                fontWeight: 800,
                letterSpacing: "0.16em",
                color: LC.muted,
              }}
            >
              <IconCalendar size={22} color={LC.greenDark} />
              LE RENDEZ-VOUS
            </div>
            <div
              style={{
                fontSize: 11,
                fontWeight: 800,
                letterSpacing: "0.16em",
                color: LC.faint,
              }}
            >
              LUNDI—DIMANCHE
            </div>
          </div>

          <div style={{ display: "flex", gap: 12 }}>
            {days.map((day, index) => {
              const active = index === 3;
              return (
                <div
                  key={`${day}-${index}`}
                  style={{
                    flex: 1,
                    height: 128,
                    borderRadius: 22,
                    background: active ? LC.green : LC.greenMist,
                    border: `1px solid ${
                      active ? "rgba(92,200,100,0.4)" : "rgba(6,6,15,0.06)"
                    }`,
                    display: "flex",
                    flexDirection: "column",
                    alignItems: "center",
                    justifyContent: "center",
                    gap: 8,
                  }}
                >
                  <span
                    style={{
                      fontSize: 13,
                      fontWeight: 800,
                      letterSpacing: "0.12em",
                      color: active ? "rgba(6,6,15,0.6)" : LC.faint,
                    }}
                  >
                    {day}
                  </span>
                  <span
                    style={{
                      width: 10,
                      height: 10,
                      borderRadius: "50%",
                      background: active ? LC.ink : "rgba(6,6,15,0.14)",
                    }}
                  />
                </div>
              );
            })}
          </div>
        </div>
      </LCReveal>

      <LCReveal
        at={13.5}
        fromY={20}
        style={{ position: "absolute", top: 1012, left: 78 }}
      >
        <div
          style={{
            transform: `scale(${scale})`,
            transformOrigin: "left center",
            display: "inline-flex",
            alignItems: "center",
            gap: 14,
            height: 86,
            padding: "0 28px 0 24px",
            borderRadius: 100,
            background: LC.ink,
            boxShadow: "0 24px 54px rgba(6,6,15,0.18)",
          }}
        >
          <div
            style={{
              width: 46,
              height: 46,
              borderRadius: "50%",
              background: LC.green,
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
            }}
          >
            <IconSpark size={24} color={LC.ink} />
          </div>
          <span
            style={{
              fontSize: 28,
              fontWeight: 800,
              letterSpacing: "0.02em",
              color: LC.white,
            }}
          >
            ABONNE-TOI
          </span>
        </div>
      </LCReveal>

      <div style={{ position: "absolute", top: 1160, left: 84 }}>
        <LcFootnote at={15.1}>POUR NE PAS RATER LES PROCHAINES IDÉES.</LcFootnote>
      </div>
    </AbsoluteFill>
  );
};
