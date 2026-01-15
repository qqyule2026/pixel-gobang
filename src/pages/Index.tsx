import { GameBoard } from '@/components/game/GameBoard';
import { GameHUD } from '@/components/game/GameHUD';
import { SkillBar } from '@/components/game/SkillBar';
import { EnergyBar } from '@/components/game/EnergyBar';
import { GameOverlay } from '@/components/game/GameOverlay';
import { RewardScreen } from '@/components/game/RewardScreen';
import { SoundManager } from '@/components/game/SoundManager';
import { useGameStore } from '@/stores/gameStore';
import { motion, AnimatePresence } from 'framer-motion';
import { Volume2, VolumeX, RotateCcw } from 'lucide-react';
import { useState } from 'react';

const Index = () => {
  const { phase, resetGame, glitchEffect } = useGameStore();
  const [soundEnabled, setSoundEnabled] = useState(true);
  
  const isPlaying = phase === 'playing';

  return (
    <div className={`min-h-screen bg-background flex flex-col items-center justify-center p-4 gap-4 relative overflow-hidden ${glitchEffect ? 'glitch' : ''}`}>
      {/* Scanline overlay */}
      <div className="fixed inset-0 pointer-events-none scanlines opacity-50" />
      
      {/* Background decoration */}
      <div className="fixed inset-0 opacity-5 pointer-events-none">
        <div className="absolute inset-0" style={{
          backgroundImage: `
            repeating-linear-gradient(0deg, transparent, transparent 2px, currentColor 2px, currentColor 4px),
            repeating-linear-gradient(90deg, transparent, transparent 2px, currentColor 2px, currentColor 4px)
          `,
          backgroundSize: '40px 40px'
        }} />
      </div>

      {/* Game Content */}
      <AnimatePresence mode="wait">
        {isPlaying && (
          <motion.div
            key="game-content"
            className="flex flex-col items-center gap-4 w-full z-10"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.3 }}
          >
            {/* Header */}
            <header className="flex items-center justify-between w-full max-w-[min(90vw,500px)]">
              <h1 className="font-pixel text-xs md:text-sm">
                五子棋 <span className="text-[hsl(var(--neon-green))]">1988</span>
              </h1>
              
              <div className="flex gap-2">
                <button
                  onClick={() => setSoundEnabled(!soundEnabled)}
                  className="p-2 border-2 border-foreground bg-card shadow-pixel-sm hover:shadow-none hover:translate-x-[2px] hover:translate-y-[2px] transition-all duration-75 active:translate-x-[4px] active:translate-y-[4px] active:shadow-none"
                >
                  {soundEnabled ? (
                    <Volume2 className="w-4 h-4" />
                  ) : (
                    <VolumeX className="w-4 h-4" />
                  )}
                </button>
                
                <button
                  onClick={resetGame}
                  className="p-2 border-2 border-foreground bg-card shadow-pixel-sm hover:shadow-none hover:translate-x-[2px] hover:translate-y-[2px] transition-all duration-75 active:translate-x-[4px] active:translate-y-[4px] active:shadow-none"
                >
                  <RotateCcw className="w-4 h-4" />
                </button>
              </div>
            </header>

            {/* Game HUD */}
            <GameHUD />

            {/* Game Board */}
            <GameBoard />

            {/* Energy Bar - Below Board */}
            <EnergyBar />

            {/* Skill Bar */}
            <SkillBar />

            {/* Footer */}
            <footer className="font-retro text-xs text-muted-foreground text-center">
              Click to place • Use skills wisely
            </footer>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Game Overlay (Menu, Victory, Defeat) */}
      <GameOverlay />

      {/* Reward Screen */}
      <RewardScreen />

      {/* Sound Manager */}
      {soundEnabled && <SoundManager />}
    </div>
  );
};

export default Index;
