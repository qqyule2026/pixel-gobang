import { motion } from "framer-motion";
import { useMemo } from "react";
import { useGameStore } from "@/stores/gameStore";

interface GamePieceProps {
  player: "player" | "ai";
  isNew: boolean;
  isWinning: boolean;
  isSelected?: boolean;
  row: number;
  col: number;
}

export const GamePiece = ({ player, isNew, isWinning, isSelected, row, col }: GamePieceProps) => {
  const { findConnectedPieces, winCondition, activeCurses, dangerPieces } = useGameStore();

  // blindSpot curse disables visual hints
  const hasBlindSpot = activeCurses.includes("blindSpot");

  // Check if this piece is in the danger list (for shake animation)
  const isDanger = useMemo(() => {
    if (hasBlindSpot) return false;
    return dangerPieces.some((p) => p.row === row && p.col === col);
  }, [row, col, dangerPieces, hasBlindSpot]);

  // Still calculate connected for glow effect (3-connect)
  const connectedCount = useMemo(() => {
    if (hasBlindSpot) return 1;
    return findConnectedPieces(row, col, player);
  }, [row, col, player, findConnectedPieces, hasBlindSpot]);

  const getPieceClass = () => {
    const base =
      player === "player"
        ? "bg-[hsl(var(--player-black))]"
        : "bg-[hsl(var(--ai-white))] border-2 border-foreground/30";

    if (isWinning) return `${base} victory-line`;
    // Use isDanger for shake, connectedCount for glow
    if (isDanger) return `${base} piece-danger`;
    if (!hasBlindSpot && connectedCount >= winCondition - 2) return `${base} piece-glow`;

    return base;
  };

  return (
    <motion.div
      initial={isNew ? { scale: 1.5, opacity: 0 } : { scale: 1, opacity: 1 }}
      animate={{
        scale: isSelected ? 1.1 : 1,
        opacity: 1,
      }}
      exit={{
        scale: 0,
        opacity: 0,
        transition: { duration: 0.2 },
      }}
      transition={{
        type: "spring",
        stiffness: 500,
        damping: 25,
        mass: 0.5,
      }}
      className={`
        absolute inset-[10%] rounded-full
        ${getPieceClass()}
        ${isNew ? "z-10" : "z-0"}
        ${isSelected ? "ring-2 ring-[hsl(var(--highlight-glow))]" : ""}
      `}
      style={{
        boxShadow:
          player === "player"
            ? "inset 2px 2px 0 rgba(255,255,255,0.2), 2px 2px 0 rgba(0,0,0,0.3)"
            : "inset -2px -2px 0 rgba(0,0,0,0.1), 2px 2px 0 rgba(0,0,0,0.2)",
      }}
    >
      {/* Highlight dot */}
      <div
        className={`
          absolute top-[15%] left-[15%] w-[20%] h-[20%] rounded-full
          ${player === "player" ? "bg-foreground/30" : "bg-foreground/20"}
        `}
      />
    </motion.div>
  );
};
