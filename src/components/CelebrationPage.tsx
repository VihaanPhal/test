"use client";

import { useEffect, useRef } from "react";
import { motion } from "framer-motion";
import confetti from "canvas-confetti";

export default function CelebrationPage() {
  const hasRun = useRef(false);

  useEffect(() => {
    if (hasRun.current) return;
    hasRun.current = true;

    // Play celebration sound if available
    try {
      const audio = new Audio("/audio/celebration.mp3");
      audio.volume = 0.5;
      audio.play().catch(() => {});
    } catch {}

    // Initial burst
    const burst = () => {
      confetti({
        particleCount: 100,
        spread: 70,
        origin: { y: 0.6 },
        colors: ["#ec4899", "#f43f5e", "#a855f7", "#6366f1", "#f97316", "#eab308"],
      });
    };

    // Side cannons
    const sides = () => {
      confetti({
        particleCount: 50,
        angle: 60,
        spread: 55,
        origin: { x: 0, y: 0.65 },
        colors: ["#ec4899", "#f43f5e", "#a855f7"],
      });
      confetti({
        particleCount: 50,
        angle: 120,
        spread: 55,
        origin: { x: 1, y: 0.65 },
        colors: ["#ec4899", "#f43f5e", "#a855f7"],
      });
    };

    // Fire confetti in sequence
    burst();
    setTimeout(sides, 300);
    setTimeout(burst, 600);
    setTimeout(sides, 1000);
    setTimeout(burst, 1500);

    // Continuous gentle confetti for 5 seconds
    const interval = setInterval(() => {
      confetti({
        particleCount: 5,
        spread: 100,
        origin: { x: Math.random(), y: -0.1 },
        colors: ["#ec4899", "#f43f5e", "#a855f7", "#f97316"],
        ticks: 200,
        gravity: 0.6,
      });
    }, 100);

    setTimeout(() => clearInterval(interval), 5000);
  }, []);

  // Falling hearts
  const hearts = Array.from({ length: 20 }, (_, i) => ({
    id: i,
    emoji: ["❤️", "💖", "💕", "💗", "🩷"][i % 5],
    left: Math.random() * 100,
    delay: Math.random() * 3,
    duration: 3 + Math.random() * 4,
    size: 16 + Math.random() * 24,
  }));

  return (
    <motion.div
      className="min-h-screen flex flex-col items-center justify-center relative px-6 overflow-hidden"
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      transition={{ duration: 0.5 }}
    >
      <div className="fixed inset-0 bg-gradient-to-b from-pink-950/10 via-black to-purple-950/10 -z-10" />

      {/* Falling hearts */}
      {hearts.map((heart) => (
        <span
          key={heart.id}
          className="float-emoji absolute"
          style={{
            left: `${heart.left}%`,
            fontSize: `${heart.size}px`,
            animationDuration: `${heart.duration}s`,
            animationDelay: `${heart.delay}s`,
          }}
        >
          {heart.emoji}
        </span>
      ))}

      {/* Main content */}
      <motion.div
        className="text-center z-10"
        initial={{ scale: 0, opacity: 0 }}
        animate={{ scale: 1, opacity: 1 }}
        transition={{ delay: 0.3, duration: 0.8, type: "spring", stiffness: 200 }}
      >
        <motion.span
          className="text-7xl block mb-6"
          animate={{
            scale: [1, 1.2, 1],
            rotate: [0, 10, -10, 0],
          }}
          transition={{ repeat: Infinity, duration: 2 }}
        >
          🎉
        </motion.span>

        <motion.h1
          className="text-4xl sm:text-6xl font-bold bg-gradient-to-r from-pink-400 via-rose-300 to-purple-400 bg-clip-text text-transparent mb-4"
          initial={{ y: 20, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          transition={{ delay: 0.6, duration: 0.8 }}
        >
          YAY!!! 🥳
        </motion.h1>

        <motion.p
          className="text-xl sm:text-2xl text-zinc-300 font-light mb-2"
          initial={{ y: 20, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          transition={{ delay: 1, duration: 0.8 }}
        >
          I knew you&apos;d say yes!
        </motion.p>

        <motion.p
          className="text-lg text-zinc-500 font-light mt-4 max-w-md mx-auto"
          initial={{ y: 20, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          transition={{ delay: 1.5, duration: 0.8 }}
        >
          You just made me the happiest person alive.
          <br />
          I promise to make every moment count. 💝
        </motion.p>

        <motion.div
          className="mt-10 flex justify-center gap-4 text-4xl"
          initial={{ y: 20, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          transition={{ delay: 2, duration: 0.8 }}
        >
          <motion.span
            animate={{ y: [0, -10, 0] }}
            transition={{ repeat: Infinity, duration: 1.5, delay: 0 }}
          >
            💖
          </motion.span>
          <motion.span
            animate={{ y: [0, -10, 0] }}
            transition={{ repeat: Infinity, duration: 1.5, delay: 0.3 }}
          >
            🌹
          </motion.span>
          <motion.span
            animate={{ y: [0, -10, 0] }}
            transition={{ repeat: Infinity, duration: 1.5, delay: 0.6 }}
          >
            💕
          </motion.span>
          <motion.span
            animate={{ y: [0, -10, 0] }}
            transition={{ repeat: Infinity, duration: 1.5, delay: 0.9 }}
          >
            ✨
          </motion.span>
          <motion.span
            animate={{ y: [0, -10, 0] }}
            transition={{ repeat: Infinity, duration: 1.5, delay: 1.2 }}
          >
            🦋
          </motion.span>
        </motion.div>

        <motion.p
          className="mt-12 text-zinc-600 text-sm"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 3, duration: 1 }}
        >
          Happy Valentine&apos;s Day, Sameera ❤️
        </motion.p>
      </motion.div>
    </motion.div>
  );
}
