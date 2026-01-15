# 五子棋 1988 - 像素 Roguelike 五子棋

> **本项目由阿里云 ESA 提供加速、计算和保护**

<div align="center">
  <img src="https://img.alicdn.com/imgextra/i3/O1CN01H1UU3i1Cti9lYtFrs_!!6000000000139-2-tps-7534-844.png" alt="Logo" width="600" />
</div>

将经典五子棋融合 Roguelike 随机要素，打造复古像素风硬核对战体验

---

# 🎮 Pixel Gobang

**当街机厅的 CRT 扫描线遇上硬核 Roguelike**

## 🚀 项目简介 (Project Overview)

**五子棋 1988** (代号: Pixel Gobang) 是一款融合了 Roguelike 随机要素与复古像素美学的创新五子棋游戏。它不仅保留了经典五子棋的策略深度，更通过技能系统、BOSS 挑战、诅咒机制等创新玩法，让每一局对弈都充满未知与惊喜。

我们从三个维度重新定义棋类游戏：

### 🛠️ 策略深度：不只是下棋 (Strategy)

- **技能系统**：悔棋、挪子、粉碎、激光等主动技能改变战局
- **BOSS 机制**：每关独特 BOSS 拥有特殊 AI 行为与能力
- **诅咒系统**：随机负面效果增加挑战难度

### 🎨 复古美学：致敬黄金时代 (Aesthetics)

- **像素艺术**：Press Start 2P 字体 + 扫描线特效
- **CRT 滤镜**：还原 80 年代街机厅的视觉体验
- **8-bit 音效**：经典电子音营造沉浸氛围

### 🧠 技术深度：现代工程化实践 (Technical Depth)

- **Minimax AI**：α-β 剪枝算法实现多难度阶梯
- **状态持久化**：Zustand persist 自动保存游戏进度
- **响应式设计**：完美适配桌面与移动端

---

## ✨ 核心功能 (Key Features)

### 🎲 经典五子棋

- 15×15 标准棋盘，先连成五子者胜
- 流畅的落子动画与视觉反馈
- 自动检测胜负与禁手规则

### ⚔️ 技能系统

| 技能 | 消耗 | 效果                   |
| ---- | ---- | ---------------------- |
| 悔棋 | 2    | 撤销最后一步           |
| 挪子 | 3    | 移动己方棋子到相邻空位 |
| 粉碎 | 4    | 清除 3×3 区域所有棋子  |
| 激光 | 5    | 清除整行或整列         |
| 故障 | 3    | AI 下一步随机失误      |
| 降智 | 2    | 暂时降低 AI 难度       |

### 👾 BOSS 挑战

- 多关卡渐进式难度设计
- 每个 BOSS 拥有独特的 AI 行为模式
- 击败 BOSS 获得技能奖励选择

### 🎭 诅咒机制

- 随机触发的负面效果增加变数
- 策略性地规避或利用诅咒

### 📊 进度系统

- 自动保存游戏进度
- 解锁新技能与关卡
- 成就追踪

---

## 🛠 技术栈 (Tech Stack)

本项目采用现代化前端架构：

| 类别     | 技术选型                                    |
| -------- | ------------------------------------------- |
| 框架层   | React 19.2 + React Router 7 + React Query 5 |
| 构建工具 | Vite 7.3 + @vitejs/plugin-react-swc         |
| 样式系统 | Tailwind CSS 4.1 + tailwindcss-animate      |
| UI 组件  | Radix UI + shadcn/ui + Lucide Icons         |
| 状态管理 | Zustand 5 (含 persist 中间件)               |
| 动画库   | Framer Motion 12                            |
| 音效库   | Howler 2                                    |
| 表单验证 | Zod 4 + React Hook Form 7                   |
| 代码规范 | Biome 2.3                                   |
| 测试框架 | Vitest 4 + Testing Library                  |

---

## 🏗 项目结构 (Architecture)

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
│   │   └── utils.ts           # 工具函数
│   ├── index.css              # 全局样式 + CSS 变量 + 动画
│   └── App.tsx                # 路由入口
├── public/                    # 静态资源
├── biome.json                 # Biome 配置
├── vite.config.ts             # Vite 配置
├── tsconfig.json              # TypeScript 配置
└── package.json               # 依赖配置
```

---

## 🚀 快速开始 (Getting Started)

### 1. 环境准备

确保您的环境已安装 Node.js (推荐 v18+) 和 pnpm。

### 2. 安装依赖

```bash
# 克隆项目
git clone <YOUR_GIT_URL>
cd pixel-gobang

# 安装依赖
pnpm install
```

### 3. 启动开发服务器

```bash
pnpm dev
```

现在访问 [http://localhost:8080](http://localhost:8080) 即可开始游戏！

### 4. 其他命令

```bash
pnpm build        # 生产环境构建
pnpm preview      # 预览生产构建
pnpm lint         # Biome 代码检查
pnpm format       # Biome 代码格式化
pnpm check        # Biome 检查 + 自动修复
pnpm test         # 运行测试
pnpm test:watch   # 监听模式测试
```

---

## 📦 部署 (Deployment)

本项目支持部署到所有现代静态托管平台（Vercel, Netlify, GitHub Pages, ESA Pages 等）。

1. **构建项目**：

```bash
pnpm build
```

构建产物将输出到 `dist` 目录。

2. **部署**：

将 `dist` 目录内容发布到您的静态 Web 服务器即可。

---

## 🎨 设计资源 (Design Resources)

- **字体**: [Press Start 2P](https://fonts.google.com/specimen/Press+Start+2P) (标题), [VT323](https://fonts.google.com/specimen/VT323) (正文)
- **图标**: Lucide React + 自定义像素风图标
- **配色**: 支持亮色/暗色主题切换

---

## 🤝 贡献说明 (Contributing)

欢迎提交 Issue 和 Pull Request 帮助改进项目！

提交前请确保通过 lint 和构建检查：

```bash
pnpm check
pnpm build
```

### 开发规范

- 所有开发在新分支进行
- Commit 使用中文
- PR 前进行 Code Review
- 中文注释采用 JSDoc 规范

---

## 📜 许可证 (License)

MIT License

---

## 🔗 相关链接

- [开发指南 (Agent.md)](./Agent.md) - 详细的开发文档与模块说明
