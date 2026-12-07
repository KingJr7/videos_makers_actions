import React from "react";
import { useCurrentFrame } from "remotion";
import { LC, LC_FONT } from "../theme";
import { LC_DURATION } from "../timing";
import { LevelMark } from "./Icons";

export const LcChrome: React.FC<{ duration?: number }> = ({
  duration = LC_DURATION,
}) => {
  const frame = useCurrentFrame();
  const progress = Math.min(1, frame / (duration - 6));

  return (
    <div
      style={{
        position: "absolute",
        left: 0,
        right: 0,
        top: 0,
        zIndex: 40,
        fontFamily: LC_FONT,
      }}
    >
      <div style={{ height: 6, background: "rgba(6,6,15,0.07)" }}>
        <div
          style={{
            height: "100%",
            width: `${progress * 100}%`,
            background: LC.green,
          }}
        />
      </div>

      <div
        style={{
          height: 112,
          display: "flex",
          alignItems: "center",
          justifyContent: "space-between",
          padding: "0 64px",
        }}
      >
        <div style={{ display: "flex", alignItems: "center", gap: 14 }}>
          <LevelMark size={38} />
          <div
            style={{
              fontSize: 23,
              fontWeight: 800,
              letterSpacing: "0.13em",
              color: LC.ink,
              lineHeight: 1,
            }}
          >
            LEVEL CASH
          </div>
        </div>

        <div
          style={{
            display: "flex",
            alignItems: "center",
            gap: 10,
            fontSize: 13,
            fontWeight: 700,
            letterSpacing: "0.16em",
            color: LC.faint,
          }}
        >
          <span
            style={{
              width: 7,
              height: 7,
              borderRadius: "50%",
              background: LC.green,
              display: "inline-block",
            }}
          />
          CONGO-BRAZZAVILLE
        </div>
      </div>
    </div>
  );
};
