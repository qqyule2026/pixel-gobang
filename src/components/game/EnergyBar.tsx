import { useGameStore } from '@/stores/gameStore';
import { motion } from 'framer-motion';
import { Zap } from 'lucide-react';

export const EnergyBar = () => {
  const { energy, maxEnergy, energyRecoveryBonus } = useGameStore();

  return (
    <div className="w-full max-w-[min(90vw,500px)] flex items-center gap-2 p-3 bg-card border-4 border-foreground shadow-pixel font-pixel text-xs">
      <Zap className="w-5 h-5 text-[hsl(var(--highlight-glow))]" />
      <span className="text-muted-foreground">EN</span>
      <div className="flex gap-1 flex-1">
        {Array.from({ length: maxEnergy }).map((_, i) => (
          <motion.div
            key={i}
            className={`energy-segment ${i < energy ? 'filled' : 'empty'}`}
            animate={i < energy ? { scale: [1, 1.1, 1] } : {}}
            transition={{ duration: 0.3 }}
          />
        ))}
      </div>
      <span className="text-muted-foreground">{energy}/{maxEnergy}</span>
      {energyRecoveryBonus > 0 && (
        <span className="text-[10px] text-[hsl(var(--highlight-glow))]">+{1 + energyRecoveryBonus}/回合</span>
      )}
    </div>
  );
};
