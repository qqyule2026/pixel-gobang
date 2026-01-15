import { AnimatePresence, motion } from 'framer-motion'
import { RotateCcw, Volume2, VolumeX } from 'lucide-react'
import { useState } from 'react'
import { EnergyBar } from '@/components/game/EnergyBar'
import { GameBoard } from '@/components/game/GameBoard'
import { GameHUD } from '@/components/game/GameHUD'
import { GameOverlay } from '@/components/game/GameOverlay'
import { RewardScreen } from '@/components/game/RewardScreen'
import { SkillBar } from '@/components/game/SkillBar'
import { SoundManager } from '@/components/game/SoundManager'
import { useGameStore } from '@/stores/gameStore'

const Index = () => {
	const { phase, resetGame, glitchEffect } = useGameStore()
	const [soundEnabled, setSoundEnabled] = useState(true)

	const isPlaying = phase === 'playing'

	return (
		<div
			className={`min-h-screen bg-background flex flex-col items-center justify-center p-4 gap-4 relative overflow-hidden ${
				glitchEffect ? 'glitch' : ''
			}`}
		>
			{/* Scanline overlay */}
			<div className="fixed inset-0 pointer-events-none scanlines opacity-50" />

			{/* Background decoration */}
			<div className="fixed inset-0 opacity-5 pointer-events-none">
				<div
					className="absolute inset-0"
					style={{
						backgroundImage: `
            repeating-linear-gradient(0deg, transparent, transparent 2px, currentColor 2px, currentColor 4px),
            repeating-linear-gradient(90deg, transparent, transparent 2px, currentColor 2px, currentColor 4px)
          `,
						backgroundSize: '40px 40px',
					}}
				/>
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
							<h1 className="font-pixel text-lg md:text-xl tracking-wider select-none">
								<span className="relative inline-block text-foreground drop-shadow-[2px_2px_0px_hsl(var(--neon-green))] hover:drop-shadow-[0_0_8px_hsl(var(--neon-green))] transition-all duration-200">
									五子棋
								</span>{' '}
								<span className="relative inline-block text-[hsl(var(--neon-green))] drop-shadow-[2px_2px_0px_rgba(0,0,0,0.8)] animate-pulse hover:animate-none hover:scale-110 transition-transform duration-200 cursor-default">
									1988
								</span>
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

						{/* Game Board with Floating Skill Bar */}
						<div className="relative w-full max-w-[min(90vw,500px)]">
							<GameBoard />
							{/* Floating Skill Bar - 悬浮在棋盘右侧 */}
							<div className="absolute left-[calc(100%+12px)] top-1/2 -translate-y-1/2 hidden lg:block">
								<SkillBar />
							</div>
						</div>

						{/* Energy Bar - Below Board */}
						<EnergyBar />

						{/* Skill Bar - 移动端显示在下方 */}
						<div className="lg:hidden">
							<SkillBar />
						</div>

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
	)
}

export default Index
