"use client";

import { motion } from "framer-motion";
import { useEffect, useState } from "react";

interface ConfettiPiece {
  id: number;
  x: number;
  delay: number;
  duration: number;
  color: string;
  size: number;
  rotation: number;
  type: "circle" | "star" | "heart" | "ketupat" | "sparkle";
  swayAmount: number;
}

export function Confetti({ isActive }: { isActive: boolean }) {
  const [pieces, setPieces] = useState<ConfettiPiece[]>([]);
  const [windowHeight, setWindowHeight] = useState(800);

  useEffect(() => {
    setWindowHeight(window.innerHeight);
  }, []);

  useEffect(() => {
    if (isActive) {
      const colors = [
        "oklch(0.55 0.15 145)", // green
        "oklch(0.85 0.10 85)",  // gold
        "oklch(0.70 0.12 145)", // medium green
        "oklch(0.65 0.08 85)",  // warm gold
        "oklch(0.88 0.06 145)", // pale green
        "oklch(0.75 0.15 10)",  // soft pink
        "oklch(0.80 0.10 50)",  // peach
      ];

      const types: Array<"circle" | "star" | "heart" | "ketupat" | "sparkle"> = [
        "circle", "star", "heart", "ketupat", "sparkle"
      ];

      const newPieces: ConfettiPiece[] = [];
      for (let i = 0; i < 60; i++) {
        newPieces.push({
          id: i,
          x: Math.random() * 100,
          delay: Math.random() * 1.2,
          duration: 3 + Math.random() * 2.5,
          color: colors[Math.floor(Math.random() * colors.length)],
          size: 8 + Math.random() * 12,
          rotation: Math.random() * 360,
          type: types[Math.floor(Math.random() * types.length)],
          swayAmount: 30 + Math.random() * 60,
        });
      }
      setPieces(newPieces);

      const timer = setTimeout(() => {
        setPieces([]);
      }, 6000);

      return () => clearTimeout(timer);
    }
  }, [isActive]);

  if (!isActive || pieces.length === 0) return null;

  return (
    <div className="fixed inset-0 pointer-events-none overflow-hidden z-50">
      {pieces.map((piece) => (
        <motion.div
          key={piece.id}
          className="absolute"
          style={{
            left: `${piece.x}%`,
            top: "-30px",
          }}
          initial={{ y: 0, opacity: 1, rotate: 0 }}
          animate={{
            y: windowHeight + 150,
            opacity: [1, 1, 1, 0],
            rotate: piece.rotation + 720,
            x: [0, piece.swayAmount, -piece.swayAmount, piece.swayAmount / 2],
          }}
          transition={{
            duration: piece.duration,
            delay: piece.delay,
            ease: "easeOut",
            x: {
              duration: piece.duration,
              ease: "easeInOut",
            }
          }}
        >
          {piece.type === "circle" && (
            <div
              style={{
                width: piece.size,
                height: piece.size,
                backgroundColor: piece.color,
                borderRadius: "50%",
                boxShadow: `0 0 ${piece.size / 2}px ${piece.color}`,
              }}
            />
          )}
          {piece.type === "star" && (
            <svg
              width={piece.size}
              height={piece.size}
              viewBox="0 0 24 24"
              fill={piece.color}
              style={{ filter: `drop-shadow(0 0 3px ${piece.color})` }}
            >
              <path d="M12 2L15.09 8.26L22 9.27L17 14.14L18.18 21.02L12 17.77L5.82 21.02L7 14.14L2 9.27L8.91 8.26L12 2Z" />
            </svg>
          )}
          {piece.type === "heart" && (
            <svg
              width={piece.size}
              height={piece.size}
              viewBox="0 0 24 24"
              fill={piece.color}
              style={{ filter: `drop-shadow(0 0 3px ${piece.color})` }}
            >
              <path d="M12 21.35l-1.45-1.32C5.4 15.36 2 12.28 2 8.5 2 5.42 4.42 3 7.5 3c1.74 0 3.41.81 4.5 2.09C13.09 3.81 14.76 3 16.5 3 19.58 3 22 5.42 22 8.5c0 3.78-3.4 6.86-8.55 11.54L12 21.35z" />
            </svg>
          )}
          {piece.type === "ketupat" && (
            <svg
              width={piece.size}
              height={piece.size}
              viewBox="0 0 24 24"
              fill={piece.color}
              style={{ filter: `drop-shadow(0 0 3px ${piece.color})` }}
            >
              <path d="M12 2L20 12L12 22L4 12L12 2Z" />
            </svg>
          )}
          {piece.type === "sparkle" && (
            <svg
              width={piece.size}
              height={piece.size}
              viewBox="0 0 24 24"
              fill={piece.color}
              style={{ filter: `drop-shadow(0 0 4px ${piece.color})` }}
            >
              <path d="M12 0L14 10L24 12L14 14L12 24L10 14L0 12L10 10L12 0Z" />
            </svg>
          )}
        </motion.div>
      ))}
    </div>
  );
}
