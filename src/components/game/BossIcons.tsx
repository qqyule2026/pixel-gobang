import type React from "react";

interface BossIconProps {
  className?: string;
  size?: number;
}

// BOSS 1: 新手教官 - 像素风格机器人头像
export const IconBossRookie: React.FC<BossIconProps> = ({ size = 32 }) => (
  <svg
    width={size}
    height={size}
    viewBox="0 0 16 16"
    fill="none"
    xmlns="http://www.w3.org/2000/svg"
  >
    {/* 头部轮廓 */}
    <rect x="3" y="2" width="10" height="10" fill="hsl(var(--muted))" />
    <rect x="4" y="3" width="8" height="8" fill="hsl(var(--card))" />
    {/* 眼睛 */}
    <rect x="5" y="5" width="2" height="2" fill="hsl(var(--highlight-glow))" />
    <rect x="9" y="5" width="2" height="2" fill="hsl(var(--highlight-glow))" />
    {/* 嘴巴 */}
    <rect x="6" y="8" width="4" height="1" fill="hsl(var(--muted-foreground))" />
    {/* 天线 */}
    <rect x="7" y="0" width="2" height="2" fill="hsl(var(--muted-foreground))" />
    <rect x="7" y="0" width="2" height="1" fill="hsl(var(--highlight-glow))" />
    {/* 身体 */}
    <rect x="5" y="12" width="6" height="3" fill="hsl(var(--muted))" />
  </svg>
);

// BOSS 2: 策略大师 - 带皇冠的棋子
export const IconBossStrategist: React.FC<BossIconProps> = ({ size = 32 }) => (
  <svg
    width={size}
    height={size}
    viewBox="0 0 16 16"
    fill="none"
    xmlns="http://www.w3.org/2000/svg"
  >
    {/* 皇冠 */}
    <rect x="4" y="0" width="1" height="2" fill="hsl(var(--chart-4))" />
    <rect x="7" y="0" width="2" height="1" fill="hsl(var(--chart-4))" />
    <rect x="11" y="0" width="1" height="2" fill="hsl(var(--chart-4))" />
    <rect x="3" y="2" width="10" height="2" fill="hsl(var(--chart-4))" />
    {/* 脸部 */}
    <rect x="4" y="4" width="8" height="7" fill="hsl(var(--foreground))" />
    <rect x="5" y="5" width="6" height="5" fill="hsl(var(--card))" />
    {/* 眼睛 - 锐利 */}
    <rect x="5" y="6" width="2" height="1" fill="hsl(var(--chart-4))" />
    <rect x="9" y="6" width="2" height="1" fill="hsl(var(--chart-4))" />
    {/* 底座 */}
    <rect x="3" y="12" width="10" height="2" fill="hsl(var(--foreground))" />
    <rect x="5" y="11" width="6" height="1" fill="hsl(var(--foreground))" />
    <rect x="2" y="14" width="12" height="2" fill="hsl(var(--muted))" />
  </svg>
);

// BOSS 3: 速攻狂魔 - 带闪电的头像
export const IconBossSpeed: React.FC<BossIconProps> = ({ size = 32 }) => (
  <svg
    width={size}
    height={size}
    viewBox="0 0 16 16"
    fill="none"
    xmlns="http://www.w3.org/2000/svg"
  >
    {/* 头部 */}
    <rect x="4" y="3" width="8" height="8" fill="hsl(var(--chart-2))" />
    <rect x="5" y="4" width="6" height="6" fill="hsl(var(--card))" />
    {/* 闪电眼睛 */}
    <rect x="5" y="5" width="1" height="1" fill="hsl(var(--neon-green))" />
    <rect x="6" y="6" width="1" height="1" fill="hsl(var(--neon-green))" />
    <rect x="5" y="7" width="1" height="1" fill="hsl(var(--neon-green))" />
    <rect x="9" y="5" width="1" height="2" fill="hsl(var(--neon-green))" />
    <rect x="10" y="6" width="1" height="2" fill="hsl(var(--neon-green))" />
    {/* 速度线 */}
    <rect x="0" y="5" width="3" height="1" fill="hsl(var(--neon-green))" />
    <rect x="1" y="7" width="2" height="1" fill="hsl(var(--neon-green))" />
    <rect x="0" y="9" width="3" height="1" fill="hsl(var(--neon-green))" />
    {/* 嘴巴 - 邪笑 */}
    <rect x="6" y="8" width="1" height="1" fill="hsl(var(--destructive))" />
    <rect x="7" y="8" width="2" height="1" fill="hsl(var(--destructive))" />
    <rect x="9" y="7" width="1" height="1" fill="hsl(var(--destructive))" />
  </svg>
);

// BOSS 4: 防守铁壁 - 盾牌形状
export const IconBossDefender: React.FC<BossIconProps> = ({ size = 32 }) => (
  <svg
    width={size}
    height={size}
    viewBox="0 0 16 16"
    fill="none"
    xmlns="http://www.w3.org/2000/svg"
  >
    {/* 盾牌外形 */}
    <rect x="2" y="1" width="12" height="3" fill="hsl(var(--muted-foreground))" />
    <rect x="2" y="4" width="12" height="6" fill="hsl(var(--muted-foreground))" />
    <rect x="3" y="10" width="10" height="2" fill="hsl(var(--muted-foreground))" />
    <rect x="4" y="12" width="8" height="1" fill="hsl(var(--muted-foreground))" />
    <rect x="5" y="13" width="6" height="1" fill="hsl(var(--muted-foreground))" />
    <rect x="6" y="14" width="4" height="1" fill="hsl(var(--muted-foreground))" />
    <rect x="7" y="15" width="2" height="1" fill="hsl(var(--muted-foreground))" />
    {/* 盾牌内部 */}
    <rect x="3" y="2" width="10" height="7" fill="hsl(var(--primary))" />
    <rect x="4" y="9" width="8" height="2" fill="hsl(var(--primary))" />
    <rect x="5" y="11" width="6" height="1" fill="hsl(var(--primary))" />
    {/* 眼睛 */}
    <rect x="5" y="4" width="2" height="2" fill="hsl(var(--card))" />
    <rect x="9" y="4" width="2" height="2" fill="hsl(var(--card))" />
    <rect x="5" y="5" width="1" height="1" fill="hsl(var(--foreground))" />
    <rect x="10" y="5" width="1" height="1" fill="hsl(var(--foreground))" />
  </svg>
);

// BOSS 5: 混沌术士 - 扭曲的脸
export const IconBossChaos: React.FC<BossIconProps> = ({ size = 32 }) => (
  <svg
    width={size}
    height={size}
    viewBox="0 0 16 16"
    fill="none"
    xmlns="http://www.w3.org/2000/svg"
  >
    {/* 扭曲头部 */}
    <rect x="3" y="2" width="10" height="10" fill="hsl(var(--chart-5))" />
    <rect x="2" y="4" width="2" height="6" fill="hsl(var(--chart-5))" />
    <rect x="12" y="3" width="2" height="7" fill="hsl(var(--chart-5))" />
    {/* 内部 */}
    <rect x="4" y="3" width="8" height="8" fill="hsl(var(--card))" />
    {/* 错位眼睛 */}
    <rect x="4" y="4" width="2" height="2" fill="hsl(var(--chart-5))" />
    <rect x="4" y="4" width="1" height="1" fill="hsl(var(--destructive))" />
    <rect x="10" y="6" width="2" height="2" fill="hsl(var(--chart-5))" />
    <rect x="11" y="7" width="1" height="1" fill="hsl(var(--destructive))" />
    {/* 扭曲嘴巴 */}
    <rect x="5" y="9" width="1" height="1" fill="hsl(var(--destructive))" />
    <rect x="6" y="8" width="2" height="1" fill="hsl(var(--destructive))" />
    <rect x="8" y="9" width="1" height="1" fill="hsl(var(--destructive))" />
    <rect x="9" y="10" width="1" height="1" fill="hsl(var(--destructive))" />
    {/* 混沌符号 */}
    <rect x="7" y="13" width="2" height="2" fill="hsl(var(--chart-5))" />
    <rect x="6" y="14" width="1" height="1" fill="hsl(var(--chart-5))" />
    <rect x="9" y="14" width="1" height="1" fill="hsl(var(--chart-5))" />
  </svg>
);

// BOSS 6: 预言家 - 带第三只眼
export const IconBossProphet: React.FC<BossIconProps> = ({ size = 32 }) => (
  <svg
    width={size}
    height={size}
    viewBox="0 0 16 16"
    fill="none"
    xmlns="http://www.w3.org/2000/svg"
  >
    {/* 头巾 */}
    <rect x="3" y="0" width="10" height="3" fill="hsl(var(--chart-1))" />
    <rect x="2" y="3" width="12" height="2" fill="hsl(var(--chart-1))" />
    {/* 头部 */}
    <rect x="3" y="5" width="10" height="8" fill="hsl(var(--muted))" />
    <rect x="4" y="6" width="8" height="6" fill="hsl(var(--card))" />
    {/* 第三只眼 */}
    <rect x="6" y="3" width="4" height="3" fill="hsl(var(--chart-1))" />
    <rect x="7" y="4" width="2" height="1" fill="hsl(var(--neon-green))" />
    {/* 普通眼睛 */}
    <rect x="5" y="7" width="2" height="2" fill="hsl(var(--foreground))" />
    <rect x="9" y="7" width="2" height="2" fill="hsl(var(--foreground))" />
    <rect x="5" y="8" width="1" height="1" fill="hsl(var(--chart-1))" />
    <rect x="10" y="8" width="1" height="1" fill="hsl(var(--chart-1))" />
    {/* 胡须 */}
    <rect x="5" y="11" width="1" height="3" fill="hsl(var(--muted-foreground))" />
    <rect x="7" y="11" width="2" height="4" fill="hsl(var(--muted-foreground))" />
    <rect x="10" y="11" width="1" height="3" fill="hsl(var(--muted-foreground))" />
  </svg>
);

// BOSS 7: 镜像魔 - 对称设计
export const IconBossMirror: React.FC<BossIconProps> = ({ size = 32 }) => (
  <svg
    width={size}
    height={size}
    viewBox="0 0 16 16"
    fill="none"
    xmlns="http://www.w3.org/2000/svg"
  >
    {/* 镜框 */}
    <rect x="1" y="1" width="14" height="14" fill="hsl(var(--muted-foreground))" />
    <rect x="2" y="2" width="12" height="12" fill="hsl(var(--card))" />
    {/* 中线 */}
    <rect x="7" y="2" width="2" height="12" fill="hsl(var(--muted))" />
    {/* 左脸 */}
    <rect x="3" y="4" width="3" height="3" fill="hsl(var(--foreground))" />
    <rect x="4" y="5" width="1" height="1" fill="hsl(var(--highlight-glow))" />
    <rect x="3" y="9" width="3" height="2" fill="hsl(var(--foreground))" />
    {/* 右脸 - 镜像但略不同 */}
    <rect x="10" y="4" width="3" height="3" fill="hsl(var(--destructive))" />
    <rect x="11" y="5" width="1" height="1" fill="hsl(var(--chart-4))" />
    <rect x="10" y="9" width="3" height="2" fill="hsl(var(--destructive))" />
    {/* 装饰 */}
    <rect x="0" y="0" width="2" height="2" fill="hsl(var(--chart-4))" />
    <rect x="14" y="0" width="2" height="2" fill="hsl(var(--chart-4))" />
    <rect x="0" y="14" width="2" height="2" fill="hsl(var(--chart-4))" />
    <rect x="14" y="14" width="2" height="2" fill="hsl(var(--chart-4))" />
  </svg>
);

// BOSS 8: 终极AI - 红眼机器
export const IconBossFinal: React.FC<BossIconProps> = ({ size = 32 }) => (
  <svg
    width={size}
    height={size}
    viewBox="0 0 16 16"
    fill="none"
    xmlns="http://www.w3.org/2000/svg"
  >
    {/* 机械外壳 */}
    <rect x="2" y="2" width="12" height="12" fill="hsl(var(--foreground))" />
    <rect x="3" y="3" width="10" height="10" fill="hsl(var(--card))" />
    {/* 红色核心眼睛 */}
    <rect x="5" y="5" width="6" height="6" fill="hsl(var(--destructive))" />
    <rect x="6" y="6" width="4" height="4" fill="hsl(var(--card))" />
    <rect x="7" y="7" width="2" height="2" fill="hsl(var(--destructive))" />
    {/* 外部装甲 */}
    <rect x="0" y="6" width="2" height="4" fill="hsl(var(--foreground))" />
    <rect x="14" y="6" width="2" height="4" fill="hsl(var(--foreground))" />
    <rect x="6" y="0" width="4" height="2" fill="hsl(var(--foreground))" />
    <rect x="6" y="14" width="4" height="2" fill="hsl(var(--foreground))" />
    {/* 能量线 */}
    <rect x="1" y="7" width="1" height="2" fill="hsl(var(--destructive))" />
    <rect x="14" y="7" width="1" height="2" fill="hsl(var(--destructive))" />
    <rect x="7" y="1" width="2" height="1" fill="hsl(var(--destructive))" />
    <rect x="7" y="14" width="2" height="1" fill="hsl(var(--destructive))" />
    {/* 角 */}
    <rect x="0" y="0" width="3" height="1" fill="hsl(var(--destructive))" />
    <rect x="0" y="0" width="1" height="3" fill="hsl(var(--destructive))" />
    <rect x="13" y="0" width="3" height="1" fill="hsl(var(--destructive))" />
    <rect x="15" y="0" width="1" height="3" fill="hsl(var(--destructive))" />
    <rect x="0" y="15" width="3" height="1" fill="hsl(var(--destructive))" />
    <rect x="0" y="13" width="1" height="3" fill="hsl(var(--destructive))" />
    <rect x="13" y="15" width="3" height="1" fill="hsl(var(--destructive))" />
    <rect x="15" y="13" width="1" height="3" fill="hsl(var(--destructive))" />
  </svg>
);

// BOSS图标映射
export const BossIconMap: Record<string, React.FC<BossIconProps>> = {
  rookie: IconBossRookie,
  strategist: IconBossStrategist,
  speed: IconBossSpeed,
  defender: IconBossDefender,
  chaos: IconBossChaos,
  prophet: IconBossProphet,
  mirror: IconBossMirror,
  final: IconBossFinal,
};

interface BossIconComponentProps {
  bossId: string;
  size?: number;
  className?: string;
}

export const BossIcon: React.FC<BossIconComponentProps> = ({ bossId, size = 32, className }) => {
  const IconComponent = BossIconMap[bossId];

  if (!IconComponent) {
    return <span className={className}>👾</span>;
  }

  return (
    <span className={className}>
      <IconComponent size={size} />
    </span>
  );
};
