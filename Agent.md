# 🎮 五子棋 1988 - Agent 开发指南

> Pixel Gobang - 融合 Roguelike 元素的复古像素风五子棋游戏

---

## 📦 项目概览

| 属性         | 描述                                            |
| ------------ | ----------------------------------------------- |
| **项目类型** | 单页面 Web 游戏应用                             |
| **核心玩法** | 五子棋 + Roguelike 随机要素 + 技能系统          |
| **设计风格** | 复古像素风 (Press Start 2P 字体 + 扫描线效果)   |
| **技术栈**   | React 19 + TypeScript + Vite 7 + Tailwind CSS 4 |

---

## 🛠️ 技术架构

### 核心依赖

```
框架层:     React 19.2 + React Router 7 + React Query 5
构建工具:   Vite 7.3 + @vitejs/plugin-react-swc
样式系统:   Tailwind CSS 4.1 + tailwindcss-animate
UI 组件:    Radix UI (全家桶) + shadcn/ui + Lucide Icons
状态管理:   Zustand 5 (含 persist 中间件)
动画库:     Framer Motion 12
音效库:     Howler 2
验证:       Zod 4 + React Hook Form 7
Lint:       Biome 2.3
测试:       Vitest 4 + Testing Library
```

### 项目结构

```
pixel-gobang/
├── src/
│   ├── components/
│   │   ├── game/              # 游戏核心组件 (11个)
│   │   │   ├── GameBoard.tsx      # 棋盘渲染 + 交互
│   │   │   ├── GamePiece.tsx      # 棋子组件
│   │   │   ├── GameHUD.tsx        # 游戏状态信息
│   │   │   ├── GameOverlay.tsx    # 菜单/胜负弹窗
│   │   │   ├── SkillBar.tsx       # 技能栏
│   │   │   ├── EnergyBar.tsx      # 能量条
│   │   │   ├── RewardScreen.tsx   # 奖励选择界面
│   │   │   ├── ParticleLayer.tsx  # 粒子特效层
│   │   │   ├── SoundManager.tsx   # 音效管理
│   │   │   ├── PixelIcons.tsx     # 像素风图标库
│   │   │   └── BossIcons.tsx      # BOSS 图标
│   │   └── ui/                # shadcn/ui 组件 (49个)
│   ├── stores/
│   │   └── gameStore.ts       # 核心游戏状态 (1850+ 行)
│   ├── hooks/
│   │   ├── use-mobile.tsx     # 移动端检测
│   │   ├── use-sound.ts       # 音效 Hook
│   │   └── use-toast.ts       # Toast Hook
│   ├── pages/
│   │   ├── Index.tsx          # 主游戏页面
│   │   └── NotFound.tsx       # 404 页面
│   ├── lib/
│   │   └── utils.ts           # 工具函数 (cn 等)
│   ├── index.css              # 全局样式 + CSS 变量 + 动画
│   └── App.tsx                # 路由入口
├── public/                    # 静态资源
├── biome.json                 # Biome 配置
├── vite.config.ts             # Vite 配置
├── tsconfig.json              # TypeScript 配置
└── package.json               # 依赖配置
```

---

## 🎯 核心模块说明

### 1. 游戏状态 (`gameStore.ts`)

> **体量**: 1852 行，是项目最核心的模块

#### 关键类型定义

```typescript
type CellState = "player" | "ai" | null;
type GamePhase = "menu" | "playing" | "victory" | "defeat" | "reward" | ...;
type SkillType = "offensive" | "defensive" | "utility";
type AIDifficulty = "easy" | "medium" | "hard" | "nightmare";
```

#### 核心系统

| 系统          | 描述                                    | 关键函数                                    |
| ------------- | --------------------------------------- | ------------------------------------------- |
| **棋盘系统**  | 15×15 棋盘                              | `createEmptyBoard()`, `placePiece()`        |
| **AI 系统**   | Minimax 算法 + α-β 剪枝                 | `aiMove()`                                  |
| **技能系统**  | 6+ 种技能 (Undo, Swap, Crush, Laser...) | `activateSkill()`, `executeSkillOnTarget()` |
| **BOSS 系统** | 每关独特 BOSS + 特殊能力                | `getBossForLevel()`                         |
| **诅咒系统**  | 随机负面效果                            | `rollCursesForLevel()`                      |
| **奖励系统**  | 胜利后选择技能                          | `generateRewardOptions()`                   |
| **持久化**    | Zustand persist                         | 游戏进度自动保存                            |

### 2. 技能列表 (`ALL_SKILLS`)

| 技能 ID  | 名称 | 消耗 | 效果                   |
| -------- | ---- | ---- | ---------------------- |
| `undo`   | 悔棋 | 2    | 撤销最后一步           |
| `swap`   | 挪子 | 3    | 移动己方棋子到相邻空位 |
| `crush`  | 粉碎 | 4    | 清除 3×3 区域所有棋子  |
| `laser`  | 激光 | 5    | 清除整行/列            |
| `glitch` | 故障 | 3    | AI 下一步随机失误      |
| `dumb`   | 降智 | 2    | 暂时降低 AI 难度       |

### 3. 视觉系统 (`index.css`)

#### 自定义 CSS 变量

```css
/* 游戏专用 Token */
--highlight-glow: 35 100% 55%; /* 高亮发光 */
--warning-red: 0 85% 60%; /* 警告红 */
--player-black: 0 0% 8%; /* 玩家棋子颜色 */
--ai-white: 0 0% 95%; /* AI 棋子颜色 */
--board-bg: 40 30% 85%; /* 棋盘背景 */
--pixel-shadow: 4px 4px 0px...; /* 像素阴影 */
```

#### 关键动画

- `piece-drop`: 棋子落下弹跳
- `glitch`: 故障闪烁效果
- `piece-glow`: 连续棋子呼吸发光
- `piece-danger`: 危险棋子抖动
- `scanlines`: 扫描线叠加层

---

## 🧪 开发命令

```bash
pnpm dev          # 启动开发服务器 (localhost:8080)
pnpm build        # 生产环境构建
pnpm preview      # 预览生产构建
pnpm lint         # Biome 检查
pnpm format       # Biome 格式化
pnpm check        # Biome 检查 + 自动修复
pnpm test         # 运行测试
pnpm test:watch   # 监听模式测试
```

---

## 📝 开发规范

### 代码风格 (Biome)

- **缩进**: 2 空格
- **引号**: 双引号
- **行宽**: 100 字符
- **组织导入**: 自动排序

### TypeScript 配置

- 路径别名: `@/*` → `./src/*`
- `strictNullChecks`: 关闭 (宽松模式)
- `noImplicitAny`: 关闭

### Git 工作流

- 所有开发在新分支进行
- Commit 使用中文
- PR 前进行 Code Review

---

## 🚀 快速上手

### 添加新技能

1. 在 `gameStore.ts` 的 `ALL_SKILLS` 数组添加技能定义
2. 在 `executeSkillOnTarget()` 中实现技能逻辑
3. 在 `PixelIcons.tsx` 添加技能图标

### 添加新 BOSS

1. 在 `ALL_BOSSES` 数组添加 BOSS 定义
2. 配置 `difficulty`, `aiDepth`, `specialAbility`
3. 在 `BossIcons.tsx` 添加 BOSS 肖像

### 修改棋盘样式

1. 编辑 `index.css` 中的 CSS 变量
2. 修改 `GameBoard.tsx` 的 SVG 网格渲染
3. 调整 `GamePiece.tsx` 的棋子样式

---

## 📁 关键文件速查

| 功能       | 文件路径                            |
| ---------- | ----------------------------------- |
| 游戏入口   | `src/pages/Index.tsx`               |
| 核心状态   | `src/stores/gameStore.ts`           |
| 棋盘渲染   | `src/components/game/GameBoard.tsx` |
| 全局样式   | `src/index.css`                     |
| Vite 配置  | `vite.config.ts`                    |
| Biome 配置 | `biome.json`                        |
| TS 配置    | `tsconfig.json`                     |

---

## 🎨 设计资源

- **字体**: [Press Start 2P](https://fonts.google.com/specimen/Press+Start+2P) (标题), [VT323](https://fonts.google.com/specimen/VT323) (正文)
- **图标**: Lucide React + 自定义像素图标
- **配色**: 支持亮色/暗色主题 (CSS 变量切换)

---

_最后更新: 2026-01-15_
