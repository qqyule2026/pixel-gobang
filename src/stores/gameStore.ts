import { create } from 'zustand';
import { persist } from 'zustand/middleware';

export type CellState = null | 'player' | 'ai';
export type GamePhase = 'menu' | 'playing' | 'victory' | 'defeat' | 'reward' | 'paused';
export type SkillType = 'active' | 'passive';
export type AIDifficulty = 'easy' | 'normal' | 'hard' | 'insane';

// BOSS系统 - 每关一个独特BOSS
export interface Boss {
  id: string;
  name: string;
  nameCn: string;
  title: string;
  description: string;
  level: number;
  difficulty: AIDifficulty;
  aiDepth: number;
  specialAbility: string;
  dialogue: {
    intro: string;
    taunt: string;
    defeat: string;
  };
}

export const ALL_BOSSES: Boss[] = [
  {
    id: 'rookie',
    name: 'RookieBot',
    nameCn: '新手教官',
    title: 'Lv.1 训练场守卫',
    description: '一个友善的训练机器人，专门教导新手基础策略',
    level: 1,
    difficulty: 'normal',
    aiDepth: 2,
    specialAbility: '无特殊能力',
    dialogue: {
      intro: '欢迎来到训练场！让我看看你的实力！',
      taunt: '不错的一手，但还需要更多练习。',
      defeat: '你已经准备好面对更强的对手了！',
    },
  },
  {
    id: 'strategist',
    name: 'The Strategist',
    nameCn: '策略大师',
    title: 'Lv.2 棋院院长',
    description: '精通棋道的老牌高手，擅长布局和防守',
    level: 2,
    difficulty: 'normal',
    aiDepth: 3,
    specialAbility: '深谋远虑：AI思考深度+1',
    dialogue: {
      intro: '棋道之精髓，在于布局。来，让我指点你。',
      taunt: '你的棋路我早已看穿三步。',
      defeat: '后生可畏...我输得心服口服。',
    },
  },
  {
    id: 'speed',
    name: 'SpeedDemon',
    nameCn: '速攻狂魔',
    title: 'Lv.3 闪电侠客',
    description: '以极快的反应速度著称，擅长快攻战术',
    level: 3,
    difficulty: 'hard',
    aiDepth: 3,
    specialAbility: '闪电战术：AI必定先手',
    dialogue: {
      intro: '在你眨眼之间，胜负已定！',
      taunt: '太慢了！跟上我的节奏！',
      defeat: '不可能...没人比我更快...',
    },
  },
  {
    id: 'defender',
    name: 'IronWall',
    nameCn: '防守铁壁',
    title: 'Lv.4 不动明王',
    description: '拥有钢铁般防守的战士，几乎不可能被突破',
    level: 4,
    difficulty: 'hard',
    aiDepth: 3,
    specialAbility: '铜墙铁壁：AI优先防守，悔棋消耗+1',
    dialogue: {
      intro: '我的防线坚不可摧！试试能否突破我！',
      taunt: '在我的防守面前，你的进攻毫无意义。',
      defeat: '你...找到了我防守的破绽...',
    },
  },
  {
    id: 'chaos',
    name: 'ChaosMage',
    nameCn: '混沌术士',
    title: 'Lv.5 虚空行者',
    description: '操纵混沌能量的神秘法师，战斗充满随机性',
    level: 5,
    difficulty: 'hard',
    aiDepth: 4,
    specialAbility: '混沌之力：每5回合随机在棋盘放置一颗AI棋子',
    dialogue: {
      intro: '混沌即秩序，秩序即混沌！',
      taunt: '你永远无法预测我的下一步！',
      defeat: '混沌...终将归于平静...',
    },
  },
  {
    id: 'prophet',
    name: 'Oracle',
    nameCn: '预言家',
    title: 'Lv.6 命运之眼',
    description: '能看透未来的神秘存在，似乎能预判你的每一步',
    level: 6,
    difficulty: 'hard',
    aiDepth: 4,
    specialAbility: '预言之眼：AI思考深度+2',
    dialogue: {
      intro: '我已看透你的未来...你将在此止步。',
      taunt: '这一手，我早在三步前就已预见。',
      defeat: '未来...已被你改写...',
    },
  },
  {
    id: 'mirror',
    name: 'Doppelganger',
    nameCn: '镜像魔',
    title: 'Lv.7 影之分身',
    description: '能复制对手技能的诡异存在',
    level: 7,
    difficulty: 'insane',
    aiDepth: 4,
    specialAbility: '镜像术：你每使用一个技能，AI下回合获得等量能量',
    dialogue: {
      intro: '我就是你，你就是我...',
      taunt: '你的技能，现在是我的了。',
      defeat: '镜子...碎了...',
    },
  },
  {
    id: 'final',
    name: 'OMEGA-X',
    nameCn: '终极AI',
    title: 'Lv.8+ 最终试炼',
    description: '传说中的终极人工智能，集所有BOSS能力于一身',
    level: 8,
    difficulty: 'insane',
    aiDepth: 5,
    specialAbility: '全知全能：结合所有BOSS能力',
    dialogue: {
      intro: '人类...准备好迎接最终试炼了吗？',
      taunt: '你的一切，都在我的计算之中。',
      defeat: '不...可能...我是完美的...',
    },
  },
];

export interface Skill {
  id: string;
  name: string;
  nameCn: string;
  description: string;
  cost: number;
  icon: string;
  type: SkillType;
  requiresTarget?: 'cell' | 'piece' | 'row' | 'none';
  rarity?: 'common' | 'rare' | 'legendary';
}

export interface Position {
  row: number;
  col: number;
}

// 诅咒系统 - 每局随机debuff
export interface Curse {
  id: string;
  name: string;
  nameCn: string;
  description: string;
  icon: string;
  minLevel: number; // 最低出现关卡
  severity: 'mild' | 'harsh' | 'brutal';
}

export const ALL_CURSES: Curse[] = [
  {
    id: 'energyDrain',
    name: 'Energy Drain',
    nameCn: '能量枯竭',
    description: '本局起始能量-2',
    icon: '🔋',
    minLevel: 1,
    severity: 'mild',
  },
  {
    id: 'fragile',
    name: 'Fragile',
    nameCn: '脆弱',
    description: '本局HP上限-1',
    icon: '💔',
    minLevel: 2,
    severity: 'harsh',
  },
  {
    id: 'aiAdvantage',
    name: 'AI Advantage',
    nameCn: 'AI先手',
    description: 'AI每局必定先手',
    icon: '⚡',
    minLevel: 1,
    severity: 'mild',
  },
  {
    id: 'nerfed',
    name: 'Nerfed',
    nameCn: '技能削弱',
    description: '所有技能消耗+1',
    icon: '📉',
    minLevel: 2,
    severity: 'harsh',
  },
  {
    id: 'slowRecovery',
    name: 'Slow Recovery',
    nameCn: '回复迟缓',
    description: '每回合能量回复减半',
    icon: '🐢',
    minLevel: 1,
    severity: 'mild',
  },
  {
    id: 'countdown',
    name: 'Countdown',
    nameCn: '倒计时',
    description: '30回合内未获胜则判负',
    icon: '⏰',
    minLevel: 3,
    severity: 'harsh',
  },
  {
    id: 'fog',
    name: 'Fog of War',
    nameCn: '战争迷雾',
    description: 'AI的棋子延迟1回合显示',
    icon: '🌫️',
    minLevel: 2,
    severity: 'mild',
  },
  {
    id: 'sabotage',
    name: 'Sabotage',
    nameCn: '破坏者',
    description: 'AI会随机放置1个隐藏棋子',
    icon: '💣',
    minLevel: 4,
    severity: 'harsh',
  },
  {
    id: 'noUndo',
    name: 'No Regrets',
    nameCn: '覆水难收',
    description: '无法使用悔棋技能',
    icon: '🚫',
    minLevel: 2,
    severity: 'mild',
  },
  {
    id: 'blindSpot',
    name: 'Blind Spot',
    nameCn: '盲区',
    description: '连珠提示无效（无发光/抖动）',
    icon: '👁️',
    minLevel: 3,
    severity: 'harsh',
  },
  {
    id: 'aiRevenge',
    name: 'AI Revenge',
    nameCn: 'AI复仇',
    description: '你每使用一个技能，AI下回合智力+1',
    icon: '🔥',
    minLevel: 4,
    severity: 'brutal',
  },
  {
    id: 'taxCollector',
    name: 'Tax Collector',
    nameCn: '收税官',
    description: '每5回合损失1点能量',
    icon: '💰',
    minLevel: 3,
    severity: 'harsh',
  },
];

// 完整技能池
export const ALL_SKILLS: Skill[] = [
  {
    id: 'undo',
    name: 'Undo',
    nameCn: '悔棋',
    description: '撤回上一步（包括AI的那一步）',
    cost: 1,
    icon: '↩️',
    type: 'active',
    requiresTarget: 'none',
    rarity: 'common',
  },
  {
    id: 'swap',
    name: 'Swap',
    nameCn: '移花接木',
    description: '移动己方一颗棋子到相邻空位',
    cost: 2,
    icon: '🔄',
    type: 'active',
    requiresTarget: 'piece',
    rarity: 'common',
  },
  {
    id: 'crush',
    name: 'Crush',
    nameCn: '重力塌陷',
    description: '摧毁指定3x3区域内的所有棋子',
    cost: 3,
    icon: '💥',
    type: 'active',
    requiresTarget: 'cell',
    rarity: 'rare',
  },
  {
    id: 'laser',
    name: 'Laser',
    nameCn: '激光扫描',
    description: '消除横向或纵向的一整行棋子',
    cost: 4,
    icon: '⚡',
    type: 'active',
    requiresTarget: 'row',
    rarity: 'rare',
  },
  {
    id: 'glitch',
    name: 'Glitch',
    nameCn: '指鹿为马',
    description: '将AI的上一颗棋子强制变成玩家颜色，屏幕会短暂花屏',
    cost: 2,
    icon: '🦌',
    type: 'active',
    requiresTarget: 'none',
    rarity: 'rare',
  },
  {
    id: 'dumb',
    name: 'Dumb',
    nameCn: '降智光环',
    description: 'AI下一回合强制随机落子',
    cost: 3,
    icon: '🤪',
    type: 'active',
    requiresTarget: 'none',
    rarity: 'common',
  },
  {
    id: 'scopeCreep',
    name: 'Scope Creep',
    nameCn: '甲方需求',
    description: '被动：本局改为六子连珠才算赢，但每回合回蓝+2',
    cost: 0,
    icon: '📋',
    type: 'passive',
    requiresTarget: 'none',
    rarity: 'legendary',
  },
  {
    id: 'energyBoost',
    name: 'Energy Boost',
    nameCn: '超频芯片',
    description: '被动：最大蓝量+2，每局开始时满蓝',
    cost: 0,
    icon: '🔋',
    type: 'passive',
    requiresTarget: 'none',
    rarity: 'rare',
  },
  {
    id: 'lifeSteal',
    name: 'Life Steal',
    nameCn: '生命窃取',
    description: '被动：每获得1次胜利回复1点HP',
    cost: 0,
    icon: '❤️‍🔥',
    type: 'passive',
    requiresTarget: 'none',
    rarity: 'legendary',
  },
  {
    id: 'quickThink',
    name: 'Quick Think',
    nameCn: '急智',
    description: '被动：每3回合额外回复1点能量',
    cost: 0,
    icon: '💡',
    type: 'passive',
    requiresTarget: 'none',
    rarity: 'common',
  },
];

// 初始技能（空的，需要通过奖励获得）
const STARTER_SKILLS: string[] = [];

export interface GameState {
  // Board State
  board: CellState[][];
  boardSize: number;
  
  // Game State
  phase: GamePhase;
  currentTurn: 'player' | 'ai';
  moveHistory: Array<{ position: Position; player: 'player' | 'ai' }>;
  winningLine: Position[] | null;
  turnCount: number;
  maxTurns: number | null; // For countdown curse
  
  // Player Stats
  hp: number;
  maxHp: number;
  energy: number;
  maxEnergy: number;
  level: number;
  
  // AI/BOSS
  aiDifficulty: AIDifficulty;
  aiDepth: number;
  aiRevengeStacks: number; // For aiRevenge curse
  currentBoss: Boss | null; // Current level BOSS
  bossDialogueShown: boolean; // Whether intro dialogue was shown
  chaosAbilityCounter: number; // For chaos boss ability
  mirrorEnergyGain: number; // For mirror boss ability
  
  // Curse system
  activeCurses: string[];
  hiddenAiPieces: Position[]; // For fog curse
  sabotageUsed: boolean; // For sabotage curse
  
  // Skills
  ownedSkillIds: string[];
  activeSkill: string | null;
  selectedPiece: Position | null; // For swap skill
  skillCostModifier: number; // For nerfed curse
  
  // Passive effects
  aiDumbNextTurn: boolean;
  winCondition: number; // 5 or 6 for scopeCreep
  energyRecoveryBonus: number;
  hasLifeSteal: boolean;
  hasQuickThink: boolean;
  
  // Visual effects
  glitchEffect: boolean;
  laserDirection: 'horizontal' | 'vertical' | null;
  laserPosition: number | null;
  screenShake: boolean;
  
  // Last placed piece for animations
  lastMove: Position | null;
  
  // Danger pieces - pieces that form near-winning line (clears after next move)
  dangerPieces: Position[];
  
  // Particles for animation
  particles: Array<{ id: string; x: number; y: number; tx: number; ty: number; color?: string }>;
  
  // Reward system
  rewardOptions: Skill[];
  
  // Computed
  getOwnedSkills: () => Skill[];
  getAvailableRewards: () => Skill[];
  getBossForLevel: (level: number) => Boss;
  getActiveCurseObjects: () => Curse[];
  rollCursesForLevel: (level: number) => string[];
  
  // Actions
  initGame: () => void;
  startNewRun: () => void;
  placePiece: (row: number, col: number) => boolean;
  aiMove: () => void;
  checkWin: (row: number, col: number, player: 'player' | 'ai') => Position[] | null;
  findConnectedPieces: (row: number, col: number, player: 'player' | 'ai') => number;
  
  // Skill actions
  activateSkill: (skillId: string) => void;
  executeSkillOnTarget: (row: number, col: number) => void;
  cancelSkill: () => void;
  
  // Individual skill implementations
  executeUndo: () => void;
  executeSwap: (fromRow: number, fromCol: number, toRow: number, toCol: number) => void;
  executeCrush: (centerRow: number, centerCol: number) => void;
  executeLaser: (position: number, direction: 'horizontal' | 'vertical') => void;
  executeGlitch: () => void;
  executeDumb: () => void;
  
  // Reward system
  generateRewardOptions: () => void;
  selectReward: (skillId: string) => void;
  
  // Utilities
  addParticles: (x: number, y: number, count?: number, color?: string) => void;
  clearParticles: () => void;
  resetGame: () => void;
  setPhase: (phase: GamePhase) => void;
  recoverEnergy: (amount: number) => void;
  triggerGlitch: () => void;
  triggerScreenShake: () => void;
  revealHiddenPieces: () => void;
}

const BOARD_SIZE = 15;

const createEmptyBoard = (): CellState[][] => 
  Array(BOARD_SIZE).fill(null).map(() => Array(BOARD_SIZE).fill(null));

const DIRECTIONS = [
  [0, 1],   // horizontal
  [1, 0],   // vertical
  [1, 1],   // diagonal
  [1, -1],  // anti-diagonal
];

// Find all pieces that form a danger line (winCondition - 1) with open ends
const findDangerPieces = (
  board: CellState[][],
  row: number,
  col: number,
  player: 'player' | 'ai',
  winCondition: number,
  boardSize: number
): Position[] => {
  const dangerPieces: Position[] = [];
  
  for (const [dr, dc] of DIRECTIONS) {
    const line: Position[] = [{ row, col }];
    let openEnds = 0;
    
    // Check positive direction
    for (let i = 1; i < winCondition; i++) {
      const nr = row + dr * i;
      const nc = col + dc * i;
      if (nr < 0 || nr >= boardSize || nc < 0 || nc >= boardSize) break;
      if (board[nr][nc] === null) {
        openEnds++;
        break;
      }
      if (board[nr][nc] !== player) break;
      line.push({ row: nr, col: nc });
    }
    
    // Check negative direction
    for (let i = 1; i < winCondition; i++) {
      const nr = row - dr * i;
      const nc = col - dc * i;
      if (nr < 0 || nr >= boardSize || nc < 0 || nc >= boardSize) break;
      if (board[nr][nc] === null) {
        openEnds++;
        break;
      }
      if (board[nr][nc] !== player) break;
      line.unshift({ row: nr, col: nc });
    }
    
    // Only add if exactly winCondition - 1 pieces with at least one open end
    if (line.length === winCondition - 1 && openEnds > 0) {
      for (const pos of line) {
        // Avoid duplicates
        if (!dangerPieces.some(p => p.row === pos.row && p.col === pos.col)) {
          dangerPieces.push(pos);
        }
      }
    }
  }
  
  return dangerPieces;
};

export const useGameStore = create<GameState>()(
  persist(
    (set, get) => ({
      // Initial State
      board: createEmptyBoard(),
      boardSize: BOARD_SIZE,
      phase: 'menu' as GamePhase,
      currentTurn: 'player' as const,
      moveHistory: [],
      winningLine: null,
      turnCount: 0,
      maxTurns: null,
      hp: 3,
      maxHp: 3,
      energy: 3,
      maxEnergy: 5,
      level: 1,
      aiDifficulty: 'normal' as AIDifficulty,
      aiDepth: 2,
      aiRevengeStacks: 0,
      currentBoss: null as Boss | null,
      bossDialogueShown: false,
      chaosAbilityCounter: 0,
      mirrorEnergyGain: 0,
      activeCurses: [] as string[],
      hiddenAiPieces: [] as Position[],
      sabotageUsed: false,
      ownedSkillIds: STARTER_SKILLS,
      activeSkill: null,
      selectedPiece: null,
      skillCostModifier: 0,
      aiDumbNextTurn: false,
      winCondition: 5,
      energyRecoveryBonus: 0,
      hasLifeSteal: false,
      hasQuickThink: false,
      glitchEffect: false,
      laserDirection: null,
      laserPosition: null,
      screenShake: false,
      lastMove: null,
      dangerPieces: [],
      particles: [],
      rewardOptions: [],

      getOwnedSkills: () => {
        const { ownedSkillIds } = get();
        return ALL_SKILLS.filter(s => ownedSkillIds.includes(s.id));
      },

      getAvailableRewards: () => {
        const { ownedSkillIds } = get();
        return ALL_SKILLS.filter(s => !ownedSkillIds.includes(s.id));
      },
      
      getActiveCurseObjects: () => {
        const { activeCurses } = get();
        return ALL_CURSES.filter(c => activeCurses.includes(c.id));
      },
      
      rollCursesForLevel: (level: number) => {
        // More curses at higher levels
        const numCurses = Math.min(3, Math.floor(level / 2));
        if (numCurses === 0) return [];
        
        const availableCurses = ALL_CURSES.filter(c => c.minLevel <= level);
        const selectedCurses: string[] = [];
        const shuffled = [...availableCurses].sort(() => Math.random() - 0.5);
        
        // Weight by severity - brutal less likely early
        for (const curse of shuffled) {
          if (selectedCurses.length >= numCurses) break;
          
          // Skip brutal curses before level 5
          if (curse.severity === 'brutal' && level < 5) continue;
          
          // 70% chance for mild, 50% for harsh, 30% for brutal
          const chance = curse.severity === 'mild' ? 0.7 : 
                        curse.severity === 'harsh' ? 0.5 : 0.3;
          
          if (Math.random() < chance) {
            selectedCurses.push(curse.id);
          }
        }
        
        return selectedCurses;
      },

      getBossForLevel: (level: number) => {
        // Get boss for current level
        const boss = ALL_BOSSES.find(b => b.level === level);
        if (boss) return boss;
        // For levels > 8, return final boss with scaled difficulty
        const finalBoss = ALL_BOSSES.find(b => b.id === 'final')!;
        return {
          ...finalBoss,
          level,
          title: `Lv.${level} 最终试炼`,
          aiDepth: Math.min(6, 5 + Math.floor((level - 8) / 2)),
        };
      },

      startNewRun: () => {
        set({
          board: createEmptyBoard(),
          phase: 'reward', // Start with initial skill selection
          currentTurn: 'player',
          moveHistory: [],
          winningLine: null,
          turnCount: 0,
          maxTurns: null,
          hp: 1,
          maxHp: 1,
          energy: 3,
          maxEnergy: 5,
          level: 1,
          aiDifficulty: 'normal',
          aiDepth: 2,
          aiRevengeStacks: 0,
          currentBoss: null,
          bossDialogueShown: false,
          chaosAbilityCounter: 0,
          mirrorEnergyGain: 0,
          activeCurses: [],
          hiddenAiPieces: [],
          sabotageUsed: false,
          ownedSkillIds: [],
          activeSkill: null,
          selectedPiece: null,
          skillCostModifier: 0,
          aiDumbNextTurn: false,
          winCondition: 5,
          energyRecoveryBonus: 0,
          hasLifeSteal: false,
          hasQuickThink: false,
          lastMove: null,
          particles: [],
          screenShake: false,
        });
        get().generateRewardOptions();
      },

      initGame: () => {
        const { ownedSkillIds, level, getBossForLevel, rollCursesForLevel, hp, maxHp } = get();
        
        // Get boss for this level
        const boss = getBossForLevel(level);
        
        // Roll curses for this level
        const curses = rollCursesForLevel(level);
        
        // Check for passive effects
        const hasScopeCreep = ownedSkillIds.includes('scopeCreep');
        const hasEnergyBoost = ownedSkillIds.includes('energyBoost');
        const hasLifeSteal = ownedSkillIds.includes('lifeSteal');
        const hasQuickThink = ownedSkillIds.includes('quickThink');
        
        let newMaxEnergy = hasEnergyBoost ? 7 : 5;
        let startEnergy = hasEnergyBoost ? newMaxEnergy : 3;
        let effectiveMaxHp = maxHp;
        let effectiveHp = hp;
        let skillCostMod = 0;
        let maxTurns: number | null = null;
        
        // Apply curse effects
        if (curses.includes('energyDrain')) {
          startEnergy = Math.max(0, startEnergy - 2);
        }
        if (curses.includes('fragile')) {
          effectiveMaxHp = Math.max(1, maxHp - 1);
          effectiveHp = Math.min(effectiveHp, effectiveMaxHp);
        }
        if (curses.includes('nerfed')) {
          skillCostMod = 1;
        }
        if (curses.includes('countdown')) {
          maxTurns = 30;
        }
        
        // Apply boss-specific skill cost modifier
        if (boss.id === 'defender') {
          skillCostMod += 1; // Defender makes undo cost more
        }
        
        // Speed boss always goes first
        const aiGoesFirst = boss.id === 'speed' || curses.includes('aiAdvantage') || 
          (level >= 3 && Math.random() < (level - 2) * 0.1);
        
        set({
          board: createEmptyBoard(),
          phase: 'playing',
          currentTurn: aiGoesFirst ? 'ai' : 'player',
          moveHistory: [],
          winningLine: null,
          turnCount: 0,
          maxTurns,
          energy: startEnergy,
          maxEnergy: newMaxEnergy,
          maxHp: effectiveMaxHp,
          hp: effectiveHp,
          lastMove: null,
          dangerPieces: [],
          particles: [],
          activeSkill: null,
          selectedPiece: null,
          skillCostModifier: skillCostMod,
          aiDumbNextTurn: false,
          aiRevengeStacks: 0,
          activeCurses: curses,
          hiddenAiPieces: [],
          sabotageUsed: false,
          winCondition: hasScopeCreep ? 6 : 5,
          energyRecoveryBonus: hasScopeCreep ? 2 : 0,
          hasLifeSteal,
          hasQuickThink,
          glitchEffect: false,
          laserDirection: null,
          laserPosition: null,
          screenShake: false,
          aiDifficulty: boss.difficulty,
          aiDepth: boss.aiDepth,
          currentBoss: boss,
          bossDialogueShown: false,
          chaosAbilityCounter: 0,
          mirrorEnergyGain: 0,
        });
        
        // If AI goes first, trigger AI move
        if (aiGoesFirst) {
          setTimeout(() => get().aiMove(), 800);
        }
      },

      placePiece: (row, col) => {
        const state = get();
        if (state.phase !== 'playing') return false;
        if (state.board[row][col] !== null) return false;
        if (state.currentTurn !== 'player') return false;

        const newBoard = state.board.map(r => [...r]);
        newBoard[row][col] = 'player';

        const newHistory = [...state.moveHistory, { position: { row, col }, player: 'player' as const }];
        const newTurnCount = state.turnCount + 1;
        
        // Clear danger pieces first, then calculate new ones after placement
        set({
          board: newBoard,
          moveHistory: newHistory,
          lastMove: { row, col },
          currentTurn: 'ai',
          turnCount: newTurnCount,
          dangerPieces: [], // Clear previous danger
        });
        
        // Calculate danger pieces for this move
        const dangerPieces = findDangerPieces(newBoard, row, col, 'player', state.winCondition, BOARD_SIZE);
        if (dangerPieces.length > 0) {
          set({ dangerPieces });
        }

        // Check for win using winCondition
        const winLine = get().checkWin(row, col, 'player');
        if (winLine) {
          let newHp = state.hp;
          // Life steal passive
          if (state.hasLifeSteal) {
            newHp = Math.min(state.maxHp, state.hp + 1);
          }
          set({ 
            winningLine: winLine, 
            phase: 'victory',
            currentTurn: 'player',
            level: state.level + 1,
            hp: newHp,
          });
          return true;
        }

        // AI moves after a delay
        setTimeout(() => {
          get().aiMove();
        }, 500);

        return true;
      },

      aiMove: () => {
        const state = get();
        if (state.phase !== 'playing') return;
        
        // Reveal any hidden pieces from fog curse
        if (state.hiddenAiPieces.length > 0) {
          get().revealHiddenPieces();
        }
        
        // Check countdown curse
        if (state.maxTurns && state.turnCount >= state.maxTurns) {
          set({ phase: 'defeat', hp: state.hp - 1 });
          return;
        }
        
        // Tax collector curse: lose energy every 5 turns
        if (state.activeCurses.includes('taxCollector') && state.turnCount > 0 && state.turnCount % 5 === 0) {
          set({ energy: Math.max(0, state.energy - 1) });
        }
        
        // Chaos boss ability: place random AI piece every 5 turns
        if (state.currentBoss?.id === 'chaos' || state.currentBoss?.id === 'final') {
          const chaosCounter = state.chaosAbilityCounter + 1;
          if (chaosCounter >= 5) {
            const emptyCells: Position[] = [];
            for (let r = 0; r < BOARD_SIZE; r++) {
              for (let c = 0; c < BOARD_SIZE; c++) {
                if (state.board[r][c] === null) {
                  emptyCells.push({ row: r, col: c });
                }
              }
            }
            if (emptyCells.length > 0) {
              const chaosPos = emptyCells[Math.floor(Math.random() * emptyCells.length)];
              const chaosBoard = state.board.map(r => [...r]);
              chaosBoard[chaosPos.row][chaosPos.col] = 'ai';
              set({ board: chaosBoard, chaosAbilityCounter: 0 });
              get().triggerScreenShake();
            }
          } else {
            set({ chaosAbilityCounter: chaosCounter });
          }
        }
        
        let move: Position | null;
        
        // Calculate effective AI depth with revenge stacks
        const effectiveDepth = state.aiDepth + state.aiRevengeStacks;
        
        if (state.aiDumbNextTurn) {
          // Random move for dumb AI
          const emptyCells: Position[] = [];
          for (let r = 0; r < BOARD_SIZE; r++) {
            for (let c = 0; c < BOARD_SIZE; c++) {
              if (state.board[r][c] === null) {
                emptyCells.push({ row: r, col: c });
              }
            }
          }
          move = emptyCells.length > 0 ? emptyCells[Math.floor(Math.random() * emptyCells.length)] : null;
          set({ aiDumbNextTurn: false });
        } else {
          move = findBestMove(state.board, BOARD_SIZE, state.winCondition, effectiveDepth, state.aiDifficulty);
        }
        
        if (!move) return;

        const newBoard = state.board.map(r => [...r]);
        
        // Handle fog curse: hide AI's piece for 1 turn
        const hasFog = state.activeCurses.includes('fog');
        if (hasFog) {
          // Don't show piece immediately, add to hidden list
          set({ hiddenAiPieces: [...state.hiddenAiPieces, move] });
        } else {
          newBoard[move.row][move.col] = 'ai';
        }

        const newHistory = [...state.moveHistory, { position: move, player: 'ai' as const }];
        const newTurnCount = state.turnCount + 1;

        // Sabotage curse: AI places an extra hidden piece occasionally
        let sabotagePosition: Position | null = null;
        if (state.activeCurses.includes('sabotage') && !state.sabotageUsed && Math.random() < 0.3) {
          const emptyCells: Position[] = [];
          for (let r = 0; r < BOARD_SIZE; r++) {
            for (let c = 0; c < BOARD_SIZE; c++) {
              if (newBoard[r][c] === null && !(r === move.row && c === move.col)) {
                emptyCells.push({ row: r, col: c });
              }
            }
          }
          if (emptyCells.length > 0) {
            sabotagePosition = emptyCells[Math.floor(Math.random() * emptyCells.length)];
            newBoard[sabotagePosition.row][sabotagePosition.col] = 'ai';
            set({ sabotageUsed: true });
            get().triggerScreenShake();
          }
        }

        // Clear danger pieces first
        set({
          board: newBoard,
          moveHistory: newHistory,
          lastMove: hasFog ? null : move,
          currentTurn: 'player',
          turnCount: newTurnCount,
          dangerPieces: [], // Clear previous danger
        });
        
        // Calculate danger pieces for AI move
        if (!hasFog) {
          const dangerPieces = findDangerPieces(newBoard, move.row, move.col, 'ai', state.winCondition, BOARD_SIZE);
          if (dangerPieces.length > 0) {
            set({ dangerPieces });
          }
        }

        // Check for AI win (need to check actual placed piece, not hidden)
        if (!hasFog) {
          const winLine = get().checkWin(move.row, move.col, 'ai');
          if (winLine) {
            const newHp = state.hp - 1;
            set({ 
              winningLine: winLine, 
              phase: newHp <= 0 ? 'defeat' : 'defeat',
              hp: newHp,
            });
            return;
          }
        }
        
        // Recover energy each turn (with bonus)
        let recoveryAmount = 1 + state.energyRecoveryBonus;
        
        // Quick think passive: extra recovery every 3 turns
        if (state.hasQuickThink && newTurnCount % 3 === 0) {
          recoveryAmount += 1;
        }
        
        get().recoverEnergy(recoveryAmount);
      },

      checkWin: (row, col, player) => {
        const { board, boardSize, winCondition } = get();
        
        for (const [dr, dc] of DIRECTIONS) {
          const line: Position[] = [{ row, col }];
          
          // Check positive direction
          for (let i = 1; i <= winCondition; i++) {
            const nr = row + dr * i;
            const nc = col + dc * i;
            if (nr < 0 || nr >= boardSize || nc < 0 || nc >= boardSize) break;
            if (board[nr][nc] !== player) break;
            line.push({ row: nr, col: nc });
          }
          
          // Check negative direction
          for (let i = 1; i <= winCondition; i++) {
            const nr = row - dr * i;
            const nc = col - dc * i;
            if (nr < 0 || nr >= boardSize || nc < 0 || nc >= boardSize) break;
            if (board[nr][nc] !== player) break;
            line.unshift({ row: nr, col: nc });
          }
          
          // Check if we have enough pieces
          if (line.length >= winCondition) {
            return line.slice(0, winCondition); // Return exactly winCondition pieces
          }
        }
        
        return null;
      },

      findConnectedPieces: (row, col, player) => {
        const { board, boardSize, winCondition } = get();
        let maxCount = 1;
        let hasOpenEnd = false;
        
        for (const [dr, dc] of DIRECTIONS) {
          let count = 1;
          let openEnds = 0;
          
          // Check positive direction
          let blocked = false;
          for (let i = 1; i < 6; i++) {
            const nr = row + dr * i;
            const nc = col + dc * i;
            if (nr < 0 || nr >= boardSize || nc < 0 || nc >= boardSize) {
              blocked = true;
              break;
            }
            if (board[nr][nc] === null) {
              openEnds++;
              break;
            }
            if (board[nr][nc] !== player) {
              blocked = true;
              break;
            }
            count++;
          }
          
          // Check negative direction
          for (let i = 1; i < 6; i++) {
            const nr = row - dr * i;
            const nc = col - dc * i;
            if (nr < 0 || nr >= boardSize || nc < 0 || nc >= boardSize) {
              break;
            }
            if (board[nr][nc] === null) {
              openEnds++;
              break;
            }
            if (board[nr][nc] !== player) {
              break;
            }
            count++;
          }
          
          // Only consider this a threat if:
          // 1. We have 4+ connected pieces AND
          // 2. There's at least one open end to extend
          if (count >= winCondition - 1 && openEnds > 0) {
            hasOpenEnd = true;
          }
          
          maxCount = Math.max(maxCount, count);
        }
        
        // Return count, but only if there's an open end for danger (4-connect)
        // For glow (3-connect), always show
        if (maxCount >= winCondition - 1 && !hasOpenEnd) {
          return winCondition - 2; // Return as 3-connect (glow only, no shake)
        }
        
        return maxCount;
      },

      // Skill System
      activateSkill: (skillId) => {
        const state = get();
        const skill = ALL_SKILLS.find(s => s.id === skillId);
        if (!skill) return;
        
        // Calculate effective cost with curse modifier
        const effectiveCost = skill.cost + state.skillCostModifier;
        if (state.energy < effectiveCost) return;
        if (skill.type === 'passive') return;
        
        // noUndo curse blocks undo skill
        if (skillId === 'undo' && state.activeCurses.includes('noUndo')) return;
        
        // AI revenge curse: increase AI depth when player uses skill
        if (state.activeCurses.includes('aiRevenge')) {
          set({ aiRevengeStacks: state.aiRevengeStacks + 1 });
        }
        
        // Immediate execution skills
        if (skill.requiresTarget === 'none') {
          if (skillId === 'undo') get().executeUndo();
          else if (skillId === 'glitch') get().executeGlitch();
          else if (skillId === 'dumb') get().executeDumb();
        } else {
          set({ activeSkill: skillId, selectedPiece: null });
        }
      },

      executeSkillOnTarget: (row, col) => {
        const state = get();
        const { activeSkill, selectedPiece, board } = state;
        
        if (!activeSkill) return;
        
        const skill = ALL_SKILLS.find(s => s.id === activeSkill);
        if (!skill) return;
        
        if (activeSkill === 'crush') {
          get().executeCrush(row, col);
        } else if (activeSkill === 'swap') {
          if (!selectedPiece) {
            // First click: select player's piece
            if (board[row][col] === 'player') {
              set({ selectedPiece: { row, col } });
            }
          } else {
            // Second click: select adjacent empty cell
            const dr = Math.abs(row - selectedPiece.row);
            const dc = Math.abs(col - selectedPiece.col);
            if ((dr <= 1 && dc <= 1) && (dr + dc > 0) && board[row][col] === null) {
              get().executeSwap(selectedPiece.row, selectedPiece.col, row, col);
            } else {
              // Invalid target, reset
              set({ selectedPiece: null });
            }
          }
        } else if (activeSkill === 'laser') {
          // Show direction selector or use row/col
          // For simplicity, horizontal if clicking left half, vertical if right half
          const direction = col < BOARD_SIZE / 2 ? 'horizontal' : 'vertical';
          const position = direction === 'horizontal' ? row : col;
          get().executeLaser(position, direction);
        }
      },

      cancelSkill: () => {
        set({ activeSkill: null, selectedPiece: null });
      },

      executeUndo: () => {
        const state = get();
        if (state.moveHistory.length < 2) return;
        if (state.energy < 1) return;

        const newHistory = state.moveHistory.slice(0, -2);
        const newBoard = createEmptyBoard();
        
        newHistory.forEach(move => {
          newBoard[move.position.row][move.position.col] = move.player;
        });

        set({
          board: newBoard,
          moveHistory: newHistory,
          energy: state.energy - 1,
          lastMove: newHistory.length > 0 ? newHistory[newHistory.length - 1].position : null,
          activeSkill: null,
        });
      },

      executeSwap: (fromRow, fromCol, toRow, toCol) => {
        const state = get();
        if (state.energy < 2) return;
        
        const newBoard = state.board.map(r => [...r]);
        newBoard[toRow][toCol] = newBoard[fromRow][fromCol];
        newBoard[fromRow][fromCol] = null;
        
        // Add particles for swap effect
        get().addParticles(fromCol * 28 + 14, fromRow * 28 + 14, 6, 'hsl(var(--primary))');
        get().addParticles(toCol * 28 + 14, toRow * 28 + 14, 6, 'hsl(var(--primary))');
        
        set({
          board: newBoard,
          energy: state.energy - 2,
          activeSkill: null,
          selectedPiece: null,
        });
      },

      executeCrush: (centerRow, centerCol) => {
        const state = get();
        if (state.energy < 3) return;

        const newBoard = state.board.map(r => [...r]);
        let destroyedCount = 0;
        
        for (let dr = -1; dr <= 1; dr++) {
          for (let dc = -1; dc <= 1; dc++) {
            const nr = centerRow + dr;
            const nc = centerCol + dc;
            if (nr >= 0 && nr < state.boardSize && nc >= 0 && nc < state.boardSize) {
              if (newBoard[nr][nc] !== null) {
                destroyedCount++;
                // Add particles for each destroyed piece
                get().addParticles(nc * 28 + 14, nr * 28 + 14, 4, 'hsl(var(--destructive))');
              }
              newBoard[nr][nc] = null;
            }
          }
        }

        get().triggerScreenShake();

        set({
          board: newBoard,
          energy: state.energy - 3,
          activeSkill: null,
        });
      },

      executeLaser: (position, direction) => {
        const state = get();
        if (state.energy < 4) return;

        const newBoard = state.board.map(r => [...r]);
        
        set({ laserDirection: direction, laserPosition: position });
        get().triggerScreenShake();
        
        // Clear the line after animation
        setTimeout(() => {
          if (direction === 'horizontal') {
            for (let c = 0; c < BOARD_SIZE; c++) {
              if (newBoard[position][c] !== null) {
                get().addParticles(c * 28 + 14, position * 28 + 14, 3, 'hsl(var(--chart-4))');
              }
              newBoard[position][c] = null;
            }
          } else {
            for (let r = 0; r < BOARD_SIZE; r++) {
              if (newBoard[r][position] !== null) {
                get().addParticles(position * 28 + 14, r * 28 + 14, 3, 'hsl(var(--chart-4))');
              }
              newBoard[r][position] = null;
            }
          }
          
          set({
            board: newBoard,
            energy: state.energy - 4,
            activeSkill: null,
            laserDirection: null,
            laserPosition: null,
          });
        }, 300);
      },

      executeGlitch: () => {
        const state = get();
        if (state.energy < 2) return;
        
        // Find AI's last move
        const aiMoves = state.moveHistory.filter(m => m.player === 'ai');
        if (aiMoves.length === 0) return;
        
        const lastAiMove = aiMoves[aiMoves.length - 1];
        const { row, col } = lastAiMove.position;
        
        // Check if it's still an AI piece
        if (state.board[row][col] !== 'ai') return;
        
        const newBoard = state.board.map(r => [...r]);
        newBoard[row][col] = 'player';
        
        // Trigger glitch effect
        get().triggerGlitch();
        get().addParticles(col * 28 + 14, row * 28 + 14, 12, 'hsl(var(--chart-3))');
        
        set({
          board: newBoard,
          energy: state.energy - 2,
          activeSkill: null,
        });
      },

      executeDumb: () => {
        const state = get();
        if (state.energy < 3) return;
        
        set({
          aiDumbNextTurn: true,
          energy: state.energy - 3,
          activeSkill: null,
        });
      },

      // Reward System
      generateRewardOptions: () => {
        const available = get().getAvailableRewards();
        
        // Weight by rarity
        const weighted: Skill[] = [];
        available.forEach(skill => {
          const weight = skill.rarity === 'legendary' ? 1 : skill.rarity === 'rare' ? 3 : 5;
          for (let i = 0; i < weight; i++) {
            weighted.push(skill);
          }
        });
        
        const selected: Skill[] = [];
        const usedIds = new Set<string>();
        
        while (selected.length < 3 && weighted.length > 0) {
          const idx = Math.floor(Math.random() * weighted.length);
          const skill = weighted[idx];
          if (!usedIds.has(skill.id)) {
            selected.push(skill);
            usedIds.add(skill.id);
          }
          weighted.splice(idx, 1);
        }
        
        set({ rewardOptions: selected });
      },

      selectReward: (skillId) => {
        const state = get();
        const skill = ALL_SKILLS.find(s => s.id === skillId);
        if (!skill) return;
        
        const newOwnedSkills = [...state.ownedSkillIds, skillId];
        
        set({
          ownedSkillIds: newOwnedSkills,
          rewardOptions: [],
          phase: 'playing',
        });
        
        get().initGame();
      },

      triggerGlitch: () => {
        set({ glitchEffect: true });
        setTimeout(() => set({ glitchEffect: false }), 500);
      },

      triggerScreenShake: () => {
        set({ screenShake: true });
        setTimeout(() => set({ screenShake: false }), 200);
      },

      addParticles: (x, y, count = 8, color) => {
        const particles = [];
        for (let i = 0; i < count; i++) {
          const angle = (Math.PI * 2 * i) / count + Math.random() * 0.5;
          const distance = 25 + Math.random() * 35;
          particles.push({
            id: `${Date.now()}-${i}-${Math.random()}`,
            x,
            y,
            tx: Math.cos(angle) * distance,
            ty: Math.sin(angle) * distance,
            color,
          });
        }
        set(state => ({ particles: [...state.particles, ...particles] }));
        setTimeout(() => get().clearParticles(), 400);
      },

      clearParticles: () => set({ particles: [] }),

      resetGame: () => set({
        board: createEmptyBoard(),
        phase: 'menu',
        currentTurn: 'player',
        moveHistory: [],
        winningLine: null,
        turnCount: 0,
        maxTurns: null,
        hp: 3,
        maxHp: 3,
        energy: 3,
        maxEnergy: 5,
        level: 1,
        aiDifficulty: 'normal',
        aiDepth: 2,
        aiRevengeStacks: 0,
        activeCurses: [],
        hiddenAiPieces: [],
        sabotageUsed: false,
        ownedSkillIds: [],
        activeSkill: null,
        selectedPiece: null,
        skillCostModifier: 0,
        aiDumbNextTurn: false,
        winCondition: 5,
        energyRecoveryBonus: 0,
        hasLifeSteal: false,
        hasQuickThink: false,
        lastMove: null,
        particles: [],
        rewardOptions: [],
        glitchEffect: false,
        laserDirection: null,
        laserPosition: null,
        screenShake: false,
      }),

      setPhase: (phase) => set({ phase }),

      recoverEnergy: (amount) => {
        const state = get();
        // Slow recovery curse halves energy gain
        const effectiveAmount = state.activeCurses.includes('slowRecovery') 
          ? Math.floor(amount / 2) 
          : amount;
        set({ energy: Math.min(state.maxEnergy, state.energy + effectiveAmount) });
      },
      
      revealHiddenPieces: () => {
        const state = get();
        if (state.hiddenAiPieces.length === 0) return;
        
        const newBoard = state.board.map(r => [...r]);
        for (const pos of state.hiddenAiPieces) {
          if (newBoard[pos.row][pos.col] === null) {
            newBoard[pos.row][pos.col] = 'ai';
          }
        }
        
        set({
          board: newBoard,
          hiddenAiPieces: [],
        });
      },
    }),
    {
      name: 'gobang-1988-storage',
      partialize: (state) => ({
        hp: state.hp,
        maxHp: state.maxHp,
        level: state.level,
        ownedSkillIds: state.ownedSkillIds,
      }),
    }
  )
);

// Enhanced AI Logic with difficulty levels
function findBestMove(
  board: CellState[][], 
  size: number, 
  winCondition: number,
  depth: number,
  difficulty: AIDifficulty
): Position | null {
  const emptyCells: Position[] = [];
  
  for (let r = 0; r < size; r++) {
    for (let c = 0; c < size; c++) {
      if (board[r][c] === null) {
        emptyCells.push({ row: r, col: c });
      }
    }
  }

  if (emptyCells.length === 0) return null;
  if (emptyCells.length === size * size) {
    return { row: Math.floor(size / 2), col: Math.floor(size / 2) };
  }

  // Collect candidate moves near existing pieces
  const candidates: Position[] = [];
  for (const pos of emptyCells) {
    if (hasNearbyPiece(board, pos.row, pos.col, size, 2)) {
      candidates.push(pos);
    }
  }
  
  if (candidates.length === 0) {
    return emptyCells[Math.floor(Math.random() * emptyCells.length)];
  }

  let bestScore = -Infinity;
  let bestMoves: Position[] = [];

  // Use minimax for harder difficulties
  if (difficulty === 'hard' || difficulty === 'insane') {
    for (const pos of candidates) {
      const newBoard = board.map(r => [...r]);
      newBoard[pos.row][pos.col] = 'ai';
      
      const score = minimax(newBoard, depth - 1, -Infinity, Infinity, false, size, winCondition);
      
      if (score > bestScore) {
        bestScore = score;
        bestMoves = [pos];
      } else if (score === bestScore) {
        bestMoves.push(pos);
      }
    }
  } else {
    // Simpler evaluation for normal/easy
    for (const pos of candidates) {
      const score = evaluatePosition(board, pos.row, pos.col, size, winCondition, difficulty);
      
      if (score > bestScore) {
        bestScore = score;
        bestMoves = [pos];
      } else if (score === bestScore) {
        bestMoves.push(pos);
      }
    }
  }

  // Add some randomness for non-insane difficulties
  if (difficulty !== 'insane' && bestMoves.length > 1) {
    return bestMoves[Math.floor(Math.random() * bestMoves.length)];
  }

  return bestMoves[0] || candidates[0];
}

function minimax(
  board: CellState[][],
  depth: number,
  alpha: number,
  beta: number,
  isMaximizing: boolean,
  size: number,
  winCondition: number
): number {
  // Check terminal states
  const aiWin = checkBoardWin(board, 'ai', size, winCondition);
  const playerWin = checkBoardWin(board, 'player', size, winCondition);
  
  if (aiWin) return 100000 + depth;
  if (playerWin) return -100000 - depth;
  if (depth === 0) return evaluateBoard(board, size, winCondition);
  
  const candidates: Position[] = [];
  for (let r = 0; r < size; r++) {
    for (let c = 0; c < size; c++) {
      if (board[r][c] === null && hasNearbyPiece(board, r, c, size, 1)) {
        candidates.push({ row: r, col: c });
      }
    }
  }
  
  if (candidates.length === 0) return 0;
  
  // Limit candidates for performance
  const limitedCandidates = candidates.slice(0, 15);
  
  if (isMaximizing) {
    let maxEval = -Infinity;
    for (const pos of limitedCandidates) {
      const newBoard = board.map(r => [...r]);
      newBoard[pos.row][pos.col] = 'ai';
      const evalScore = minimax(newBoard, depth - 1, alpha, beta, false, size, winCondition);
      maxEval = Math.max(maxEval, evalScore);
      alpha = Math.max(alpha, evalScore);
      if (beta <= alpha) break;
    }
    return maxEval;
  } else {
    let minEval = Infinity;
    for (const pos of limitedCandidates) {
      const newBoard = board.map(r => [...r]);
      newBoard[pos.row][pos.col] = 'player';
      const evalScore = minimax(newBoard, depth - 1, alpha, beta, true, size, winCondition);
      minEval = Math.min(minEval, evalScore);
      beta = Math.min(beta, evalScore);
      if (beta <= alpha) break;
    }
    return minEval;
  }
}

function checkBoardWin(board: CellState[][], player: CellState, size: number, winCondition: number): boolean {
  for (let r = 0; r < size; r++) {
    for (let c = 0; c < size; c++) {
      if (board[r][c] === player) {
        for (const [dr, dc] of DIRECTIONS) {
          let count = 1;
          for (let i = 1; i < winCondition; i++) {
            const nr = r + dr * i;
            const nc = c + dc * i;
            if (nr < 0 || nr >= size || nc < 0 || nc >= size) break;
            if (board[nr][nc] !== player) break;
            count++;
          }
          if (count >= winCondition) return true;
        }
      }
    }
  }
  return false;
}

function evaluateBoard(board: CellState[][], size: number, winCondition: number): number {
  let score = 0;
  
  for (let r = 0; r < size; r++) {
    for (let c = 0; c < size; c++) {
      if (board[r][c] !== null) {
        const player = board[r][c]!;
        const multiplier = player === 'ai' ? 1 : -1;
        
        for (const [dr, dc] of DIRECTIONS) {
          const pattern = getPatternFromPos(board, r, c, dr, dc, size, player);
          score += scorePattern(pattern, winCondition) * multiplier;
        }
      }
    }
  }
  
  return score;
}

function hasNearbyPiece(board: CellState[][], row: number, col: number, size: number, distance: number): boolean {
  for (let dr = -distance; dr <= distance; dr++) {
    for (let dc = -distance; dc <= distance; dc++) {
      const nr = row + dr;
      const nc = col + dc;
      if (nr >= 0 && nr < size && nc >= 0 && nc < size && board[nr][nc] !== null) {
        return true;
      }
    }
  }
  return false;
}

function evaluatePosition(
  board: CellState[][], 
  row: number, 
  col: number, 
  size: number, 
  winCondition: number,
  difficulty: AIDifficulty
): number {
  let score = 0;
  
  // AI's perspective (offensive)
  const aiMultiplier = difficulty === 'insane' ? 1.2 : difficulty === 'hard' ? 1.1 : 1.0;
  score += evaluateForPlayer(board, row, col, size, 'ai', winCondition) * aiMultiplier;
  
  // Player's perspective (defensive)
  const defenseMultiplier = difficulty === 'insane' ? 1.1 : difficulty === 'hard' ? 1.05 : 0.95;
  score += evaluateForPlayer(board, row, col, size, 'player', winCondition) * defenseMultiplier;
  
  // Center preference
  const centerDist = Math.abs(row - size / 2) + Math.abs(col - size / 2);
  score += (size - centerDist) * 0.1;
  
  return score;
}

function evaluateForPlayer(board: CellState[][], row: number, col: number, size: number, player: CellState, winCondition: number): number {
  let score = 0;
  for (const [dr, dc] of DIRECTIONS) {
    const line = getLine(board, row, col, dr, dc, size, player);
    score += scorePattern(line, winCondition);
  }
  return score;
}

function getPatternFromPos(board: CellState[][], row: number, col: number, dr: number, dc: number, size: number, player: CellState): string {
  let pattern = board[row][col] === player ? 'O' : '#';
  
  for (let i = 1; i <= 4; i++) {
    const nr = row + dr * i;
    const nc = col + dc * i;
    if (nr < 0 || nr >= size || nc < 0 || nc >= size) { pattern += '#'; break; }
    if (board[nr][nc] === player) pattern += 'O';
    else if (board[nr][nc] === null) pattern += '.';
    else pattern += '#';
  }
  
  return pattern;
}

function getLine(board: CellState[][], row: number, col: number, dr: number, dc: number, size: number, player: CellState): string {
  let line = 'X';
  
  for (let i = 1; i <= 5; i++) {
    const nr = row + dr * i;
    const nc = col + dc * i;
    if (nr < 0 || nr >= size || nc < 0 || nc >= size) { line += '#'; break; }
    if (board[nr][nc] === player) line += 'O';
    else if (board[nr][nc] === null) line += '.';
    else line += '#';
  }
  
  let prefix = '';
  for (let i = 1; i <= 5; i++) {
    const nr = row - dr * i;
    const nc = col - dc * i;
    if (nr < 0 || nr >= size || nc < 0 || nc >= size) { prefix = '#' + prefix; break; }
    if (board[nr][nc] === player) prefix = 'O' + prefix;
    else if (board[nr][nc] === null) prefix = '.' + prefix;
    else prefix = '#' + prefix;
  }
  
  return prefix + line;
}

function scorePattern(line: string, winCondition: number): number {
  const winPattern = 'O'.repeat(winCondition - 1) + 'X';
  const winPattern2 = 'X' + 'O'.repeat(winCondition - 1);
  
  // Immediate wins
  if (line.includes(winPattern) || line.includes(winPattern2)) return 100000;
  
  // 4 in a row threats
  if (line.includes('.OOOOX') || line.includes('XOOOO.')) return 50000;
  if (line.includes('OOO.OX') || line.includes('XO.OOO')) return 40000;
  if (line.includes('OO.OOX') || line.includes('XOO.OO')) return 40000;
  
  // Open 4
  if (line.includes('.OOOX.') || line.includes('.XOOO.')) return 10000;
  
  // 3 in a row with potential
  if (line.includes('.OOO.')) return 5000;
  if (line.includes('.OOOX') || line.includes('XOOO.')) return 2000;
  if (line.includes('OO.OX') || line.includes('XO.OO')) return 1500;
  if (line.includes('O.OOX') || line.includes('XOO.O')) return 1500;
  
  // 2 in a row
  if (line.includes('.OOX.') || line.includes('.XOO.')) return 500;
  if (line.includes('.O.OX') || line.includes('XO.O.')) return 400;
  if (line.includes('#OOX.') || line.includes('.XOO#')) return 100;
  if (line.includes('.OX.') || line.includes('.XO.')) return 50;
  
  return 0;
}
