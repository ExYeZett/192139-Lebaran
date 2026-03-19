"use client";

import { motion } from "framer-motion";

interface KetupatProps {
  className?: string;
  size?: number;
  delay?: number;
  variant?: "default" | "small" | "outline";
}

export function Ketupat({ className = "", size = 40, delay = 0, variant = "default" }: KetupatProps) {
  const opacity = variant === "small" ? 0.25 : variant === "outline" ? 0.35 : 0.3;
  
  return (
    <motion.svg
      width={size}
      height={size * 1.3}
      viewBox="0 0 80 104"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={className}
      initial={{ opacity: 0, y: -10 }}
      animate={{ 
        opacity: [opacity * 0.7, opacity, opacity * 0.7],
        y: [0, 12, 0],
        rotate: [-3, 3, -3]
      }}
      transition={{
        duration: 7,
        delay,
        repeat: Infinity,
        ease: "easeInOut"
      }}
    >
      {/* String/rope at top */}
      <motion.path
        d="M35 4 Q30 0 28 6 M45 4 Q50 0 52 6"
        stroke="oklch(0.55 0.15 145 / 0.5)"
        strokeWidth="2.5"
        strokeLinecap="round"
        fill="none"
      />
      <motion.path
        d="M40 0 L40 10"
        stroke="oklch(0.55 0.15 145 / 0.4)"
        strokeWidth="2"
        strokeLinecap="round"
      />
      
      {/* Ketupat body - diamond shape */}
      <motion.path
        d="M40 10 L72 52 L40 94 L8 52 Z"
        fill={variant === "outline" ? "transparent" : "oklch(0.55 0.15 145 / 0.2)"}
        stroke="oklch(0.55 0.15 145 / 0.45)"
        strokeWidth="2"
        strokeLinejoin="round"
      />
      
      {/* Inner diamond for depth */}
      <path
        d="M40 20 L62 52 L40 84 L18 52 Z"
        fill="oklch(0.55 0.15 145 / 0.1)"
        stroke="oklch(0.55 0.15 145 / 0.25)"
        strokeWidth="1"
      />
      
      {/* Woven pattern - horizontal */}
      <g stroke="oklch(0.55 0.15 145 / 0.35)" strokeWidth="1.5" strokeLinecap="round">
        <path d="M22 40 L58 40" />
        <path d="M14 52 L66 52" />
        <path d="M22 64 L58 64" />
      </g>
      
      {/* Woven pattern - vertical */}
      <g stroke="oklch(0.55 0.15 145 / 0.35)" strokeWidth="1.5" strokeLinecap="round">
        <path d="M32 22 L32 82" />
        <path d="M40 14 L40 90" />
        <path d="M48 22 L48 82" />
      </g>
      
      {/* Decorative dots at intersections */}
      {variant === "default" && (
        <g fill="oklch(0.55 0.15 145 / 0.4)">
          <circle cx="40" cy="40" r="2" />
          <circle cx="40" cy="52" r="2" />
          <circle cx="40" cy="64" r="2" />
        </g>
      )}
    </motion.svg>
  );
}

export function FloatingKetupats() {
  const ketupats = [
    { left: "3%", top: "8%", size: 38, delay: 0, variant: "default" as const },
    { left: "88%", top: "12%", size: 30, delay: 1.2, variant: "small" as const },
    { left: "6%", top: "65%", size: 35, delay: 2.4, variant: "default" as const },
    { left: "92%", top: "55%", size: 28, delay: 1.8, variant: "outline" as const },
    { left: "12%", top: "35%", size: 24, delay: 3.2, variant: "small" as const },
    { left: "85%", top: "82%", size: 32, delay: 2.8, variant: "default" as const },
    { left: "48%", top: "3%", size: 22, delay: 0.6, variant: "small" as const },
    { left: "75%", top: "30%", size: 26, delay: 4, variant: "outline" as const },
  ];

  return (
    <div className="fixed inset-0 pointer-events-none overflow-hidden z-0">
      {ketupats.map((ketupat, index) => (
        <motion.div
          key={index}
          className="absolute"
          style={{ left: ketupat.left, top: ketupat.top }}
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: index * 0.15, duration: 0.8 }}
        >
          <Ketupat size={ketupat.size} delay={ketupat.delay} variant={ketupat.variant} />
        </motion.div>
      ))}
    </div>
  );
}
