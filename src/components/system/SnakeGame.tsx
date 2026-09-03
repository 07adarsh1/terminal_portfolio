"use client";

import React, { useState, useEffect, useCallback, useRef } from "react";
import { ArrowUp, ArrowDown, ArrowLeft, ArrowRight, Play, RotateCcw } from "lucide-react";
import { cn } from "@/lib/utils";

interface SnakeGameProps {
  onExit: () => void;
  className?: string;
}

interface Point {
  x: number;
  y: number;
}

const WIDTH = 22;
const HEIGHT = 12;
const INITIAL_SPEED = 140;

export const SnakeGame: React.FC<SnakeGameProps> = ({ onExit, className }) => {
  const [snake, setSnake] = useState<Point[]>([
    { x: 10, y: 6 },
    { x: 9, y: 6 },
    { x: 8, y: 6 },
  ]);
  const [direction, setDirection] = useState<Point>({ x: 1, y: 0 });
  const [food, setFood] = useState<Point>({ x: 15, y: 6 });
  const [score, setScore] = useState<number>(0);
  const [highScore, setHighScore] = useState<number>(() => {
    if (typeof window === "undefined") return 0;
    try {
      const saved = localStorage.getItem("adarsh_snake_highscore");
      return saved ? parseInt(saved, 10) || 0 : 0;
    } catch {
      return 0;
    }
  });
  const [gameOver, setGameOver] = useState<boolean>(false);
  const [isPaused, setIsPaused] = useState<boolean>(false);

  const dirRef = useRef<Point>({ x: 1, y: 0 });

  useEffect(() => {
    dirRef.current = direction;
  }, [direction]);

  const spawnFood = useCallback((currentSnake: Point[]): Point => {
    let newFood: Point;
    while (true) {
      newFood = {
        x: Math.floor(Math.random() * WIDTH),
        y: Math.floor(Math.random() * HEIGHT),
      };
      const onSnake = currentSnake.some((s) => s.x === newFood.x && s.y === newFood.y);
      if (!onSnake) break;
    }
    return newFood;
  }, []);

  const restart = useCallback(() => {
    const initialSnake = [
      { x: 10, y: 6 },
      { x: 9, y: 6 },
      { x: 8, y: 6 },
    ];
    setSnake(initialSnake);
    setDirection({ x: 1, y: 0 });
    dirRef.current = { x: 1, y: 0 };
    setFood(spawnFood(initialSnake));
    setScore(0);
    setGameOver(false);
    setIsPaused(false);
  }, [spawnFood]);

  const changeDirection = useCallback((newDir: Point) => {
    // Prevent 180-degree reverse
    const cur = dirRef.current;
    if (newDir.x !== 0 && cur.x === -newDir.x) return;
    if (newDir.y !== 0 && cur.y === -newDir.y) return;
    setDirection(newDir);
    dirRef.current = newDir;
  }, []);

  // Keyboard controls
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape" || e.key === "q" || e.key === "Q") {
        e.preventDefault();
        onExit();
        return;
      }

      if (e.key === " " || e.key === "Spacebar") {
        e.preventDefault();
        if (gameOver) {
          restart();
        } else {
          setIsPaused((p) => !p);
        }
        return;
      }

      if (e.key === "ArrowUp" || e.key === "w" || e.key === "W") {
        e.preventDefault();
        changeDirection({ x: 0, y: -1 });
      } else if (e.key === "ArrowDown" || e.key === "s" || e.key === "S") {
        e.preventDefault();
        changeDirection({ x: 0, y: 1 });
      } else if (e.key === "ArrowLeft" || e.key === "a" || e.key === "A") {
        e.preventDefault();
        changeDirection({ x: -1, y: 0 });
      } else if (e.key === "ArrowRight" || e.key === "d" || e.key === "D") {
        e.preventDefault();
        changeDirection({ x: 1, y: 0 });
      }
    };

    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [onExit, changeDirection, gameOver, restart]);

  // Main game tick loop
  useEffect(() => {
    if (gameOver || isPaused) return;

    const interval = setInterval(() => {
      setSnake((prevSnake) => {
        const curDir = dirRef.current;
        const head = {
          x: prevSnake[0].x + curDir.x,
          y: prevSnake[0].y + curDir.y,
        };

        // Wall collisions
        if (head.x < 0 || head.x >= WIDTH || head.y < 0 || head.y >= HEIGHT) {
          setGameOver(true);
          return prevSnake;
        }

        // Self collisions
        if (prevSnake.some((seg) => seg.x === head.x && seg.y === head.y)) {
          setGameOver(true);
          return prevSnake;
        }

        const newSnake = [head, ...prevSnake];

        // Check food collision
        if (head.x === food.x && head.y === food.y) {
          setScore((s) => {
            const nextScore = s + 10;
            if (nextScore > highScore) {
              setHighScore(nextScore);
              try {
                localStorage.setItem("adarsh_snake_highscore", nextScore.toString());
              } catch {
                // ignore
              }
            }
            return nextScore;
          });
          setFood(spawnFood(newSnake));
        } else {
          newSnake.pop();
        }

        return newSnake;
      });
    }, INITIAL_SPEED);

    return () => clearInterval(interval);
  }, [gameOver, isPaused, food, highScore, spawnFood]);

  return (
    <div
      role="region"
      aria-label="Terminal Snake Mini-Game"
      className={cn(
        "p-4 sm:p-5 bg-[#0D0D0D] border border-[#242424] rounded-sm font-mono text-xs max-w-xl mx-auto select-none space-y-3",
        className
      )}
    >
      {/* Game Window Title Bar */}
      <div className="flex items-center justify-between border-b border-[#242424] pb-2 text-[#A1A1A1]">
        <div className="flex items-center gap-2">
          <span className="text-[#C8FF00] font-bold">&gt;_</span>
          <span className="font-bold text-[#F2F2F2]">TERMINAL SNAKE // HIDDEN MODULE</span>
        </div>
        <button
          type="button"
          onClick={onExit}
          className="text-[11px] text-[#A1A1A1] hover:text-[#C8FF00] underline cursor-pointer"
        >
          [ Q / ESC TO EXIT ]
        </button>
      </div>

      {/* Score Telemetry */}
      <div className="flex items-center justify-between text-xs px-1">
        <div>
          SCORE: <span className="text-[#C8FF00] font-bold">{score}</span>
        </div>
        <div>
          HIGH: <span className="text-[#F2F2F2] font-semibold">{highScore}</span>
        </div>
      </div>

      {/* Grid Canvas with Visible Terminal Walls */}
      <div className="relative border border-[#242424] bg-[#080808] p-3 flex flex-col items-center justify-center font-mono leading-none tracking-widest overflow-hidden rounded-xs">
        {/* Top Wall Boundary */}
        <div className="flex text-[#C8FF00]/80 font-bold select-none">
          <span className="w-3.5 h-3.5 flex items-center justify-center">┌</span>
          {Array.from({ length: WIDTH }).map((_, i) => (
            <span key={i} className="w-3.5 h-3.5 flex items-center justify-center">
              ─
            </span>
          ))}
          <span className="w-3.5 h-3.5 flex items-center justify-center">┐</span>
        </div>

        {/* Playfield Rows with Left/Right Walls */}
        {Array.from({ length: HEIGHT }).map((_, y) => (
          <div key={y} className="flex items-center">
            {/* Left Wall */}
            <span className="w-3.5 h-3.5 flex items-center justify-center text-[#C8FF00]/80 font-bold select-none">
              │
            </span>

            {/* Playfield Cells */}
            {Array.from({ length: WIDTH }).map((_, x) => {
              const isHead = snake[0].x === x && snake[0].y === y;
              const isBody =
                !isHead && snake.some((s) => s.x === x && s.y === y);
              const isFood = food.x === x && food.y === y;

              if (isHead) {
                const neck = snake[1];
                const dx = neck ? snake[0].x - neck.x : direction.x;
                const dy = neck ? snake[0].y - neck.y : direction.y;
                let headGlyph = "►";
                if (dx > 0) headGlyph = "►";
                else if (dx < 0) headGlyph = "◄";
                else if (dy > 0) headGlyph = "▼";
                else if (dy < 0) headGlyph = "▲";

                return (
                  <span
                    key={x}
                    className="w-3.5 h-3.5 flex items-center justify-center text-[#C8FF00] font-bold text-sm leading-none select-none drop-shadow-[0_0_5px_rgba(200,255,0,0.6)]"
                  >
                    {headGlyph}
                  </span>
                );
              }
              if (isBody) {
                return (
                  <span key={x} className="w-3.5 h-3.5 flex items-center justify-center text-[#A1A1A1]">
                    ■
                  </span>
                );
              }
              if (isFood) {
                return (
                  <span key={x} className="w-3.5 h-3.5 flex items-center justify-center text-[#A3E635] font-bold">
                    ●
                  </span>
                );
              }
              return (
                <span key={x} className="w-3.5 h-3.5 flex items-center justify-center text-[#404040]">
                  ·
                </span>
              );
            })}

            {/* Right Wall */}
            <span className="w-3.5 h-3.5 flex items-center justify-center text-[#C8FF00]/80 font-bold select-none">
              │
            </span>
          </div>
        ))}

        {/* Bottom Wall Boundary */}
        <div className="flex text-[#C8FF00]/80 font-bold select-none">
          <span className="w-3.5 h-3.5 flex items-center justify-center">└</span>
          {Array.from({ length: WIDTH }).map((_, i) => (
            <span key={i} className="w-3.5 h-3.5 flex items-center justify-center">
              ─
            </span>
          ))}
          <span className="w-3.5 h-3.5 flex items-center justify-center">┘</span>
        </div>

        {/* Overlay for Game Over or Paused */}
        {gameOver && (
          <div className="absolute inset-0 bg-[#080808]/85 flex flex-col items-center justify-center space-y-2 text-center p-4">
            <div className="text-sm font-bold text-[#FB7185] tracking-wider">
              [!] COLLISION DETECTED — GAME OVER
            </div>
            <div className="text-xs text-[#A1A1A1]">
              FINAL SCORE: <span className="text-[#C8FF00] font-bold">{score}</span>
            </div>
            <div className="flex gap-2 pt-2">
              <button
                type="button"
                onClick={restart}
                className="px-3 py-1 bg-[#C8FF00] text-[#080808] font-bold text-[11px] rounded-xs cursor-pointer flex items-center gap-1"
              >
                <RotateCcw className="w-3 h-3" />
                <span>RETRY (SPACE)</span>
              </button>
              <button
                type="button"
                onClick={onExit}
                className="px-3 py-1 border border-[#242424] text-[#A1A1A1] hover:text-[#F2F2F2] text-[11px] rounded-xs cursor-pointer"
              >
                EXIT
              </button>
            </div>
          </div>
        )}

        {isPaused && !gameOver && (
          <div className="absolute inset-0 bg-[#080808]/75 flex flex-col items-center justify-center space-y-1">
            <div className="text-xs font-bold text-[#FACC15] flex items-center gap-1.5">
              <Play className="w-3 h-3" />
              <span>GAME PAUSED</span>
            </div>
            <div className="text-[10px] text-[#A1A1A1]">PRESS SPACE TO RESUME</div>
          </div>
        )}
      </div>

      {/* Controls and touch pad */}
      <div className="flex flex-col sm:flex-row items-center justify-between gap-2 pt-1 text-[11px] text-[#666666]">
        <div>CONTROLS: ARROWS / WASD • SPACE: PAUSE • Q / ESC: EXIT</div>

        {/* Mobile touch d-pad */}
        <div className="flex sm:hidden items-center gap-1 pt-1">
          <button
            type="button"
            onClick={() => changeDirection({ x: 0, y: -1 })}
            aria-label="Up"
            className="p-2 bg-[#121212] border border-[#242424] rounded-xs text-[#A1A1A1]"
          >
            <ArrowUp className="w-3.5 h-3.5" />
          </button>
          <button
            type="button"
            onClick={() => changeDirection({ x: -1, y: 0 })}
            aria-label="Left"
            className="p-2 bg-[#121212] border border-[#242424] rounded-xs text-[#A1A1A1]"
          >
            <ArrowLeft className="w-3.5 h-3.5" />
          </button>
          <button
            type="button"
            onClick={() => changeDirection({ x: 0, y: 1 })}
            aria-label="Down"
            className="p-2 bg-[#121212] border border-[#242424] rounded-xs text-[#A1A1A1]"
          >
            <ArrowDown className="w-3.5 h-3.5" />
          </button>
          <button
            type="button"
            onClick={() => changeDirection({ x: 1, y: 0 })}
            aria-label="Right"
            className="p-2 bg-[#121212] border border-[#242424] rounded-xs text-[#A1A1A1]"
          >
            <ArrowRight className="w-3.5 h-3.5" />
          </button>
        </div>
      </div>
    </div>
  );
};
