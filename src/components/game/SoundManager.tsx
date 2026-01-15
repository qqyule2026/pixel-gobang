import { useEffect, useRef } from "react";
import { playSound } from "@/hooks/use-sound";
import { useGameStore } from "@/stores/gameStore";

export const SoundManager = () => {
  const { lastMove, phase, currentTurn, activeSkill, activeCurses, level, hp } = useGameStore();
  const prevMoveRef = useRef<typeof lastMove>(null);
  const prevPhaseRef = useRef<typeof phase>("menu");
  const _prevTurnRef = useRef<typeof currentTurn>("player");
  const prevSkillRef = useRef<typeof activeSkill>(null);
  const prevCursesRef = useRef<string[]>([]);
  const prevLevelRef = useRef(1);
  const prevHpRef = useRef(3);

  // Play sound on piece placement
  useEffect(() => {
    if (lastMove && lastMove !== prevMoveRef.current) {
      // Determine if it was player or AI move based on current turn
      // After a move, turn switches, so if current turn is 'ai', player just moved
      if (currentTurn === "ai") {
        playSound("place");
      } else {
        playSound("aiPlace");
      }
    }
    prevMoveRef.current = lastMove;
  }, [lastMove, currentTurn]);

  // Play sound on phase change
  useEffect(() => {
    if (phase !== prevPhaseRef.current) {
      if (phase === "victory") {
        playSound("victory");
      } else if (phase === "defeat") {
        playSound("defeat");
      } else if (phase === "playing" && prevPhaseRef.current === "menu") {
        playSound("menuSelect");
      }
    }
    prevPhaseRef.current = phase;
  }, [phase]);

  // Play sound on skill activation
  useEffect(() => {
    if (activeSkill && activeSkill !== prevSkillRef.current) {
      // Play specific skill sound
      switch (activeSkill) {
        case "undo":
          playSound("undo");
          break;
        case "crush":
          playSound("crush");
          break;
        case "laser":
          playSound("laser");
          break;
        case "glitch":
          playSound("glitch");
          break;
        case "swap":
          playSound("swap");
          break;
        case "dumb":
          playSound("dumb");
          break;
        default:
          playSound("skill");
      }
    }
    prevSkillRef.current = activeSkill;
  }, [activeSkill]);

  // Play sound when new curses are added
  useEffect(() => {
    if (activeCurses.length > prevCursesRef.current.length) {
      playSound("curse");
    }
    prevCursesRef.current = activeCurses;
  }, [activeCurses]);

  // Play sound on level up
  useEffect(() => {
    if (level > prevLevelRef.current) {
      playSound("levelUp");
    }
    prevLevelRef.current = level;
  }, [level]);

  // Play sound on HP loss
  useEffect(() => {
    if (hp < prevHpRef.current) {
      playSound("hpLoss");
    }
    prevHpRef.current = hp;
  }, [hp]);

  return null;
};
