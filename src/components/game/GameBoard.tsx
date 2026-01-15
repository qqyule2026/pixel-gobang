import { motion } from "framer-motion";
import { useCallback, useRef } from "react";
import { cn } from "@/lib/utils";
import { ALL_SKILLS, useGameStore } from "@/stores/gameStore";
import { GamePiece } from "./GamePiece";
import { ParticleLayer } from "./ParticleLayer";

export const GameBoard = () => {
  const {
    board,
    boardSize,
    placePiece,
    lastMove,
    winningLine,
    phase,
    activeSkill,
    selectedPiece,
    executeSkillOnTarget,
    addParticles,
    glitchEffect,
    laserDirection,
    laserPosition,
    currentTurn,
    screenShake,
  } = useGameStore();

  const boardRef = useRef<HTMLDivElement>(null);

  const getSkillInfo = () => {
    if (!activeSkill) return null;
    return ALL_SKILLS.find((s) => s.id === activeSkill);
  };

  const handleCellClick = useCallback(
    (row: number, col: number) => {
      if (phase !== "playing") return;
      if (currentTurn !== "player") return;

      if (activeSkill) {
        executeSkillOnTarget(row, col);
        if (boardRef.current) {
          const cellSize = boardRef.current.offsetWidth / boardSize;
          const x = col * cellSize + cellSize / 2;
          const y = row * cellSize + cellSize / 2;
          addParticles(x, y);
        }
        return;
      }

      const success = placePiece(row, col);
      if (success && boardRef.current) {
        const cellSize = boardRef.current.offsetWidth / boardSize;
        const x = col * cellSize + cellSize / 2;
        const y = row * cellSize + cellSize / 2;
        addParticles(x, y);
      }
    },
    [phase, currentTurn, activeSkill, placePiece, executeSkillOnTarget, addParticles, boardSize],
  );

  const isWinningCell = useCallback(
    (row: number, col: number) => {
      if (!winningLine) return false;
      return winningLine.some((pos) => pos.row === row && pos.col === col);
    },
    [winningLine],
  );

  const isLastMove = useCallback(
    (row: number, col: number) => {
      return lastMove?.row === row && lastMove?.col === col;
    },
    [lastMove],
  );

  const isSelectedPiece = useCallback(
    (row: number, col: number) => {
      return selectedPiece?.row === row && selectedPiece?.col === col;
    },
    [selectedPiece],
  );

  const getCellHighlight = (row: number, col: number) => {
    const skill = getSkillInfo();
    if (!skill) return "";

    if (skill.id === "crush") {
      return "hover:bg-destructive/30";
    } else if (skill.id === "swap") {
      if (board[row][col] === "player" && !selectedPiece) {
        return "hover:bg-[hsl(var(--highlight-glow))]/30 cursor-pointer";
      }
      if (selectedPiece && board[row][col] === null) {
        const dr = Math.abs(row - selectedPiece.row);
        const dc = Math.abs(col - selectedPiece.col);
        if (dr <= 1 && dc <= 1 && dr + dc > 0) {
          return "bg-[hsl(var(--highlight-glow))]/20 hover:bg-[hsl(var(--highlight-glow))]/40";
        }
      }
    } else if (skill.id === "laser") {
      return "hover:bg-destructive/20";
    }

    return "hover:bg-foreground/10";
  };

  return (
    <motion.div
      className={cn(
        "relative w-full max-w-[min(90vw,500px)] aspect-square",
        glitchEffect && "glitch",
      )}
      animate={screenShake ? { x: [0, -5, 5, -3, 3, 0], y: [0, 3, -3, 2, -2, 0] } : {}}
      transition={{ duration: 0.2 }}
    >
      {/* Board Background */}
      <div
        ref={boardRef}
        className="absolute inset-0 bg-[hsl(var(--board-bg))] border-4 border-foreground shadow-pixel scanlines"
        style={{ imageRendering: "pixelated" }}
      >
        {/* Grid Lines */}
        <svg
          className="absolute inset-0 w-full h-full"
          viewBox={`0 0 ${boardSize} ${boardSize}`}
          preserveAspectRatio="none"
        >
          {Array.from({ length: boardSize }).map((_, i) => (
            <line
              key={`v-${i}`}
              x1={i + 0.5}
              y1={0.5}
              x2={i + 0.5}
              y2={boardSize - 0.5}
              stroke="hsl(var(--board-line))"
              strokeWidth={0.05}
            />
          ))}
          {Array.from({ length: boardSize }).map((_, i) => (
            <line
              key={`h-${i}`}
              x1={0.5}
              y1={i + 0.5}
              x2={boardSize - 0.5}
              y2={i + 0.5}
              stroke="hsl(var(--board-line))"
              strokeWidth={0.05}
            />
          ))}
          {[3, 7, 11].map((r) =>
            [3, 7, 11].map((c) => (
              <circle
                key={`star-${r}-${c}`}
                cx={c + 0.5}
                cy={r + 0.5}
                r={0.12}
                fill="hsl(var(--board-line))"
              />
            )),
          )}
        </svg>

        {/* Laser Effect */}
        {laserDirection && laserPosition !== null && (
          <motion.div
            initial={{ opacity: 0, scale: 0.5 }}
            animate={{ opacity: 1, scale: 1 }}
            className={`absolute bg-destructive/80 ${
              laserDirection === "horizontal"
                ? "left-0 right-0 h-[6.67%]"
                : "top-0 bottom-0 w-[6.67%]"
            }`}
            style={{
              [laserDirection === "horizontal" ? "top" : "left"]:
                `${(laserPosition / boardSize) * 100}%`,
            }}
          />
        )}

        {/* Cells Grid */}
        <div
          className="absolute inset-0 grid"
          style={{
            gridTemplateColumns: `repeat(${boardSize}, 1fr)`,
            gridTemplateRows: `repeat(${boardSize}, 1fr)`,
          }}
        >
          {board.map((row, rowIdx) =>
            row.map((cell, colIdx) => (
              <motion.div
                key={`${rowIdx}-${colIdx}`}
                className={`
                  relative flex items-center justify-center cursor-pointer
                  ${getCellHighlight(rowIdx, colIdx)}
                  ${isSelectedPiece(rowIdx, colIdx) ? "ring-2 ring-[hsl(var(--highlight-glow))] ring-inset" : ""}
                  transition-colors duration-100
                `}
                onClick={() => handleCellClick(rowIdx, colIdx)}
                whileHover={!cell && !activeSkill ? { scale: 1.05 } : {}}
              >
                {cell && (
                  <GamePiece
                    player={cell}
                    isNew={isLastMove(rowIdx, colIdx)}
                    isWinning={isWinningCell(rowIdx, colIdx)}
                    isSelected={isSelectedPiece(rowIdx, colIdx)}
                    row={rowIdx}
                    col={colIdx}
                  />
                )}

                {/* Hover preview */}
                {!cell && phase === "playing" && !activeSkill && currentTurn === "player" && (
                  <div className="absolute inset-[15%] rounded-full bg-foreground/20 opacity-0 hover:opacity-100 transition-opacity" />
                )}
              </motion.div>
            )),
          )}
        </div>

        {/* Skill targeting overlay */}
        {activeSkill && (
          <div
            className={`absolute inset-0 pointer-events-none ${
              activeSkill === "crush"
                ? "bg-destructive/5"
                : activeSkill === "swap"
                  ? "bg-[hsl(var(--highlight-glow))]/5"
                  : ""
            }`}
          />
        )}
      </div>

      {/* Particle Layer */}
      <ParticleLayer />

      {/* Skill instruction overlay */}
      {activeSkill && (
        <motion.div
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          className="absolute -bottom-8 left-0 right-0 text-center font-retro text-xs text-muted-foreground"
        >
          {activeSkill === "crush" && "点击选择3x3区域中心"}
          {activeSkill === "swap" && (selectedPiece ? "点击相邻空位移动" : "点击选择你的棋子")}
          {activeSkill === "laser" && "点击选择消除的行/列"}
        </motion.div>
      )}
    </motion.div>
  );
};
