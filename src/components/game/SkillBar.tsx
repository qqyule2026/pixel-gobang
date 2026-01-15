import { useGameStore, ALL_SKILLS } from '@/stores/gameStore';
import { motion } from 'framer-motion';
import { Tooltip, TooltipContent, TooltipTrigger } from '@/components/ui/tooltip';
import { playSound } from '@/hooks/use-sound';
import { SkillIcon } from './PixelIcons';

export const SkillBar = () => {
  const { 
    ownedSkillIds, 
    energy, 
    activeSkill, 
    selectedPiece,
    activateSkill, 
    cancelSkill,
    phase 
  } = useGameStore();

  const ownedSkills = ALL_SKILLS.filter(s => ownedSkillIds.includes(s.id) && s.type === 'active');

  if (ownedSkills.length === 0) {
    return (
      <div className="w-full max-w-[min(90vw,500px)] p-4 border-4 border-dashed border-muted-foreground/30 text-center">
        <p className="font-retro text-sm text-muted-foreground">
          暂无技能 - 赢得胜利解锁技能！
        </p>
      </div>
    );
  }

  const handleSkillClick = (skillId: string) => {
    if (phase !== 'playing') return;
    
    if (activeSkill === skillId) {
      playSound('menuSelect');
      cancelSkill();
    } else {
      // Sound is played in SoundManager when activeSkill changes
      activateSkill(skillId);
    }
  };

  return (
    <div className="w-full max-w-[min(90vw,500px)] flex flex-wrap gap-2 font-pixel justify-center">
      {ownedSkills.map((skill) => {
        const canUse = energy >= skill.cost && phase === 'playing';
        const isActive = activeSkill === skill.id;
        
        return (
          <Tooltip key={skill.id}>
            <TooltipTrigger asChild>
              <motion.button
                onClick={() => handleSkillClick(skill.id)}
                disabled={!canUse && !isActive}
                className={`
                  min-w-[80px] p-2 border-4 border-foreground text-[10px]
                  transition-all duration-75
                  ${canUse 
                    ? 'bg-card hover:bg-accent cursor-pointer' 
                    : 'bg-muted text-muted-foreground cursor-not-allowed'
                  }
                  ${isActive 
                    ? 'bg-[hsl(var(--neon-green))] text-background shadow-none translate-x-1 translate-y-1' 
                    : 'shadow-pixel-sm'
                  }
                `}
                whileHover={canUse && !isActive ? { x: 1, y: 1 } : {}}
                whileTap={canUse ? { x: 2, y: 2 } : {}}
              >
                <div className="flex flex-col items-center gap-0.5">
                  <SkillIcon skillId={skill.id} fallbackEmoji={skill.icon} size={20} />
                  <span className="uppercase whitespace-nowrap">{skill.nameCn}</span>
                  <span className={`text-[9px] ${canUse && !isActive ? 'text-muted-foreground' : ''}`}>
                    ⚡{skill.cost}
                  </span>
                </div>
              </motion.button>
            </TooltipTrigger>
            <TooltipContent side="top" className="font-retro">
              <p className="font-bold">{skill.nameCn}</p>
              <p className="text-sm text-muted-foreground">{skill.description}</p>
              {selectedPiece && skill.id === 'swap' && (
                <p className="text-[hsl(var(--neon-green))] text-xs mt-1">
                  已选中棋子，点击相邻空位移动
                </p>
              )}
            </TooltipContent>
          </Tooltip>
        );
      })}
      
      {/* Cancel button when skill is active */}
      {activeSkill && (
        <motion.button
          onClick={cancelSkill}
          className="min-w-[60px] p-2 border-4 border-destructive bg-destructive/20 text-destructive text-[10px] shadow-pixel-sm"
          initial={{ scale: 0 }}
          animate={{ scale: 1 }}
          whileTap={{ scale: 0.95 }}
        >
          <div className="flex flex-col items-center gap-0.5">
            <span className="text-base">❌</span>
            <span>取消</span>
          </div>
        </motion.button>
      )}
    </div>
  );
};
