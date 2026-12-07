import React from "react";
import { useCurrentFrame, useVideoConfig } from "remotion";
import { Bg } from "../components/Bg";
import { Stage, At } from "../components/Stage";
import { Sticker } from "../components/Sticker";
import { Pop } from "../components/Pop";
import {
  IconWrench,
  IconBars,
  IconBook,
  IconPin,
  IconStar,
  IconCursor,
} from "../components/Icons";
import { C, FONT_DISPLAY } from "../theme";

type Cell = {
  x: number;
  y: number;
  reveal: number;
  bg: string;
  ink: string;
  icon?: React.ReactNode;
  letter?: string;
  rotate: number;
};

const cells: Cell[] = [
  {
    x: 250,
    y: 640,
    reveal: 29.95,
    bg: C.yellow,
    ink: C.ink,
    letter: "A",
    rotate: -6,
  },
  {
    x: 540,
    y: 640,
    reveal: 31.45,
    bg: C.red,
    ink: C.white,
    icon: <IconWrench size={86} color={C.white} />,
    rotate: 2,
  },
  {
    x: 830,
    y: 640,
    reveal: 31.65,
    bg: C.blue,
    ink: C.white,
    icon: <IconBars size={88} color={C.white} />,
    rotate: 6,
  },
  {
    x: 250,
    y: 905,
    reveal: 31.85,
    bg: C.green,
    ink: C.ink,
    icon: <IconBook size={82} color={C.ink} />,
    rotate: 4,
  },
  {
    x: 540,
    y: 905,
    reveal: 32.05,
    bg: C.purple,
    ink: C.ink,
    icon: <IconPin size={82} color={C.ink} />,
    rotate: -3,
  },
  {
    x: 830,
    y: 905,
    reveal: 32.25,
    bg: C.white,
    ink: C.ink,
    icon: <IconStar size={80} color={C.yellow} />,
    rotate: 5,
  },
];

const CellCard: React.FC<{ cell: Cell }> = ({ cell }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const revealed = frame >= cell.reveal * fps;
  return (
    <Sticker
      bg={revealed ? cell.bg : C.white}
      color={cell.ink}
      pad="10px 10px"
      radius={28}
      shadow={10}
      font={FONT_DISPLAY}
      style={{ width: 190, height: 190, transform: `rotate(${cell.rotate}deg)` }}
    >
      {revealed ? (
        cell.letter ? (
          <span style={{ fontSize: 130, lineHeight: 1 }}>{cell.letter}</span>
        ) : (
          cell.icon
        )
      ) : (
        <span style={{ fontSize: 110, lineHeight: 1, opacity: 0.85 }}>?</span>
      )}
    </Sticker>
  );
};

export const SceneProblem: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const cursorVisible = frame >= 29.8 * fps;
  const click = frame >= 29.95 * fps;

  return (
    <>
      <Bg variant="cream" />
      <Stage>
        <At x={540} y={235}>
          <Pop
            at={28.61}
            fromScale={2.4}
            fromRotate={-18}
            rotate={-3}
            damping={13}
            stiffness={160}
            mass={0.9}
          >
            <Sticker bg={C.red} color={C.white} pad="14px 36px" rotate={-3} shadow={12} font={FONT_DISPLAY}>
              <span style={{ fontSize: 84, lineHeight: 1 }}>LE PROBLÈME</span>
            </Sticker>
          </Pop>
        </At>

        <At x={540} y={480}>
          <Pop at={28.9} fromY={18} fromScale={0.55}>
            <Sticker bg={C.white} pad="12px 26px" radius={20} shadow={7}>
              <span style={{ fontSize: 40 }}>PARFOIS ON CHOISIT SA SÉRIE…</span>
            </Sticker>
          </Pop>
        </At>

        {cells.map((cell, i) => (
          <At key={i} x={cell.x} y={cell.y + 60}>
            <Pop
              at={29.0 + i * 0.08}
              fromScale={0.2}
              fromRotate={-14}
              rotate={cell.rotate}
              damping={10}
            >
              <CellCard cell={cell} />
            </Pop>
          </At>
        ))}

        {cursorVisible ? (
          <At x={250 + 52} y={700 + 48} z={20}>
            <div
              style={{
                transform: `translate(${click ? 4 : 18}px, ${click ? 4 : 18}px) scale(${click ? 0.92 : 1})`,
                filter: "drop-shadow(4px 6px 0 rgba(12,36,29,0.45))",
              }}
            >
              <IconCursor size={82} color={C.ink} />
            </div>
          </At>
        ) : null}

        <At x={540} y={1140}>
          <Pop at={30.62} fromRotate={10} rotate={2} fromScale={0.3}>
            <Sticker bg={C.yellow} color={C.ink} pad="12px 26px" radius={22} shadow={8}>
              <span style={{ fontSize: 42 }}>SANS CONNAÎTRE TOUTES LES POSSIBILITÉS</span>
            </Sticker>
          </Pop>
        </At>
      </Stage>
    </>
  );
};
