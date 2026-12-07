import React from "react";
import { C } from "../theme";

type P = { size?: number; color?: string };

export const IconChart: React.FC<P> = ({ size = 64, color = C.ink }) => (
  <svg width={size} height={size} viewBox="0 0 64 64" fill="none">
    <rect x="8" y="36" width="12" height="20" rx="3" fill={color} />
    <rect x="26" y="22" width="12" height="34" rx="3" fill={color} />
    <rect x="44" y="8" width="12" height="48" rx="3" fill={color} />
  </svg>
);

export const IconBars: React.FC<P> = ({ size = 64, color = C.ink }) => (
  <svg width={size} height={size} viewBox="0 0 64 64" fill="none">
    <path
      d="M6 50 L22 34 L34 42 L58 14"
      stroke={color}
      strokeWidth="7"
      strokeLinecap="round"
      strokeLinejoin="round"
    />
    <circle cx="6" cy="50" r="5" fill={color} />
    <circle cx="22" cy="34" r="5" fill={color} />
    <circle cx="34" cy="42" r="5" fill={color} />
    <circle cx="58" cy="14" r="5" fill={color} />
  </svg>
);

export const IconWrench: React.FC<P> = ({ size = 64, color = C.ink }) => (
  <svg width={size} height={size} viewBox="0 0 64 64" fill="none">
    <g transform="scale(2.6667)">
      <path
        d="M14.7 6.3a1 1 0 0 0 0 1.4l1.6 1.6a1 1 0 0 0 1.4 0l3.77-3.77a6 6 0 0 1-7.94 7.94l-6.91 6.91a2.12 2.12 0 0 1-3-3l6.91-6.91a6 6 0 0 1 7.94-7.94l-3.76 3.76z"
        stroke={color}
        strokeWidth="2"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </g>
  </svg>
);

export const IconHammer: React.FC<P> = ({ size = 64, color = C.ink }) => (
  <svg width={size} height={size} viewBox="0 0 64 64" fill="none">
    <g transform="rotate(-38 32 32)">
      <rect x="10" y="22" width="28" height="15" rx="4" fill={color} />
      <rect x="30" y="33" width="9" height="28" rx="4" fill={color} />
    </g>
  </svg>
);

export const IconSaw: React.FC<P> = ({ size = 64, color = C.ink }) => (
  <svg width={size} height={size} viewBox="0 0 64 64" fill="none">
    <rect x="6" y="24" width="40" height="11" rx="2" fill={color} />
    <path
      d="M8 35 l5 7 5-7 5 7 5-7 5 7 5-7"
      stroke={color}
      strokeWidth="5"
      strokeLinejoin="round"
    />
    <rect x="46" y="18" width="12" height="22" rx="4" fill={color} />
  </svg>
);

export const IconRuler: React.FC<P> = ({ size = 64, color = C.ink }) => (
  <svg width={size} height={size} viewBox="0 0 64 64" fill="none">
    <g transform="rotate(-24 32 32)">
      <rect x="6" y="26" width="52" height="13" rx="3" fill={color} />
      <path
        d="M16 26 v6 M24 26 v4 M32 26 v6 M40 26 v4 M48 26 v6"
        stroke={C.white}
        strokeWidth="2.4"
      />
    </g>
  </svg>
);

export const IconPin: React.FC<P> = ({ size = 64, color = C.ink }) => (
  <svg width={size} height={size} viewBox="0 0 64 64" fill="none">
    <path
      d="M32 5 C19 5 11 14 11 26 C11 42 32 59 32 59 C32 59 53 42 53 26 C53 14 45 5 32 5 Z"
      fill={color}
    />
    <circle cx="32" cy="25" r="7" fill={C.white} />
  </svg>
);

export const IconStar: React.FC<P> = ({ size = 64, color = C.ink }) => (
  <svg width={size} height={size} viewBox="0 0 64 64" fill="none">
    <path
      d="M32 3 L39.5 23.5 L61 24 L44 38 L50.5 59 L32 46 L13.5 59 L20 38 L3 24 L24.5 23.5 Z"
      fill={color}
    />
  </svg>
);

export const IconBolt: React.FC<P> = ({ size = 64, color = C.ink }) => (
  <svg width={size} height={size} viewBox="0 0 64 64" fill="none">
    <path d="M37 3 L11 37 H27 L23 61 L53 26 H35 Z" fill={color} />
  </svg>
);

export const IconBook: React.FC<P> = ({ size = 64, color = C.ink }) => (
  <svg width={size} height={size} viewBox="0 0 64 64" fill="none">
    <path d="M9 10 h17 a6 6 0 0 1 6 6 v37 a7 7 0 0 0 -7 -7 h-16 z" fill={color} />
    <path d="M55 10 h-17 a6 6 0 0 0 -6 6 v37 a7 7 0 0 1 7 -7 h16 z" fill={color} />
  </svg>
);

export const IconArrow: React.FC<P> = ({ size = 64, color = C.ink }) => (
  <svg width={size} height={size} viewBox="0 0 64 64" fill="none">
    <path
      d="M12 52 L48 16 M24 12 H52 V40"
      stroke={color}
      strokeWidth="8"
      strokeLinecap="round"
      strokeLinejoin="round"
    />
  </svg>
);

export const IconPlus: React.FC<P> = ({ size = 64, color = C.ink }) => (
  <svg width={size} height={size} viewBox="0 0 64 64" fill="none">
    <rect x="26" y="6" width="12" height="52" rx="4" fill={color} />
    <rect x="6" y="26" width="52" height="12" rx="4" fill={color} />
  </svg>
);

export const IconCursor: React.FC<P> = ({ size = 64, color = C.ink }) => (
  <svg width={size} height={size} viewBox="0 0 64 64" fill="none">
    <path
      d="M16 5 L55 34 L35 38 L26 59 Z"
      fill={C.white}
      stroke={color}
      strokeWidth="5"
      strokeLinejoin="round"
    />
  </svg>
);

export const Sunburst: React.FC<{ size?: number; color?: string; spikes?: number }> = ({
  size = 700,
  color = C.yellow,
  spikes = 14,
}) => {
  const pts: string[] = [];
  for (let i = 0; i < spikes * 2; i++) {
    const r = i % 2 === 0 ? 50 : 32;
    const a = (i / (spikes * 2)) * Math.PI * 2 - Math.PI / 2;
    pts.push(`${(50 + r * Math.cos(a)).toFixed(2)},${(50 + r * Math.sin(a)).toFixed(2)}`);
  }
  return (
    <svg width={size} height={size} viewBox="0 0 100 100">
      <polygon
        points={pts.join(" ")}
        fill={color}
        stroke={C.ink}
        strokeWidth="1.1"
        strokeLinejoin="round"
      />
    </svg>
  );
};

export const Squiggle: React.FC<{ size?: number; color?: string; rotate?: number }> = ({
  size = 140,
  color = C.blue,
  rotate = 0,
}) => (
  <svg
    width={size}
    height={size * 0.4}
    viewBox="0 0 100 40"
    fill="none"
    style={{ transform: `rotate(${rotate}deg)` }}
  >
    <path
      d="M6 26 Q 18 4 30 22 T 54 22 T 78 22 T 94 14"
      stroke={color}
      strokeWidth="9"
      strokeLinecap="round"
    />
  </svg>
);
