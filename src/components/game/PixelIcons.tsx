import { cn } from "@/lib/utils";

interface PixelIconProps {
  className?: string;
  size?: number;
}

// Base pixel icon wrapper
const PixelIconWrapper = ({
  children,
  className,
  size = 24,
}: PixelIconProps & { children: React.ReactNode }) => (
  <svg
    width={size}
    height={size}
    viewBox="0 0 16 16"
    className={cn("pixel-icon", className)}
    style={{ imageRendering: "pixelated" }}
  >
    {children}
  </svg>
);

// Undo - 回退箭头
export const IconUndo = ({ className, size }: PixelIconProps) => (
  <PixelIconWrapper className={className} size={size}>
    <rect x="2" y="7" width="2" height="2" fill="currentColor" />
    <rect x="4" y="5" width="2" height="2" fill="currentColor" />
    <rect x="4" y="9" width="2" height="2" fill="currentColor" />
    <rect x="6" y="3" width="2" height="2" fill="currentColor" />
    <rect x="6" y="11" width="2" height="2" fill="currentColor" />
    <rect x="8" y="7" width="6" height="2" fill="currentColor" />
    <rect x="12" y="9" width="2" height="4" fill="currentColor" />
    <rect x="8" y="11" width="4" height="2" fill="currentColor" />
  </PixelIconWrapper>
);

// Swap - 双向箭头交换
export const IconSwap = ({ className, size }: PixelIconProps) => (
  <PixelIconWrapper className={className} size={size}>
    {/* Top arrow pointing right */}
    <rect x="3" y="4" width="8" height="2" fill="currentColor" />
    <rect x="9" y="2" width="2" height="2" fill="currentColor" />
    <rect x="9" y="6" width="2" height="2" fill="currentColor" />
    <rect x="11" y="4" width="2" height="2" fill="currentColor" />
    {/* Bottom arrow pointing left */}
    <rect x="5" y="10" width="8" height="2" fill="currentColor" />
    <rect x="5" y="8" width="2" height="2" fill="currentColor" />
    <rect x="5" y="12" width="2" height="2" fill="currentColor" />
    <rect x="3" y="10" width="2" height="2" fill="currentColor" />
  </PixelIconWrapper>
);

// Crush - 爆炸/塌陷
export const IconCrush = ({ className, size }: PixelIconProps) => (
  <PixelIconWrapper className={className} size={size}>
    {/* Center explosion */}
    <rect x="7" y="7" width="2" height="2" fill="currentColor" />
    {/* Cross pattern */}
    <rect x="7" y="3" width="2" height="2" fill="currentColor" />
    <rect x="7" y="11" width="2" height="2" fill="currentColor" />
    <rect x="3" y="7" width="2" height="2" fill="currentColor" />
    <rect x="11" y="7" width="2" height="2" fill="currentColor" />
    {/* Diagonal sparks */}
    <rect x="4" y="4" width="2" height="2" fill="currentColor" />
    <rect x="10" y="4" width="2" height="2" fill="currentColor" />
    <rect x="4" y="10" width="2" height="2" fill="currentColor" />
    <rect x="10" y="10" width="2" height="2" fill="currentColor" />
    {/* Outer particles */}
    <rect x="1" y="7" width="1" height="2" fill="currentColor" opacity="0.6" />
    <rect x="14" y="7" width="1" height="2" fill="currentColor" opacity="0.6" />
    <rect x="7" y="1" width="2" height="1" fill="currentColor" opacity="0.6" />
    <rect x="7" y="14" width="2" height="1" fill="currentColor" opacity="0.6" />
  </PixelIconWrapper>
);

// Laser - 激光束
export const IconLaser = ({ className, size }: PixelIconProps) => (
  <PixelIconWrapper className={className} size={size}>
    {/* Main beam */}
    <rect x="2" y="7" width="12" height="2" fill="currentColor" />
    {/* Energy glow */}
    <rect x="1" y="6" width="2" height="1" fill="currentColor" opacity="0.5" />
    <rect x="1" y="9" width="2" height="1" fill="currentColor" opacity="0.5" />
    <rect x="13" y="6" width="2" height="1" fill="currentColor" opacity="0.5" />
    <rect x="13" y="9" width="2" height="1" fill="currentColor" opacity="0.5" />
    {/* Impact sparks */}
    <rect x="14" y="5" width="1" height="2" fill="currentColor" opacity="0.7" />
    <rect x="14" y="9" width="1" height="2" fill="currentColor" opacity="0.7" />
    <rect x="15" y="7" width="1" height="2" fill="currentColor" />
    {/* Source */}
    <rect x="0" y="5" width="2" height="6" fill="currentColor" />
  </PixelIconWrapper>
);

// Glitch - 故障效果/鹿
export const IconGlitch = ({ className, size }: PixelIconProps) => (
  <PixelIconWrapper className={className} size={size}>
    {/* Glitch blocks */}
    <rect x="2" y="2" width="4" height="2" fill="currentColor" />
    <rect x="8" y="3" width="6" height="2" fill="currentColor" />
    <rect x="1" y="6" width="5" height="2" fill="currentColor" />
    <rect x="10" y="6" width="4" height="2" fill="currentColor" />
    <rect x="3" y="9" width="3" height="2" fill="currentColor" />
    <rect x="7" y="10" width="5" height="2" fill="currentColor" />
    <rect x="2" y="13" width="6" height="2" fill="currentColor" />
    <rect x="11" y="12" width="3" height="2" fill="currentColor" />
    {/* Offset glitch lines */}
    <rect x="6" y="4" width="1" height="1" fill="currentColor" opacity="0.5" />
    <rect x="9" y="8" width="1" height="1" fill="currentColor" opacity="0.5" />
  </PixelIconWrapper>
);

// Dumb - 降智/眩晕星星
export const IconDumb = ({ className, size }: PixelIconProps) => (
  <PixelIconWrapper className={className} size={size}>
    {/* Star 1 */}
    <rect x="3" y="2" width="2" height="2" fill="currentColor" />
    <rect x="2" y="3" width="1" height="1" fill="currentColor" />
    <rect x="5" y="3" width="1" height="1" fill="currentColor" />
    {/* Star 2 */}
    <rect x="10" y="4" width="2" height="2" fill="currentColor" />
    <rect x="9" y="5" width="1" height="1" fill="currentColor" />
    <rect x="12" y="5" width="1" height="1" fill="currentColor" />
    {/* Star 3 */}
    <rect x="5" y="8" width="2" height="2" fill="currentColor" />
    <rect x="4" y="9" width="1" height="1" fill="currentColor" />
    <rect x="7" y="9" width="1" height="1" fill="currentColor" />
    {/* Spiral/dizzy effect */}
    <rect x="8" y="11" width="4" height="1" fill="currentColor" opacity="0.7" />
    <rect x="11" y="12" width="1" height="2" fill="currentColor" opacity="0.7" />
    <rect x="9" y="13" width="2" height="1" fill="currentColor" opacity="0.7" />
  </PixelIconWrapper>
);

// Scope Creep - 卷轴/需求文档
export const IconScopeCreep = ({ className, size }: PixelIconProps) => (
  <PixelIconWrapper className={className} size={size}>
    {/* Scroll body */}
    <rect x="4" y="2" width="8" height="12" fill="currentColor" />
    {/* Inner paper */}
    <rect x="5" y="3" width="6" height="10" fill="currentColor" opacity="0.3" />
    {/* Text lines */}
    <rect x="5" y="4" width="4" height="1" fill="currentColor" />
    <rect x="5" y="6" width="5" height="1" fill="currentColor" />
    <rect x="5" y="8" width="3" height="1" fill="currentColor" />
    <rect x="5" y="10" width="5" height="1" fill="currentColor" />
    {/* Scroll rolls */}
    <rect x="3" y="1" width="2" height="2" fill="currentColor" />
    <rect x="11" y="1" width="2" height="2" fill="currentColor" />
    <rect x="3" y="13" width="2" height="2" fill="currentColor" />
    <rect x="11" y="13" width="2" height="2" fill="currentColor" />
  </PixelIconWrapper>
);

// Energy Boost - 电池/能量
export const IconEnergyBoost = ({ className, size }: PixelIconProps) => (
  <PixelIconWrapper className={className} size={size}>
    {/* Battery outline */}
    <rect x="3" y="4" width="10" height="8" fill="currentColor" />
    <rect x="13" y="6" width="2" height="4" fill="currentColor" />
    {/* Inner */}
    <rect x="4" y="5" width="8" height="6" fill="currentColor" opacity="0.2" />
    {/* Energy bars */}
    <rect x="5" y="6" width="2" height="4" fill="currentColor" />
    <rect x="8" y="6" width="2" height="4" fill="currentColor" />
    <rect x="11" y="6" width="1" height="4" fill="currentColor" opacity="0.5" />
    {/* Plus symbol */}
    <rect x="0" y="7" width="3" height="2" fill="currentColor" opacity="0.7" />
    <rect x="1" y="6" width="1" height="4" fill="currentColor" opacity="0.7" />
  </PixelIconWrapper>
);

// Life Steal - 心脏+吸收
export const IconLifeSteal = ({ className, size }: PixelIconProps) => (
  <PixelIconWrapper className={className} size={size}>
    {/* Heart shape */}
    <rect x="3" y="4" width="2" height="2" fill="currentColor" />
    <rect x="6" y="4" width="2" height="2" fill="currentColor" />
    <rect x="11" y="4" width="2" height="2" fill="currentColor" />
    <rect x="2" y="6" width="4" height="2" fill="currentColor" />
    <rect x="10" y="6" width="4" height="2" fill="currentColor" />
    <rect x="3" y="8" width="3" height="2" fill="currentColor" />
    <rect x="10" y="8" width="3" height="2" fill="currentColor" />
    <rect x="4" y="10" width="2" height="2" fill="currentColor" />
    <rect x="10" y="10" width="2" height="2" fill="currentColor" />
    {/* Absorption arrows */}
    <rect x="7" y="5" width="2" height="6" fill="currentColor" opacity="0.7" />
    <rect x="6" y="7" width="1" height="2" fill="currentColor" opacity="0.5" />
    <rect x="9" y="7" width="1" height="2" fill="currentColor" opacity="0.5" />
  </PixelIconWrapper>
);

// Quick Think - 灯泡
export const IconQuickThink = ({ className, size }: PixelIconProps) => (
  <PixelIconWrapper className={className} size={size}>
    {/* Bulb top */}
    <rect x="5" y="1" width="6" height="2" fill="currentColor" />
    <rect x="4" y="3" width="8" height="2" fill="currentColor" />
    <rect x="4" y="5" width="8" height="2" fill="currentColor" />
    <rect x="5" y="7" width="6" height="2" fill="currentColor" />
    {/* Base */}
    <rect x="6" y="9" width="4" height="1" fill="currentColor" opacity="0.7" />
    <rect x="6" y="10" width="4" height="1" fill="currentColor" />
    <rect x="6" y="11" width="4" height="1" fill="currentColor" opacity="0.7" />
    <rect x="7" y="12" width="2" height="2" fill="currentColor" />
    {/* Light rays */}
    <rect x="1" y="4" width="2" height="1" fill="currentColor" opacity="0.5" />
    <rect x="13" y="4" width="2" height="1" fill="currentColor" opacity="0.5" />
    <rect x="2" y="1" width="1" height="2" fill="currentColor" opacity="0.5" />
    <rect x="13" y="1" width="1" height="2" fill="currentColor" opacity="0.5" />
  </PixelIconWrapper>
);

// Map skill IDs to icons
export const SkillIconMap: Record<string, React.FC<PixelIconProps>> = {
  undo: IconUndo,
  swap: IconSwap,
  crush: IconCrush,
  laser: IconLaser,
  glitch: IconGlitch,
  dumb: IconDumb,
  scopeCreep: IconScopeCreep,
  energyBoost: IconEnergyBoost,
  lifeSteal: IconLifeSteal,
  quickThink: IconQuickThink,
};

// Get skill icon component by ID
export const getSkillIcon = (skillId: string): React.FC<PixelIconProps> | null => {
  return SkillIconMap[skillId] || null;
};

// Render skill icon with fallback to emoji
interface SkillIconRendererProps extends PixelIconProps {
  skillId: string;
  fallbackEmoji?: string;
}

export const SkillIcon = ({
  skillId,
  fallbackEmoji,
  className,
  size = 24,
}: SkillIconRendererProps) => {
  const IconComponent = SkillIconMap[skillId];

  if (IconComponent) {
    return <IconComponent className={className} size={size} />;
  }

  // Fallback to emoji if no pixel icon available
  if (fallbackEmoji) {
    return (
      <span className={className} style={{ fontSize: size * 0.8 }}>
        {fallbackEmoji}
      </span>
    );
  }

  return null;
};
