"use client";

import { useState, useRef, useCallback } from "react";
import { motion } from "framer-motion";

interface ValentinePageProps {
  onYes: () => void;
}

const NO_TEXTS = [
  "No",
  "Are you sure? 🥺",
  "Really?? 😢",
  "Think again! 💔",
  "Please? 🥹",
  "Don't do this 😭",
  "I'll be sad... 😞",
  "Last chance! 💗",
  "Pretty please? 🙏",
  "You know you want to! 💕",
];

export default function ValentinePage({ onYes }: ValentinePageProps) {
  const [noCount, setNoCount] = useState(0);
  const [noPos, setNoPos] = useState({ x: 0, y: 0 });
  const [hasMoved, setHasMoved] = useState(false);
  const containerRef = useRef<HTMLDivElement>(null);
  const yesScale = 1 + noCount * 0.18;

  const moveNoButton = useCallback(() => {
    if (!containerRef.current) return;
    const rect = containerRef.current.getBoundingClientRect();
    const padding = 100;
    const maxX = rect.width - padding;
    const maxY = rect.height - padding;
    const newX = padding + Math.random() * (maxX - padding);
    const newY = padding + Math.random() * (maxY - padding);
    setNoPos({ x: newX - rect.width / 2, y: newY - rect.height / 2 });
    setHasMoved(true);
    setNoCount((c) => Math.min(c + 1, NO_TEXTS.length - 1));
  }, []);

  const handleNoInteraction = useCallback(
    (e: React.MouseEvent | React.TouchEvent) => {
      e.preventDefault();
      moveNoButton();
    },
    [moveNoButton]
  );

  const handleNoHover = useCallback(() => {
    moveNoButton();
  }, [moveNoButton]);

  // Orbiting hearts
  const orbitHearts = [
    { emoji: "💗", delay: 0, radius: 100, duration: 6 },
    { emoji: "💕", delay: 1.5, radius: 100, duration: 6 },
    { emoji: "💖", delay: 3, radius: 100, duration: 6 },
    { emoji: "💓", delay: 4.5, radius: 100, duration: 6 },
  ];

  return (
    <motion.div
      ref={containerRef}
      className="min-h-screen flex flex-col items-center justify-center relative px-6 overflow-hidden"
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      transition={{ duration: 1 }}
    >
      {/* Multi-layer animated gradient background */}
      <div className="fixed inset-0 bg-black -z-20" />
      <div className="fixed inset-0 -z-10 animate-bg-shift opacity-30">
        <div className="absolute inset-0 bg-gradient-to-tr from-pink-950/50 via-transparent to-purple-950/50" />
        <div className="absolute inset-0 bg-gradient-to-bl from-rose-950/40 via-transparent to-fuchsia-950/40" />
      </div>

      {/* Radial spotlight glows */}
      <div className="absolute top-[35%] left-1/2 -translate-x-1/2 -translate-y-1/2 w-[500px] h-[500px] rounded-full bg-pink-500/[0.07] blur-[120px] animate-pulse-slow pointer-events-none" />
      <div className="absolute top-[35%] left-1/2 -translate-x-1/2 -translate-y-1/2 w-[280px] h-[280px] rounded-full bg-rose-400/[0.06] blur-[80px] animate-pulse-slow pointer-events-none" />

      {/* Corner decorative emojis */}
      <motion.div
        className="absolute top-8 left-8 text-4xl select-none"
        animate={{ rotate: [0, 10, -10, 0], scale: [1, 1.1, 1] }}
        transition={{ repeat: Infinity, duration: 3 }}
      >
        💝
      </motion.div>
      <motion.div
        className="absolute top-10 right-10 text-3xl select-none"
        animate={{ rotate: [0, -10, 10, 0], y: [0, -5, 0] }}
        transition={{ repeat: Infinity, duration: 4 }}
      >
        🌹
      </motion.div>
      <motion.div
        className="absolute bottom-20 left-10 text-3xl select-none"
        animate={{ y: [0, -10, 0], opacity: [0.7, 1, 0.7] }}
        transition={{ repeat: Infinity, duration: 2.5 }}
      >
        💫
      </motion.div>
      <motion.div
        className="absolute bottom-24 right-8 text-4xl select-none"
        animate={{ scale: [1, 1.2, 1] }}
        transition={{ repeat: Infinity, duration: 2 }}
      >
        🦋
      </motion.div>

      {/* Main question area */}
      <motion.div
        className="text-center mb-14 relative"
        initial={{ opacity: 0, y: 40 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.3, duration: 1.2, ease: "easeOut" }}
      >
        {/* Central heart with orbiting hearts and pulsing rings */}
        <div className="relative inline-block mb-8">
          {/* The main heart — heartbeat animation */}
          <motion.span
            className="text-7xl sm:text-8xl block relative z-10 select-none"
            animate={{
              scale: [1, 1.18, 1, 1.18, 1],
            }}
            transition={{
              repeat: Infinity,
              duration: 1.2,
              ease: "easeInOut",
            }}
          >
            💖
          </motion.span>

          {/* Expanding ring pulses */}
          <motion.div
            className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-20 h-20 rounded-full border border-pink-500/25"
            animate={{ scale: [1, 2.8], opacity: [0.7, 0] }}
            transition={{ repeat: Infinity, duration: 2, ease: "easeOut" }}
          />
          <motion.div
            className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-20 h-20 rounded-full border border-rose-400/20"
            animate={{ scale: [1, 2.8], opacity: [0.6, 0] }}
            transition={{ repeat: Infinity, duration: 2, ease: "easeOut", delay: 0.7 }}
          />
          <motion.div
            className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-20 h-20 rounded-full border border-purple-400/15"
            animate={{ scale: [1, 2.8], opacity: [0.5, 0] }}
            transition={{ repeat: Infinity, duration: 2, ease: "easeOut", delay: 1.4 }}
          />

          {/* Orbiting mini hearts */}
          {orbitHearts.map((heart, i) => (
            <motion.span
              key={i}
              className="absolute top-1/2 left-1/2 text-lg select-none pointer-events-none"
              style={{ marginLeft: -10, marginTop: -10 }}
              animate={{
                x: [
                  Math.cos(0) * heart.radius,
                  Math.cos(Math.PI / 2) * heart.radius,
                  Math.cos(Math.PI) * heart.radius,
                  Math.cos((3 * Math.PI) / 2) * heart.radius,
                  Math.cos(2 * Math.PI) * heart.radius,
                ],
                y: [
                  Math.sin(0) * heart.radius,
                  Math.sin(Math.PI / 2) * heart.radius,
                  Math.sin(Math.PI) * heart.radius,
                  Math.sin((3 * Math.PI) / 2) * heart.radius,
                  Math.sin(2 * Math.PI) * heart.radius,
                ],
                opacity: [0.3, 0.7, 0.3, 0.7, 0.3],
              }}
              transition={{
                repeat: Infinity,
                duration: heart.duration,
                delay: heart.delay,
                ease: "linear",
              }}
            >
              {heart.emoji}
            </motion.span>
          ))}
        </div>

        {/* "Will you be my" */}
        <motion.h1
          className="text-4xl sm:text-6xl font-extralight text-white tracking-tight"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.6, duration: 1 }}
        >
          Will you be my
        </motion.h1>

        {/* "Valentine?" with shimmer effect */}
        <motion.h1
          className="text-5xl sm:text-7xl font-bold mt-3 shimmer-text select-none"
          initial={{ opacity: 0, y: 20, scale: 0.9 }}
          animate={{ opacity: 1, y: 0, scale: 1 }}
          transition={{ delay: 0.9, duration: 1, type: "spring", stiffness: 100 }}
        >
          Valentine?
        </motion.h1>

        {/* Playful subtitle */}
        <motion.p
          className="mt-5 text-zinc-500 text-sm sm:text-base tracking-wide font-light"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 1.6, duration: 1 }}
        >
          I already know the answer, but just checking... 😏
        </motion.p>
      </motion.div>

      {/* Buttons */}
      <motion.div
        className="relative w-full max-w-sm flex flex-col items-center gap-5"
        initial={{ opacity: 0, y: 30 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 1.2, duration: 0.8 }}
      >
        {/* Yes Button */}
        <motion.button
          onClick={onYes}
          className="yes-button relative px-14 py-5 rounded-full bg-gradient-to-r from-pink-500 via-rose-500 to-pink-600 text-white font-bold text-xl tracking-wide overflow-hidden cursor-pointer"
          animate={{ scale: yesScale }}
          whileHover={{ scale: yesScale * 1.08 }}
          whileTap={{ scale: yesScale * 0.95 }}
          transition={{ type: "spring", stiffness: 300 }}
        >
          <span className="absolute inset-0 shimmer-overlay" />
          <span className="relative z-10 flex items-center gap-2">
            Yes! ❤️
          </span>
        </motion.button>

        {/* No Button */}
        <motion.button
          className="px-6 py-2 rounded-full bg-zinc-900 border border-zinc-800 text-zinc-500 text-sm hover:border-zinc-700 transition-all duration-200 cursor-pointer"
          animate={
            hasMoved
              ? {
                  x: noPos.x,
                  y: noPos.y,
                  scale: Math.max(0.4, 1 - noCount * 0.08),
                  opacity: Math.max(0.2, 1 - noCount * 0.1),
                }
              : {}
          }
          transition={{ type: "spring", stiffness: 500, damping: 25 }}
          onMouseEnter={handleNoHover}
          onTouchStart={handleNoInteraction}
          onClick={handleNoInteraction}
        >
          {NO_TEXTS[noCount]}
        </motion.button>
      </motion.div>

      {/* Encouragement text */}
      {noCount >= 3 && (
        <motion.p
          className="mt-10 text-zinc-500 text-sm text-center max-w-xs"
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
        >
          {noCount >= 7
            ? "The No button is literally running away... it's a sign 😏"
            : noCount >= 5
            ? "That button really doesn't want to be clicked! 💕"
            : "Hmm, that button seems hard to reach... 🤔"}
        </motion.p>
      )}
    </motion.div>
  );
}
