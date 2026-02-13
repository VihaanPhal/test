"use client";

import { useState, useRef, useCallback, useEffect } from "react";
import { AnimatePresence } from "framer-motion";
import FloatingEmojis from "@/components/FloatingEmojis";
import ValentinePage from "@/components/ValentinePage";
import CelebrationPage from "@/components/CelebrationPage";

type Stage = "valentine" | "celebration";

export default function Home() {
  const [stage, setStage] = useState<Stage>("valentine");
  const musicRef = useRef<HTMLAudioElement | null>(null);
  const musicStarted = useRef(false);

  const startMusic = useCallback(() => {
    if (musicStarted.current) return;
    musicStarted.current = true;
    try {
      const audio = new Audio("/audio/background.mp3");
      audio.loop = true;
      audio.volume = 0.3;
      audio.play().catch(() => {});
      musicRef.current = audio;
    } catch {}
  }, []);

  // Start music on first user interaction
  useEffect(() => {
    const handler = () => startMusic();
    window.addEventListener("click", handler, { once: true });
    window.addEventListener("touchstart", handler, { once: true });
    return () => {
      window.removeEventListener("click", handler);
      window.removeEventListener("touchstart", handler);
    };
  }, [startMusic]);

  const handleYes = useCallback(() => {
    if (musicRef.current) {
      musicRef.current.pause();
      musicRef.current = null;
    }
    setStage("celebration");
  }, []);

  return (
    <main className="min-h-screen bg-black relative">
      <FloatingEmojis count={stage === "celebration" ? 25 : 12} />

      <AnimatePresence mode="wait">
        {stage === "valentine" && (
          <ValentinePage key="valentine" onYes={handleYes} />
        )}
        {stage === "celebration" && (
          <CelebrationPage key="celebration" />
        )}
      </AnimatePresence>
    </main>
  );
}
