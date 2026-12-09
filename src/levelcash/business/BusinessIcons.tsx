import React from "react";
import type { BusinessIconName } from "./types";

export const BusinessIcon: React.FC<{
  name: BusinessIconName;
  size?: number;
  color?: string;
  strokeWidth?: number;
}> = ({ name, size = 64, color = "#5CC864", strokeWidth = 3.2 }) => {
  const common = {
    fill: "none",
    stroke: color,
    strokeWidth,
    strokeLinecap: "round" as const,
    strokeLinejoin: "round" as const,
  };

  return (
    <svg width={size} height={size} viewBox="0 0 64 64" style={{ display: "block" }}>
      {name === "tent" && (
        <g {...common}>
          <path d="M6 52 32 10l26 42" />
          <path d="M15 52 32 25l17 27" />
          <path d="M25 52V39h14v13" />
        </g>
      )}
      {name === "cooler" && (
        <g {...common}>
          <rect x="9" y="23" width="46" height="30" rx="6" />
          <path d="M9 33h46" />
          <path d="M20 23v-6h24v6M25 14v3M39 14v3" />
          <path d="M18 45h7M39 45h7" />
        </g>
      )}
      {name === "wheelbarrow" && (
        <g {...common}>
          <path d="M7 16h9l7 21h25" />
          <path d="M20 37h25l6 11H24z" />
          <circle cx="31" cy="51" r="5" />
          <path d="M51 37l5-9" />
        </g>
      )}
      {name === "ladder" && (
        <g {...common}>
          <path d="M23 7 17 57M41 7l6 50" />
          <path d="M21 19h21M19.5 32h21M18 45h21" />
        </g>
      )}
      {name === "pump" && (
        <g {...common}>
          <rect x="16" y="22" width="22" height="29" rx="5" />
          <path d="M27 22V12h12v10M38 34h10v11" />
          <path d="M8 52h48M12 44c4-4 8-4 12 0" />
          <path d="M21 31h12M21 38h8" />
        </g>
      )}
      {name === "pressure" && (
        <g {...common}>
          <rect x="7" y="29" width="25" height="23" rx="5" />
          <circle cx="15" cy="54" r="3.5" />
          <circle cx="25" cy="54" r="3.5" />
          <path d="M32 37h10l10-18M51 17l5-7" />
          <path d="M44 57c5-5 5-9 0-14" />
        </g>
      )}
      {name === "pot" && (
        <g {...common}>
          <path d="M14 25h36v21a9 9 0 0 1-9 9H23a9 9 0 0 1-9-9z" />
          <path d="M10 29h4M50 29h4M19 25V18h26v7" />
          <path d="M27 14c0-3 2-5 4-5M37 14c0-3-2-5-4-5" />
        </g>
      )}
      {name === "mattress" && (
        <g {...common}>
          <rect x="7" y="27" width="50" height="21" rx="8" />
          <path d="M7 39h50M18 27v-6h13v6" />
          <path d="M16 48v7M48 48v7" />
        </g>
      )}
      {name === "generator" && (
        <g {...common}>
          <rect x="9" y="23" width="42" height="27" rx="4" />
          <path d="M17 33h11M17 40h19" />
          <path d="M43 30h5M43 37h5" />
          <circle cx="13" cy="55" r="3" />
          <circle cx="47" cy="55" r="3" />
          <path d="M9 50v5M51 50v5" />
        </g>
      )}
      {name === "spotlight" && (
        <g {...common}>
          <path d="M12 17h22l8 11-8 11H12z" />
          <path d="M42 19l12-7M42 28l12 7" />
          <path d="M23 39v9M15 55h19" />
          <path d="M16 23h14M16 32h14" />
        </g>
      )}
    </svg>
  );
};
