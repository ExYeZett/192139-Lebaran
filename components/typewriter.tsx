"use client";

import { motion } from "framer-motion";
import { useEffect, useState, useRef, useCallback } from "react";

interface TypewriterProps {
  text: string;
  speed?: number;
  onComplete?: () => void;
  className?: string;
}

export function Typewriter({ text, speed = 30, onComplete, className = "" }: TypewriterProps) {
  const [displayedText, setDisplayedText] = useState("");
  const [currentIndex, setCurrentIndex] = useState(0);
  const [isComplete, setIsComplete] = useState(false);
  const containerRef = useRef<HTMLDivElement>(null);
  const hasCompletedRef = useRef(false);

  // Auto-scroll to keep the latest text visible
  useEffect(() => {
    if (containerRef.current) {
      const container = containerRef.current;
      const scrollParent = container.closest('.overflow-y-auto');
      if (scrollParent) {
        scrollParent.scrollTop = scrollParent.scrollHeight;
      }
    }
  }, [displayedText]);

  const handleComplete = useCallback(() => {
    if (!hasCompletedRef.current) {
      hasCompletedRef.current = true;
      setIsComplete(true);
      onComplete?.();
    }
  }, [onComplete]);

  useEffect(() => {
    if (currentIndex < text.length) {
      // Variable speed for more natural typing
      let delay = speed;
      const currentChar = text[currentIndex];
      
      // Pause longer at punctuation for natural rhythm
      if (['.', '!', '?'].includes(currentChar)) {
        delay = speed * 8;
      } else if ([',', ':'].includes(currentChar)) {
        delay = speed * 4;
      } else if (currentChar === '\n') {
        delay = speed * 6;
      }

      const timer = setTimeout(() => {
        setDisplayedText((prev) => prev + text[currentIndex]);
        setCurrentIndex((prev) => prev + 1);
      }, delay);

      return () => clearTimeout(timer);
    } else if (!isComplete) {
      handleComplete();
    }
  }, [currentIndex, text, speed, isComplete, handleComplete]);

  // Split text into paragraphs
  const paragraphs = displayedText.split("\n\n");

  return (
    <motion.div
      ref={containerRef}
      className={className}
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      transition={{ duration: 0.6 }}
    >
      {paragraphs.map((paragraph, index) => (
        <motion.p 
          key={index} 
          className="mb-5 last:mb-0 leading-relaxed"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.3 }}
        >
          {paragraph.split('\n').map((line, lineIndex) => (
            <span key={lineIndex}>
              {line}
              {lineIndex < paragraph.split('\n').length - 1 && <br />}
            </span>
          ))}
          {index === paragraphs.length - 1 && currentIndex < text.length && (
            <motion.span
              className="inline-block w-0.5 h-5 bg-primary/70 ml-1 align-middle rounded-full"
              animate={{ opacity: [1, 0.3, 1] }}
              transition={{ duration: 0.6, repeat: Infinity, ease: "easeInOut" }}
            />
          )}
        </motion.p>
      ))}
    </motion.div>
  );
}
