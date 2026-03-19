"use client";

import { motion } from "framer-motion";

interface EnvelopeProps {
  isOpen: boolean;
  onClick: () => void;
}

export function Envelope({ isOpen, onClick }: EnvelopeProps) {
  return (
    <motion.div
      className="relative cursor-pointer"
      onClick={onClick}
      whileHover={{ scale: 1.03, y: -5 }}
      whileTap={{ scale: 0.98 }}
      initial={{ scale: 0.8, opacity: 0, y: 30 }}
      animate={{ scale: 1, opacity: 1, y: 0 }}
      transition={{ duration: 0.8, ease: [0.23, 1, 0.32, 1] }}
    >
      {/* Soft glow behind envelope */}
      <motion.div
        className="absolute inset-0 -inset-x-8 -inset-y-6 rounded-3xl blur-3xl"
        style={{
          background: "radial-gradient(ellipse, oklch(0.55 0.15 145 / 0.25) 0%, transparent 70%)",
        }}
        animate={{
          opacity: [0.4, 0.7, 0.4],
          scale: [1, 1.08, 1]
        }}
        transition={{ duration: 3, repeat: Infinity, ease: "easeInOut" }}
      />

      <svg
        width="300"
        height="220"
        viewBox="0 0 300 220"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        className="drop-shadow-2xl relative z-10"
      >
        {/* Shadow under envelope */}
        <ellipse
          cx="150"
          cy="210"
          rx="100"
          ry="8"
          fill="oklch(0 0 0 / 0.08)"
        />

        {/* Envelope body - back layer */}
        <motion.rect
          x="15"
          y="50"
          width="270"
          height="155"
          rx="12"
          fill="oklch(0.96 0.02 145)"
          stroke="oklch(0.55 0.15 145 / 0.4)"
          strokeWidth="2"
        />

        {/* Envelope inner texture */}
        <rect
          x="25"
          y="60"
          width="250"
          height="135"
          rx="8"
          fill="oklch(0.98 0.01 145)"
        />

        {/* Cute pattern inside */}
        <g opacity="0.15">
          {[...Array(5)].map((_, i) => (
            <circle
              key={i}
              cx={60 + i * 50}
              cy={130}
              r="3"
              fill="oklch(0.55 0.15 145)"
            />
          ))}
        </g>

        {/* Letter inside (visible when closed) */}
        {!isOpen && (
          <motion.g
            initial={{ y: 0 }}
            animate={{ y: [-3, 3, -3] }}
            transition={{ duration: 2.5, repeat: Infinity, ease: "easeInOut" }}
          >
            {/* Letter paper */}
            <rect
              x="55"
              y="65"
              width="190"
              height="125"
              rx="6"
              fill="white"
              stroke="oklch(0.75 0.08 145)"
              strokeWidth="1.5"
            />
            
            {/* Heart decoration on letter */}
            <motion.path
              d="M150 95 C150 82 130 73 130 88 C130 98 150 112 150 112 C150 112 170 98 170 88 C170 73 150 82 150 95"
              fill="oklch(0.65 0.18 10)"
              animate={{ scale: [1, 1.15, 1] }}
              transition={{ duration: 1.2, repeat: Infinity, ease: "easeInOut" }}
              style={{ transformOrigin: "150px 95px" }}
            />
            
            {/* Lines on letter */}
            <g stroke="oklch(0.85 0.03 145)" strokeWidth="2" strokeLinecap="round">
              <line x1="80" y1="130" x2="220" y2="130" />
              <line x1="80" y1="145" x2="190" y2="145" />
              <line x1="80" y1="160" x2="160" y2="160" />
            </g>

            {/* Small decorative hearts */}
            <g fill="oklch(0.75 0.12 10)" opacity="0.6">
              <path d="M85 105 C85 100 78 97 78 102 C78 106 85 111 85 111 C85 111 92 106 92 102 C92 97 85 100 85 105" transform="scale(0.6) translate(85, 90)" />
              <path d="M85 105 C85 100 78 97 78 102 C78 106 85 111 85 111 C85 111 92 106 92 102 C92 97 85 100 85 105" transform="scale(0.6) translate(250, 90)" />
            </g>
          </motion.g>
        )}

        {/* Envelope flap - decorative triangle inside */}
        <motion.path
          d="M20 55 L150 135 L280 55"
          fill="oklch(0.92 0.04 145)"
          initial={{ opacity: 1 }}
          animate={{ 
            opacity: isOpen ? 0 : 1
          }}
          transition={{ duration: 0.4 }}
        />

        {/* Envelope main flap */}
        <motion.g
          style={{ transformOrigin: "150px 50px" }}
          initial={{ rotateX: 0 }}
          animate={{ 
            rotateX: isOpen ? -180 : 0,
          }}
          transition={{ duration: 0.9, ease: [0.23, 1, 0.32, 1] }}
        >
          <path
            d="M15 50 L150 145 L285 50 L15 50"
            fill="oklch(0.94 0.03 145)"
            stroke="oklch(0.55 0.15 145 / 0.4)"
            strokeWidth="2"
          />
          
          {/* Flap inner shadow */}
          <path
            d="M30 55 L150 130 L270 55"
            fill="oklch(0.90 0.04 145)"
          />
        </motion.g>

        {/* Heart wax seal */}
        {!isOpen && (
          <motion.g
            initial={{ scale: 0 }}
            animate={{ scale: 1 }}
            transition={{ delay: 0.3, duration: 0.5, type: "spring" }}
          >
            {/* Seal base */}
            <motion.circle
              cx="150"
              cy="100"
              r="22"
              fill="oklch(0.55 0.15 145)"
              animate={{ scale: [1, 1.05, 1] }}
              transition={{ duration: 2, repeat: Infinity, ease: "easeInOut" }}
            />
            <circle
              cx="150"
              cy="100"
              r="18"
              fill="oklch(0.50 0.16 145)"
            />
            {/* Heart on seal */}
            <path
              d="M150 93 C150 87 143 84 143 90 C143 95 150 102 150 102 C150 102 157 95 157 90 C157 84 150 87 150 93"
              fill="oklch(0.95 0.02 145)"
            />
          </motion.g>
        )}

        {/* Decorative ketupat patterns on corners */}
        <g opacity="0.3">
          <path d="M35 180 L50 165 L65 180 L50 195 Z" fill="oklch(0.55 0.15 145)" />
          <path d="M235 180 L250 165 L265 180 L250 195 Z" fill="oklch(0.55 0.15 145)" />
        </g>

        {/* Small stars decoration */}
        <g fill="oklch(0.85 0.08 85)" opacity="0.5">
          <path d="M45 70 L47 74 L51 75 L48 78 L49 82 L45 80 L41 82 L42 78 L39 75 L43 74 Z" transform="scale(0.7)" />
          <path d="M45 70 L47 74 L51 75 L48 78 L49 82 L45 80 L41 82 L42 78 L39 75 L43 74 Z" transform="scale(0.7) translate(320, 0)" />
        </g>
      </svg>

      {/* Floating hearts around envelope */}
      {!isOpen && (
        <>
          <motion.div
            className="absolute -top-2 -left-4"
            animate={{ y: [-5, 5, -5], x: [-2, 2, -2], rotate: [-10, 10, -10] }}
            transition={{ duration: 4, repeat: Infinity, ease: "easeInOut" }}
          >
            <SmallHeart className="w-5 h-5 text-primary/40" />
          </motion.div>
          <motion.div
            className="absolute -top-4 -right-2"
            animate={{ y: [5, -5, 5], x: [2, -2, 2], rotate: [10, -10, 10] }}
            transition={{ duration: 3.5, repeat: Infinity, ease: "easeInOut", delay: 0.5 }}
          >
            <SmallHeart className="w-4 h-4 text-accent/50" />
          </motion.div>
          <motion.div
            className="absolute -bottom-2 right-6"
            animate={{ y: [-3, 3, -3], rotate: [-5, 5, -5] }}
            transition={{ duration: 3, repeat: Infinity, ease: "easeInOut", delay: 1 }}
          >
            <SmallHeart className="w-3 h-3 text-primary/30" />
          </motion.div>
        </>
      )}
    </motion.div>
  );
}

function SmallHeart({ className }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="currentColor"
      className={className}
    >
      <path d="M12 21.35l-1.45-1.32C5.4 15.36 2 12.28 2 8.5 2 5.42 4.42 3 7.5 3c1.74 0 3.41.81 4.5 2.09C13.09 3.81 14.76 3 16.5 3 19.58 3 22 5.42 22 8.5c0 3.78-3.4 6.86-8.55 11.54L12 21.35z" />
    </svg>
  );
}
