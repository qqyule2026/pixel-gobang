import { useGameStore, ALL_SKILLS, ALL_CURSES } from '@/stores/gameStore';
import { motion } from 'framer-motion';
import { Heart, Target, Clock, Ban, Swords } from 'lucide-react';
import { Tooltip, TooltipContent, TooltipProvider, TooltipTrigger } from '@/components/ui/tooltip';
import { SkillIcon } from './PixelIcons';
import { BossIcon } from './BossIcons';

export const GameHUD = () => {
  const { 
    hp, 
    maxHp, 
    level, 
    currentTurn, 
    phase,
    winCondition,
    ownedSkillIds,
    aiDumbNextTurn,
    activeCurses,
    maxTurns,
    turnCount,
    skillCostModifier,
    aiRevengeStacks,
    currentBoss,
  } = useGameStore();

  // Get passive skills
  const passiveSkills = ALL_SKILLS.filter(s => 
    s.type === 'passive' && ownedSkillIds.includes(s.id)
  );
  
  // Get active curse objects
  const curseObjects = ALL_CURSES.filter(c => activeCurses.includes(c.id));

  return (
    <TooltipProvider>
      <div className="w-full max-w-[min(90vw,500px)] flex flex-col gap-3 font-pixel text-xs">
        {/* BOSS Info Bar */}
        {currentBoss && (
          <motion.div 
            className="flex items-center gap-3 p-3 bg-destructive/10 border-4 border-destructive/50 shadow-pixel"
            initial={{ y: -20, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
          >
            <BossIcon bossId={currentBoss.id} size={40} />
            <div className="flex-1">
              <div className="flex items-center gap-2">
                <span className="text-destructive font-bold">{currentBoss.nameCn}</span>
                <span className="text-[10px] text-muted-foreground">{currentBoss.title}</span>
              </div>
              <Tooltip>
                <TooltipTrigger asChild>
                  <div className="text-[10px] text-destructive/80 cursor-help flex items-center gap-1">
                    <Swords className="w-3 h-3" />
                    {currentBoss.specialAbility}
                  </div>
                </TooltipTrigger>
                <TooltipContent side="bottom" className="font-retro max-w-[200px]">
                  <p className="text-xs">{currentBoss.description}</p>
                </TooltipContent>
              </Tooltip>
            </div>
          </motion.div>
        )}

        {/* Top Bar */}
        <div className="flex items-center justify-between p-3 bg-card border-4 border-foreground shadow-pixel">
          <div className="flex items-center gap-2">
            <span className="text-muted-foreground">LV</span>
            <span className="text-lg">{level}</span>
          </div>
          
          {/* Win condition indicator */}
          {winCondition !== 5 && (
            <div className="flex items-center gap-1 px-2 py-1 bg-[hsl(var(--highlight-glow))]/20 border border-[hsl(var(--highlight-glow))]">
              <Target className="w-3 h-3 text-[hsl(var(--highlight-glow))]" />
              <span className="text-[10px] text-[hsl(var(--highlight-glow))]">{winCondition}连珠</span>
            </div>
          )}
          
          <div className="flex items-center gap-1">
            <span className="text-muted-foreground">HP</span>
            {Array.from({ length: maxHp }).map((_, i) => (
              <motion.div
                key={i}
                initial={{ scale: 0 }}
                animate={{ scale: 1 }}
                transition={{ delay: i * 0.1 }}
              >
                <Heart
                  className={`w-5 h-5 ${i < hp ? 'fill-destructive text-destructive' : 'text-muted-foreground'}`}
                />
              </motion.div>
            ))}
          </div>
        </div>


        {/* Countdown timer if active */}
        {maxTurns && (
          <motion.div 
            className="flex items-center justify-center gap-2 px-3 py-2 bg-destructive/20 border-2 border-destructive"
            animate={{ opacity: turnCount > maxTurns - 10 ? [1, 0.5, 1] : 1 }}
            transition={{ duration: 0.5, repeat: turnCount > maxTurns - 10 ? Infinity : 0 }}
          >
            <Clock className="w-4 h-4 text-destructive" />
            <span className="text-destructive">回合限制: {turnCount}/{maxTurns}</span>
          </motion.div>
        )}

        {/* Curses Display */}
        {curseObjects.length > 0 && (
          <div className="flex flex-wrap items-center gap-2 px-3 py-2 bg-destructive/10 border-2 border-destructive/30">
            <span className="text-[10px] text-destructive flex items-center gap-1">
              <Ban className="w-3 h-3" /> 诅咒:
            </span>
            {curseObjects.map(curse => (
              <Tooltip key={curse.id}>
                <TooltipTrigger asChild>
                  <motion.span 
                    className={`text-sm px-1 py-0.5 border cursor-help ${
                      curse.severity === 'brutal' ? 'border-destructive bg-destructive/20' :
                      curse.severity === 'harsh' ? 'border-destructive/50 bg-destructive/10' :
                      'border-muted-foreground/30 bg-muted/50'
                    }`}
                    initial={{ scale: 0 }}
                    animate={{ scale: 1 }}
                    whileHover={{ scale: 1.1 }}
                  >
                    {curse.icon}
                  </motion.span>
                </TooltipTrigger>
                <TooltipContent side="bottom" className="font-retro">
                  <p className="font-bold text-destructive">{curse.nameCn}</p>
                  <p className="text-xs">{curse.description}</p>
                </TooltipContent>
              </Tooltip>
            ))}
          </div>
        )}

        {/* Passive Skills Display */}
        {passiveSkills.length > 0 && (
          <div className="flex items-center gap-2 px-3 py-2 bg-[hsl(var(--highlight-glow))]/10 border-2 border-[hsl(var(--highlight-glow))]/30">
            <span className="text-[10px] text-[hsl(var(--highlight-glow))]">被动:</span>
            {passiveSkills.map(skill => (
              <Tooltip key={skill.id}>
                <TooltipTrigger asChild>
                  <span className="cursor-help">
                    <SkillIcon skillId={skill.id} fallbackEmoji={skill.icon} size={18} />
                  </span>
                </TooltipTrigger>
                <TooltipContent side="bottom" className="font-retro">
                  <p className="font-bold">{skill.nameCn}</p>
                  <p className="text-xs">{skill.description}</p>
                </TooltipContent>
              </Tooltip>
            ))}
          </div>
        )}

        {/* Status Effects */}
        <div className="flex flex-wrap gap-2">
          {aiDumbNextTurn && (
            <motion.div 
              className="px-3 py-2 bg-destructive/20 border-2 border-destructive text-destructive text-center flex-1"
              animate={{ opacity: [1, 0.5, 1] }}
              transition={{ duration: 0.5, repeat: Infinity }}
            >
              🤪 AI下回合降智
            </motion.div>
          )}
          
          {skillCostModifier > 0 && (
            <div className="px-3 py-2 bg-destructive/20 border-2 border-destructive/50 text-destructive/80 text-center">
              📉 技能+{skillCostModifier}消耗
            </div>
          )}
          
          {aiRevengeStacks > 0 && (
            <motion.div 
              className="px-3 py-2 bg-destructive/30 border-2 border-destructive text-destructive text-center"
              animate={{ scale: [1, 1.05, 1] }}
              transition={{ duration: 1, repeat: Infinity }}
            >
              🔥 AI复仇 x{aiRevengeStacks}
            </motion.div>
          )}
        </div>

        {/* Turn Indicator */}
        {phase === 'playing' && (
          <motion.div 
            className="text-center py-2"
            animate={{ opacity: [1, 0.5, 1] }}
            transition={{ duration: 1, repeat: Infinity }}
          >
            {currentTurn === 'player' ? (
              <span className="text-[hsl(var(--highlight-glow))]">▶ YOUR TURN</span>
            ) : (
              <span className="text-muted-foreground">◇ AI THINKING...</span>
            )}
          </motion.div>
        )}
      </div>
    </TooltipProvider>
  );
};