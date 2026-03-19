"use client";

import { motion } from "framer-motion";

export function CrescentMoon({ className = "", size = 70 }: { className?: string; size?: number }) {
  return (
    <motion.div className={className}>
      {/* Glow effect */}
      <motion.div
        className="absolute inset-0 blur-xl rounded-full"
        style={{
          background: "radial-gradient(circle, oklch(0.90 0.10 85 / 0.4) 0%, transparent 70%)",
          width: size * 1.5,
          height: size * 1.5,
          marginLeft: -size * 0.25,
          marginTop: -size * 0.25,
        }}
        animate={{ 
          opacity: [0.3, 0.6, 0.3],
          scale: [1, 1.1, 1]
        }}
        transition={{
          duration: 4,
          repeat: Infinity,
          ease: "easeInOut"
        }}
      />
      <motion.svg
        width={size}
        height={size}
        viewBox="0 0 100 100"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        className="relative z-10"
        animate={{ 
          rotate: [0, 5, 0],
          scale: [1, 1.03, 1],
        }}
        transition={{
          duration: 6,
          repeat: Infinity,
          ease: "easeInOut"
        }}
      >
        {/* Moon crescent */}
        <path
          d="M70 15 A 42 42 0 1 1 70 85 A 32 32 0 1 0 70 15"
          fill="oklch(0.88 0.10 85)"
        />
        {/* Inner highlight */}
        <path
          d="M68 25 A 35 35 0 1 1 68 75 A 28 28 0 1 0 68 25"
          fill="oklch(0.92 0.08 85)"
          opacity="0.6"
        />
        {/* Small decorative star near moon */}
        <motion.path
          d="M25 30 L27 35 L32 36 L28 39 L29 44 L25 41 L21 44 L22 39 L18 36 L23 35 Z"
          fill="oklch(0.90 0.08 85)"
          animate={{ opacity: [0.5, 1, 0.5], scale: [0.9, 1.1, 0.9] }}
          transition={{ duration: 2, repeat: Infinity, ease: "easeInOut" }}
          style={{ transformOrigin: "25px 37px" }}
        />
      </motion.svg>
    </motion.div>
  );
}

export function Star({ size = 16, delay = 0, className = "" }: { size?: number; delay?: number; className?: string }) {
  return (
    <motion.svg
      width={size}
      height={size}
      viewBox="0 0 24 24"
      fill="oklch(0.88 0.10 85)"
      className={className}
      style={{ filter: "drop-shadow(0 0 4px oklch(0.88 0.10 85 / 0.5))" }}
      animate={{
        scale: [0.85, 1.15, 0.85],
        opacity: [0.4, 0.9, 0.4],
        rotate: [0, 15, 0]
      }}
      transition={{
        duration: 3.5,
        delay,
        repeat: Infinity,
        ease: "easeInOut"
      }}
    >
      <path d="M12 2L15.09 8.26L22 9.27L17 14.14L18.18 21.02L12 17.77L5.82 21.02L7 14.14L2 9.27L8.91 8.26L12 2Z" />
    </motion.svg>
  );
}

export function Sparkle({ size = 12, delay = 0, className = "" }: { size?: number; delay?: number; className?: string }) {
  return (
    <motion.div
      className={className}
      animate={{
        scale: [0, 1.2, 0],
        opacity: [0, 1, 0],
        rotate: [0, 45, 90]
      }}
      transition={{
        duration: 2.5,
        delay,
        repeat: Infinity,
        ease: "easeInOut"
      }}
    >
      <svg
        width={size}
        height={size}
        viewBox="0 0 24 24"
        fill="oklch(0.90 0.08 85)"
        style={{ filter: "drop-shadow(0 0 3px oklch(0.90 0.08 85 / 0.6))" }}
      >
        <path d="M12 0L13.5 10.5L24 12L13.5 13.5L12 24L10.5 13.5L0 12L10.5 10.5L12 0Z" />
      </svg>
    </motion.div>
  );
}

export function FloatingHeart({ size = 14, delay = 0, className = "" }: { size?: number; delay?: number; className?: string }) {
  return (
    <motion.svg
      width={size}
      height={size}
      viewBox="0 0 24 24"
      fill="oklch(0.70 0.15 10)"
      className={className}
      style={{ filter: "drop-shadow(0 0 3px oklch(0.70 0.15 10 / 0.4))" }}
      animate={{
        scale: [0.9, 1.1, 0.9],
        opacity: [0.3, 0.6, 0.3],
        y: [0, -5, 0]
      }}
      transition={{
        duration: 3,
        delay,
        repeat: Infinity,
        ease: "easeInOut"
      }}
    >
      <path d="M12 21.35l-1.45-1.32C5.4 15.36 2 12.28 2 8.5 2 5.42 4.42 3 7.5 3c1.74 0 3.41.81 4.5 2.09C13.09 3.81 14.76 3 16.5 3 19.58 3 22 5.42 22 8.5c0 3.78-3.4 6.86-8.55 11.54L12 21.35z" />
    </motion.svg>
  );
}

export function FloatingDecorations() {
  const stars = [
    { left: "6%", top: "18%", size: 15, delay: 0 },
    { left: "94%", top: "22%", size: 11, delay: 0.6 },
    { left: "4%", top: "52%", size: 13, delay: 1.2 },
    { left: "96%", top: "42%", size: 17, delay: 1.8 },
    { left: "10%", top: "88%", size: 11, delay: 2.4 },
    { left: "90%", top: "78%", size: 14, delay: 3 },
  ];

  const sparkles = [
    { left: "18%", top: "12%", size: 9, delay: 0.4 },
    { left: "78%", top: "18%", size: 11, delay: 1 },
    { left: "22%", top: "72%", size: 9, delay: 1.6 },
    { left: "84%", top: "62%", size: 11, delay: 2.2 },
    { left: "42%", top: "6%", size: 7, delay: 0.8 },
    { left: "58%", top: "92%", size: 9, delay: 2.8 },
  ];

  const hearts = [
    { left: "15%", top: "28%", size: 12, delay: 0.3 },
    { left: "82%", top: "35%", size: 10, delay: 1.5 },
    { left: "8%", top: "78%", size: 11, delay: 2.1 },
    { left: "88%", top: "88%", size: 9, delay: 2.7 },
  ];

  return (
    <div className="fixed inset-0 pointer-events-none overflow-hidden z-0">
      {/* Crescent Moon */}
      <motion.div 
        className="absolute right-3 top-3 md:right-8 md:top-8"
        initial={{ opacity: 0, x: 20 }}
        animate={{ opacity: 1, x: 0 }}
        transition={{ delay: 0.5, duration: 1 }}
      >
        <CrescentMoon size={60} />
      </motion.div>
      
      {/* Stars */}
      {stars.map((star, index) => (
        <motion.div
          key={`star-${index}`}
          className="absolute"
          style={{ left: star.left, top: star.top }}
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.3 + index * 0.1, duration: 0.6 }}
        >
          <Star size={star.size} delay={star.delay} />
        </motion.div>
      ))}

      {/* Sparkles */}
      {sparkles.map((sparkle, index) => (
        <motion.div
          key={`sparkle-${index}`}
          className="absolute"
          style={{ left: sparkle.left, top: sparkle.top }}
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.5 + index * 0.1, duration: 0.6 }}
        >
          <Sparkle size={sparkle.size} delay={sparkle.delay} />
        </motion.div>
      ))}

      {/* Floating Hearts */}
      {hearts.map((heart, index) => (
        <motion.div
          key={`heart-${index}`}
          className="absolute"
          style={{ left: heart.left, top: heart.top }}
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.7 + index * 0.1, duration: 0.6 }}
        >
          <FloatingHeart size={heart.size} delay={heart.delay} />
        </motion.div>
      ))}

      {/* Ambient gradient orbs */}
      <motion.div
        className="absolute left-1/4 top-1/4 w-64 h-64 rounded-full blur-3xl"
        style={{ background: "oklch(0.55 0.15 145 / 0.06)" }}
        animate={{ 
          scale: [1, 1.2, 1],
          x: [0, 20, 0],
          y: [0, -20, 0]
        }}
        transition={{ duration: 10, repeat: Infinity, ease: "easeInOut" }}
      />
      <motion.div
        className="absolute right-1/4 bottom-1/4 w-48 h-48 rounded-full blur-3xl"
        style={{ background: "oklch(0.85 0.08 85 / 0.08)" }}
        animate={{ 
          scale: [1.2, 1, 1.2],
          x: [0, -15, 0],
          y: [0, 15, 0]
        }}
        transition={{ duration: 8, repeat: Infinity, ease: "easeInOut", delay: 1 }}
      />
    </div>
  );
}
