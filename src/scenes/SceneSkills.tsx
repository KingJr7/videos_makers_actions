import React from "react";
import { Bg } from "../components/Bg";
import { Stage, At } from "../components/Stage";
import { Sticker } from "../components/Sticker";
import { Pop } from "../components/Pop";
import {
  IconChart,
  IconBars,
  IconWrench,
  IconPlus,
} from "../components/Icons";
import { C, FONT_DISPLAY } from "../theme";

const SkillCard: React.FC<{
  bg: string;
  color: string;
  icon: React.ReactNode;
  label: React.ReactNode;
  dashed?: boolean;
}> = ({ bg, color, icon, label, dashed }) => (
  <Sticker
    bg={bg}
    color={color}
    pad="22px 24px"
    radius={30}
    shadow={11}
    dashed={dashed}
    style={{ width: 420, height: 220, flexDirection: "column", gap: 12 }}
  >
    {icon}
    <span style={{ fontSize: 50, lineHeight: 1.02, textAlign: "center" }}>{label}</span>
  </Sticker>
);

export const SceneSkills: React.FC = () => (
  <>
    <Bg variant="cream" />
    <Stage>
      <At x={540} y={235}>
        <Pop at={22.85} fromRotate={-12} rotate={-2} fromScale={0.35}>
          <Sticker bg={C.white} color={C.ink} pad="14px 32px" rotate={-2} shadow={9} font={FONT_DISPLAY}>
            <span style={{ fontSize: 72, lineHeight: 1 }}>LES COMPÉTENCES</span>
          </Sticker>
        </Pop>
      </At>

      <At x={540} y={390}>
        <Pop at={24.1} fromY={18} fromScale={0.55}>
          <Sticker bg={C.yellow} pad="12px 24px" radius={20} shadow={7}>
            <span style={{ fontSize: 38 }}>DIFFÉRENTES SELON LA SPÉCIALITÉ</span>
          </Sticker>
        </Pop>
      </At>

      <At x={290} y={650}>
        <Pop at={25.31} fromRotate={-12} rotate={-4} fromScale={0.3}>
          <SkillCard
            bg={C.green}
            color={C.ink}
            icon={<IconChart size={76} color={C.ink} />}
            label="GESTION"
          />
        </Pop>
      </At>

      <At x={790} y={650}>
        <Pop at={25.96} fromRotate={12} rotate={3} fromScale={0.3}>
          <SkillCard
            bg={C.blue}
            color={C.white}
            icon={<IconBars size={80} color={C.white} />}
            label="STATISTIQUES"
          />
        </Pop>
      </At>

      <At x={290} y={940}>
        <Pop at={26.76} fromRotate={-10} rotate={2} fromScale={0.3}>
          <SkillCard
            bg={C.red}
            color={C.white}
            icon={<IconWrench size={76} color={C.white} />}
            label={
              <>
                MÉTIERS
                <br />
                TECHNIQUES
              </>
            }
          />
        </Pop>
      </At>

      <At x={790} y={940}>
        <Pop at={27.72} fromRotate={14} rotate={-3} fromScale={0.3}>
          <SkillCard
            bg={C.white}
            color={C.ink}
            dashed
            icon={<IconPlus size={72} color={C.red} />}
            label={
              <>
                + BIEN
                <br />
                D'AUTRES
              </>
            }
          />
        </Pop>
      </At>
    </Stage>
  </>
);
