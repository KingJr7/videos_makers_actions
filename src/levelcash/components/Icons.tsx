import React from "react";

type IconProps = {
  size?: number;
  color?: string;
  strokeWidth?: number;
};

export const LevelMark: React.FC<{
  size?: number;
  bg?: string;
  color?: string;
  radius?: number;
}> = ({ size = 40, bg = "#06060F", color = "#5CC864", radius = 11 }) => (
  <svg width={size} height={size} viewBox="0 0 40 40" style={{ display: "block" }}>
    <rect width="40" height="40" rx={radius} fill={bg} />
    <rect x="9" y="23" width="5" height="8" rx="2" fill={color} />
    <rect x="17.5" y="17" width="5" height="14" rx="2" fill={color} />
    <rect x="26" y="10" width="5" height="21" rx="2" fill={color} />
  </svg>
);

const Svg: React.FC<{
  size: number;
  color: string;
  children: React.ReactNode;
  fill?: string;
}> = ({ size, color, children, fill = "none" }) => (
  <svg
    width={size}
    height={size}
    viewBox="0 0 48 48"
    fill={fill}
    stroke={color}
    strokeWidth={3.6}
    strokeLinecap="round"
    strokeLinejoin="round"
    style={{ display: "block", flexShrink: 0 }}
  >
    {children}
  </svg>
);

export const IconBolt: React.FC<IconProps> = ({
  size = 48,
  color = "#06060F",
}) => (
  <Svg size={size} color={color}>
    <path d="M26 5 12 27h10l-1 16 15-23H26l1-15Z" />
  </Svg>
);

export const IconFuel: React.FC<IconProps> = ({
  size = 48,
  color = "#06060F",
}) => (
  <Svg size={size} color={color}>
    <rect x="8" y="6" width="22" height="36" rx="4" />
    <path d="M8 22h22" />
    <path d="M30 14h4a4 4 0 0 1 4 4v16a3 3 0 0 0 6 0V18" />
    <path d="M14 14h10" />
  </Svg>
);

export const IconCash: React.FC<IconProps> = ({
  size = 48,
  color = "#06060F",
}) => (
  <Svg size={size} color={color}>
    <rect x="4" y="12" width="40" height="24" rx="5" />
    <circle cx="24" cy="24" r="6" />
    <path d="M11 19v10M37 19v10" />
  </Svg>
);

export const IconPhone: React.FC<IconProps> = ({
  size = 48,
  color = "#06060F",
}) => (
  <Svg size={size} color={color}>
    <rect x="13" y="4" width="22" height="40" rx="6" />
    <path d="M21 39h6" />
    <path d="M20 9h8" />
  </Svg>
);

export const IconChair: React.FC<IconProps> = ({
  size = 48,
  color = "#06060F",
}) => (
  <Svg size={size} color={color}>
    <rect x="14" y="6" width="20" height="20" rx="3" />
    <rect x="10" y="24" width="28" height="7" rx="2" />
    <path d="M14 31l-3 11M34 31l3 11M18 31v6M30 31v6" />
  </Svg>
);

export const IconVideo: React.FC<IconProps> = ({
  size = 48,
  color = "#06060F",
}) => (
  <Svg size={size} color={color}>
    <rect x="4" y="13" width="28" height="22" rx="6" />
    <path d="M32 21l12-7v20l-12-7Z" />
  </Svg>
);

export const IconMonitor: React.FC<IconProps> = ({
  size = 48,
  color = "#06060F",
}) => (
  <Svg size={size} color={color}>
    <rect x="5" y="8" width="38" height="26" rx="5" />
    <path d="M24 34v7M15 41h18" />
  </Svg>
);

export const IconProjector: React.FC<IconProps> = ({
  size = 48,
  color = "#06060F",
}) => (
  <Svg size={size} color={color}>
    <rect x="5" y="14" width="26" height="20" rx="5" />
    <circle cx="18" cy="24" r="5" />
    <path d="M31 19l11-6v22l-11-6Z" />
    <path d="M13 34v6M25 34v6" />
  </Svg>
);

export const IconCurtain: React.FC<IconProps> = ({
  size = 48,
  color = "#06060F",
}) => (
  <Svg size={size} color={color}>
    <path d="M5 12h38" />
    <path d="M9 12c0 11-1 21-3 30 5 2 9 3 13 1-2-10-2-20-1-31" />
    <path d="M39 12c0 11 1 21 3 30-5 2-9 3-13 1 2-10 2-20 1-31" />
    <path d="M18 12v24M30 12v24" />
  </Svg>
);

export const IconTools: React.FC<IconProps> = ({
  size = 48,
  color = "#06060F",
}) => (
  <Svg size={size} color={color}>
    <path d="M30 6a9 9 0 0 0-9 12L6 33a5 5 0 0 0 7 7l15-15a9 9 0 0 0 12-9l-7 7-7-2-2-7 6-8Z" />
    <path d="M12 36l4 4" />
  </Svg>
);

export const IconCalendar: React.FC<IconProps> = ({
  size = 48,
  color = "#06060F",
}) => (
  <Svg size={size} color={color}>
    <rect x="6" y="9" width="36" height="33" rx="5" />
    <path d="M6 19h36M15 5v8M33 5v8" />
    <path d="M14 27h5M23 27h5M32 27h2M14 35h5M23 35h5" />
  </Svg>
);

export const IconSearch: React.FC<IconProps> = ({
  size = 48,
  color = "#06060F",
}) => (
  <Svg size={size} color={color}>
    <circle cx="20" cy="20" r="12" />
    <path d="M29 29l12 12" />
  </Svg>
);

export const IconStudent: React.FC<IconProps> = ({
  size = 48,
  color = "#06060F",
}) => (
  <Svg size={size} color={color}>
    <path d="M4 20 24 9l20 11-20 11L4 20Z" />
    <path d="M12 25v9c7 5 17 5 24 0v-9" />
    <path d="M44 20v12" />
  </Svg>
);

export const IconBattery: React.FC<IconProps> = ({
  size = 48,
  color = "#06060F",
}) => (
  <Svg size={size} color={color}>
    <rect x="6" y="14" width="32" height="20" rx="5" />
    <path d="M43 20v8" />
    <path d="M22 18l-5 7h6l-1 6 6-8h-6l1-5Z" />
  </Svg>
);

export const IconCheck: React.FC<IconProps> = ({
  size = 48,
  color = "#06060F",
}) => (
  <Svg size={size} color={color}>
    <path d="M8 25l10 10L40 13" />
  </Svg>
);

export const IconArrow: React.FC<IconProps> = ({
  size = 48,
  color = "#06060F",
}) => (
  <Svg size={size} color={color}>
    <path d="M7 24h32" />
    <path d="M27 12l12 12-12 12" />
  </Svg>
);

export const IconComment: React.FC<IconProps> = ({
  size = 48,
  color = "#06060F",
}) => (
  <Svg size={size} color={color}>
    <path d="M6 10h36v24H23L12 42V34H6V10Z" />
    <path d="M15 19h18M15 26h12" />
  </Svg>
);

export const IconSpark: React.FC<IconProps> = ({
  size = 48,
  color = "#06060F",
}) => (
  <Svg size={size} color={color}>
    <path d="M24 4c1.8 10.8 6.2 15.2 17 17-10.8 1.8-15.2 6.2-17 17-1.8-10.8-6.2-15.2-17-17 10.8-1.8 15.2-6.2 17-17Z" />
  </Svg>
);

export const IconWallet: React.FC<IconProps> = ({
  size = 48,
  color = "#06060F",
}) => (
  <Svg size={size} color={color}>
    <rect x="5" y="12" width="38" height="28" rx="6" />
    <path d="M5 21h38" />
    <circle cx="34" cy="31" r="3" />
  </Svg>
);

export const IconSend: React.FC<IconProps> = ({
  size = 48,
  color = "#06060F",
}) => (
  <Svg size={size} color={color}>
    <path d="M6 24 42 7 31 42l-7-14-18-4Z" />
    <path d="M24 28 42 7" />
  </Svg>
);

export const SignalBars: React.FC<{
  size?: number;
  color?: string;
}> = ({ size = 18, color = "#06060F" }) => (
  <svg width={size * 1.6} height={size} viewBox="0 0 29 18">
    <rect x="0" y="12" width="4" height="6" rx="1.2" fill={color} />
    <rect x="7" y="9" width="4" height="9" rx="1.2" fill={color} />
    <rect x="14" y="5" width="4" height="13" rx="1.2" fill={color} />
    <rect x="21" y="0" width="4" height="18" rx="1.2" fill={color} />
  </svg>
);

export const IconStar: React.FC<IconProps> = ({
  size = 48,
  color = "#06060F",
}) => (
  <Svg size={size} color={color} fill={color}>
    <polygon points="24,4 28.5,16.5 42,17.5 32,26 35,40 24,33 13,40 16,26 6,17.5 19.5,16.5" />
  </Svg>
);

export const IconArrowRight: React.FC<IconProps> = ({
  size = 48,
  color = "#06060F",
}) => (
  <Svg size={size} color={color}>
    <path d="M10 24h30" />
    <path d="M27 12l12 12-12 12" />
  </Svg>
);

export const IconSpeaker: React.FC<IconProps> = ({
  size = 48,
  color = "#06060F",
}) => (
  <Svg size={size} color={color}>
    <rect x="11" y="5" width="26" height="38" rx="5" />
    <circle cx="24" cy="15" r="3.5" />
    <circle cx="24" cy="30" r="7" />
  </Svg>
);

export const IconGamepad: React.FC<IconProps> = ({
  size = 48,
  color = "#06060F",
}) => (
  <Svg size={size} color={color}>
    <path d="M14 14h20c6 0 10 5 11 12l1 8c1 5-4 8-8 5l-5-5H15l-5 5c-4 3-9 0-8-5l1-8c1-7 5-12 11-12Z" />
    <path d="M15 23v10M10 28h10" />
    <circle cx="31" cy="25" r="1.6" />
    <circle cx="36" cy="30" r="1.6" />
  </Svg>
);

export const IconCart: React.FC<IconProps> = ({
  size = 48,
  color = "#06060F",
}) => (
  <Svg size={size} color={color}>
    <path d="M5 9h6l5 22h22l4-15H14" />
    <circle cx="19" cy="39" r="3" />
    <circle cx="34" cy="39" r="3" />
  </Svg>
);

export const IconCloud: React.FC<IconProps> = ({
  size = 48,
  color = "#06060F",
}) => (
  <Svg size={size} color={color}>
    <path d="M35 38H18a14 14 0 1 1 13.42-18h3.58a9 9 0 1 1 0 18Z" />
  </Svg>
);

export const IconParasol: React.FC<IconProps> = ({
  size = 48,
  color = "#06060F",
}) => (
  <Svg size={size} color={color}>
    <path d="M6 24a18 18 0 0 1 36 0Z" />
    <path d="M24 6v36" />
    <path d="M16 42h16" />
    <path d="M15 24c2-9 5-15 9-18M33 24c-2-9-5-15-9-18" />
  </Svg>
);
