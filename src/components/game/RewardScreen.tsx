import { useGameStore } from '@/stores/gameStore';
import { motion, AnimatePresence } from 'framer-motion';
import { playSound } from '@/hooks/use-sound';
import { SkillIcon } from './PixelIcons';

export const RewardScreen = () => {
  const { phase, rewardOptions, selectReward, level } = useGameStore();

  const handleSelectReward = (skillId: string) => {
    playSound('skill');
    selectReward(skillId);
  };

  if (phase !== 'reward' || rewardOptions.length === 0) return null;

  return (
    <AnimatePresence>
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        exit={{ opacity: 0 }}
        className="fixed inset-0 bg-background/95 flex items-center justify-center z-50 scanlines"
      >
        <motion.div
          initial={{ scale: 0.8, opacity: 0 }}
          animate={{ scale: 1, opacity: 1 }}
          className="flex flex-col items-center gap-6 p-6 max-w-lg w-full mx-4"
        >
          <motion.h2
            className="font-pixel text-xl md:text-2xl text-center"
            initial={{ y: -20 }}
            animate={{ y: 0 }}
          >
            {level === 1 ? (
              <>选择初始技能</>
            ) : (
              <>
                <span className="text-[hsl(var(--neon-green))]">LEVEL UP!</span>
                <br />
                <span className="text-base">选择新技能</span>
              </>
            )}
          </motion.h2>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-4 w-full">
            {rewardOptions.map((skill, index) => {
              const rarityStyles = {
                common: 'border-foreground',
                rare: 'border-[hsl(var(--chart-4))] bg-[hsl(var(--chart-4))]/5',
                legendary: 'border-[hsl(var(--chart-5))] bg-[hsl(var(--chart-5))]/5 animate-pulse',
              };
              const rarityLabels = {
                common: { text: '普通', color: 'text-muted-foreground' },
                rare: { text: '稀有', color: 'text-[hsl(var(--chart-4))]' },
                legendary: { text: '传说', color: 'text-[hsl(var(--chart-5))]' },
              };
              const rarity = skill.rarity || 'common';
              
              return (
                <motion.button
                  key={skill.id}
                  onClick={() => handleSelectReward(skill.id)}
                  initial={{ y: 30, opacity: 0 }}
                  animate={{ y: 0, opacity: 1 }}
                  transition={{ delay: index * 0.1 }}
                  whileHover={{ scale: 1.03, y: -4 }}
                  whileTap={{ scale: 0.98 }}
                  className={`
                    flex flex-col items-center gap-3 p-4 
                    border-4 bg-card shadow-pixel
                    hover:bg-accent cursor-pointer transition-colors
                    ${rarityStyles[rarity]}
                    ${skill.type === 'passive' ? 'ring-2 ring-[hsl(var(--neon-green))]/50' : ''}
                  `}
                >
                  <div className="flex items-center gap-2 w-full justify-between">
                    <span className={`font-pixel text-[8px] uppercase ${rarityLabels[rarity].color}`}>
                      {rarityLabels[rarity].text}
                    </span>
                    {skill.type === 'passive' && (
                      <span className="font-pixel text-[8px] px-1 bg-[hsl(var(--neon-green))] text-background">
                        被动
                      </span>
                    )}
                  </div>
                  <SkillIcon skillId={skill.id} fallbackEmoji={skill.icon} size={48} />
                  <div className="text-center">
                    <p className="font-pixel text-sm uppercase">{skill.nameCn}</p>
                    <p className="font-retro text-xs text-muted-foreground mt-1">
                      {skill.name}
                    </p>
                  </div>
                  <p className="font-retro text-xs text-center leading-relaxed min-h-[3rem]">
                    {skill.description}
                  </p>
                  {skill.type !== 'passive' && (
                    <div className="flex items-center gap-2 mt-auto">
                      <span className="font-pixel text-[10px]">
                        ⚡{skill.cost}
                      </span>
                    </div>
                  )}
                </motion.button>
              );
            })}
          </div>

          <motion.p
            className="font-retro text-sm text-muted-foreground text-center"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.5 }}
          >
            选择一个技能添加到你的技能栏
          </motion.p>
        </motion.div>
      </motion.div>
    </AnimatePresence>
  );
};
