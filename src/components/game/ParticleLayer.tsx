import { useGameStore } from '@/stores/gameStore';
import { motion, AnimatePresence } from 'framer-motion';

export const ParticleLayer = () => {
  const { particles } = useGameStore();

  return (
    <div className="absolute inset-0 pointer-events-none overflow-hidden">
      <AnimatePresence>
        {particles.map((particle) => (
          <motion.div
            key={particle.id}
            initial={{ 
              x: particle.x, 
              y: particle.y, 
              scale: 1, 
              opacity: 1 
            }}
            animate={{ 
              x: particle.x + particle.tx, 
              y: particle.y + particle.ty, 
              scale: 0, 
              opacity: 0 
            }}
            exit={{ opacity: 0 }}
            transition={{ 
              duration: 0.4, 
              ease: 'easeOut' 
            }}
            className="absolute w-2 h-2 bg-foreground"
            style={{
              imageRendering: 'pixelated',
            }}
          />
        ))}
      </AnimatePresence>
    </div>
  );
};
