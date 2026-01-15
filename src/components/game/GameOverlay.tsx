import { AnimatePresence, motion } from "framer-motion";
import { playSound } from "@/hooks/use-sound";
import { useGameStore } from "@/stores/gameStore";

export const GameOverlay = () => {
  const { phase, initGame, startNewRun, resetGame, hp, level } = useGameStore();

  const handleStartGame = () => {
    playSound("menuSelect");
    startNewRun();
  };

  const handleNextLevel = () => {
    playSound("menuSelect");
    // Generate rewards and show reward screen
    useGameStore.getState().generateRewardOptions();
    useGameStore.getState().setPhase("reward");
  };

  const handleRetry = () => {
    playSound("menuSelect");
    initGame();
  };

  // Don't show for reward screen
  if (phase === "reward") return null;

  return (
    <AnimatePresence mode="wait">
      {phase !== "playing" && (
        <motion.div
          key="overlay"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          className="fixed inset-0 bg-background/95 flex items-center justify-center z-50 scanlines"
        >
          <motion.div
            initial={{ scale: 0.8, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            exit={{ scale: 0.8, opacity: 0 }}
            transition={{ type: "spring", stiffness: 400, damping: 25 }}
            className="flex flex-col items-center gap-8 p-8"
          >
            {phase === "menu" && (
              <>
                <motion.h1
                  className="font-pixel text-2xl md:text-4xl text-center leading-relaxed"
                  initial={{ y: -20 }}
                  animate={{ y: 0 }}
                >
                  五子棋
                  <br />
                  <span className="text-[hsl(var(--neon-green))]">1988</span>
                </motion.h1>

                <motion.p
                  className="font-retro text-xl text-muted-foreground text-center"
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  transition={{ delay: 0.2 }}
                >
                  ROGUELIKE GOMOKU
                </motion.p>

                <motion.button
                  onClick={handleStartGame}
                  className="pixel-btn text-sm md:text-base cursor-pointer"
                  initial={{ y: 20, opacity: 0 }}
                  animate={{ y: 0, opacity: 1 }}
                  transition={{ delay: 0.4 }}
                  whileHover={{ scale: 1.02 }}
                  whileTap={{ scale: 0.98 }}
                >
                  ▶ START GAME
                </motion.button>

                <motion.div
                  className="font-retro text-sm text-muted-foreground text-center max-w-xs space-y-2"
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  transition={{ delay: 0.6 }}
                >
                  <p>Connect 5 pieces to win</p>
                  <p>Earn skills after each victory</p>
                  <p>Use skills wisely to defeat AI</p>
                </motion.div>
              </>
            )}

            {phase === "victory" && (
              <>
                <motion.div
                  className="font-pixel text-3xl md:text-5xl text-[hsl(var(--neon-green))]"
                  animate={{
                    scale: [1, 1.1, 1],
                  }}
                  transition={{ duration: 1, repeat: Infinity }}
                  style={{
                    textShadow: "0 0 20px hsl(var(--neon-green))",
                  }}
                >
                  VICTORY!
                </motion.div>

                <motion.p
                  className="font-retro text-lg text-muted-foreground"
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  transition={{ delay: 0.2 }}
                >
                  Level {level} Complete!
                </motion.p>

                <div className="flex gap-4">
                  <motion.button
                    onClick={handleNextLevel}
                    className="pixel-btn cursor-pointer"
                    initial={{ y: 20, opacity: 0 }}
                    animate={{ y: 0, opacity: 1 }}
                    transition={{ delay: 0.3 }}
                  >
                    🎁 SELECT REWARD
                  </motion.button>
                </div>
              </>
            )}

            {phase === "defeat" && (
              <>
                <motion.div
                  className="font-pixel text-3xl md:text-5xl text-destructive"
                  animate={{
                    x: [-2, 2, -2, 2, 0],
                  }}
                  transition={{ duration: 0.5, repeat: 3 }}
                >
                  DEFEAT
                </motion.div>

                <motion.p
                  className="font-retro text-xl text-muted-foreground"
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  transition={{ delay: 0.3 }}
                >
                  {hp <= 0 ? "GAME OVER" : `HP: ${hp} remaining`}
                </motion.p>

                <div className="flex gap-4">
                  {hp > 0 ? (
                    <motion.button
                      onClick={handleRetry}
                      className="pixel-btn cursor-pointer"
                      initial={{ y: 20, opacity: 0 }}
                      animate={{ y: 0, opacity: 1 }}
                      transition={{ delay: 0.4 }}
                    >
                      RETRY
                    </motion.button>
                  ) : (
                    <motion.button
                      onClick={() => {
                        playSound("menuSelect");
                        resetGame();
                      }}
                      className="pixel-btn cursor-pointer"
                      initial={{ y: 20, opacity: 0 }}
                      animate={{ y: 0, opacity: 1 }}
                      transition={{ delay: 0.4 }}
                    >
                      NEW RUN
                    </motion.button>
                  )}
                </div>
              </>
            )}
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
};
