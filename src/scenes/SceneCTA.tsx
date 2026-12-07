import React from "react";
import { Bg } from "../components/Bg";
import { Stage, At } from "../components/Stage";
import { Sticker } from "../components/Sticker";
import { Pop } from "../components/Pop";
import { IconBook, IconChart, IconWrench, IconArrow } from "../components/Icons";
import { C, FONT_DISPLAY } from "../theme";

const FiliereCard: React.FC<{
  rotate: number;
  icon: React.ReactNode;
  label: string;
}> = ({ rotate, icon, label }) => (
  <Sticker
    bg={C.white}
    pad="26px 18px"
    radius={28}
    shadow={11}
    style={{
      width: 240,
      height: 330,
      flexDirection: "column",
      gap: 18,
      transform: `rotate(${rotate}deg)`,
    }}
  >
    {icon}
    <span style={{ fontSize: 40, lineHeight: 1, textAlign: "center" }}>{label}</span>
    <span style={{ fontSize: 76, lineHeight: 1, color: C.blue, fontFamily: FONT_DISPLAY }}>?</span>
  </Sticker>
);

export const SceneCTA: React.FC = () => (
  <>
    <Bg variant="cream" />
    <Stage>
      <At x={540} y={230}>
        <Pop at={34.0} fromRotate={-12} rotate={-2} fromScale={0.35}>
          <Sticker bg={C.white} color={C.ink} pad="12px 32px" rotate={-2} shadow={9} font={FONT_DISPLAY}>
            <span style={{ fontSize: 60, lineHeight: 1 }}>TON AVENIR</span>
          </Sticker>
        </Pop>
      </At>

      <At x={540} y={430}>
        <Pop at={35.0} fromY={16} fromScale={0.5}>
          <Sticker bg={C.yellow} pad="12px 28px" radius={22} shadow={8}>
            <span style={{ fontSize: 44 }}>PRENDS LE TEMPS</span>
          </Sticker>
        </Pop>
      </At>

      <At x={540 - 195} y={740} z={2}>
        <Pop at={35.85} fromRotate={-20} rotate={-13} fromScale={0.25}>
          <FiliereCard
            rotate={0}
            icon={<IconBook size={76} color={C.green} />}
            label="FILIÈRE"
          />
        </Pop>
      </At>
      <At x={540 + 195} y={740} z={2}>
        <Pop at={35.95} fromRotate={20} rotate={13} fromScale={0.25}>
          <FiliereCard
            rotate={0}
            icon={<IconWrench size={76} color={C.red} />}
            label="MÉTIER"
          />
        </Pop>
      </At>
      <At x={540} y={725} z={3}>
        <Pop at={36.05} fromRotate={8} rotate={-2} fromScale={0.25}>
          <FiliereCard
            rotate={0}
            icon={<IconChart size={76} color={C.blue} />}
            label="AVENIR"
          />
        </Pop>
      </At>

      <At x={540} y={1125} z={5}>
        <Pop
          at={36.7}
          fromScale={2.2}
          fromRotate={-14}
          rotate={2}
          damping={12}
          stiffness={180}
        >
          <Sticker bg={C.yellow} color={C.ink} pad="20px 30px" rotate={2} shadow={12} font={FONT_DISPLAY}>
            <span
              style={{
                fontSize: 58,
                lineHeight: 1,
                display: "inline-flex",
                alignItems: "center",
                gap: 14,
              }}
            >
              DÉCOUVRE TES FILIÈRES <IconArrow size={56} color={C.ink} />
            </span>
          </Sticker>
        </Pop>
      </At>
    </Stage>
  </>
);
