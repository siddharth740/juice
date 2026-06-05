"use client";

import { useEffect, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";

interface PreloaderProps {
  onComplete: (images: HTMLImageElement[]) => void;
}

const SCIENCE_PROMPTS = [
  "Initializing Nano Banana synthesis...",
  "Calibrating potassium bio-channels...",
  "Extracting organic golden pigments...",
  "Aligning molecular nutrient clusters...",
  "Stabilizing double-helix banana enzymes...",
  "Synthesizing ionic hydration compounds...",
  "Infusing micro-nutrient potassium-9 matrices...",
  "Optimizing cellular absorption vectors...",
  "Vacuum-sealing smart-alloy cannisters...",
  "Nano-emulsion synthesis finalized.",
];

export default function Preloader({ onComplete }: PreloaderProps) {
  const [progress, setProgress] = useState(0);
  const [promptIndex, setPromptIndex] = useState(0);
  const [isFinished, setIsFinished] = useState(false);

  useEffect(() => {
    const totalFrames = 100;
    const loadedImages: HTMLImageElement[] = [];
    let loadedCount = 0;

    // Fast simulation and asset preload
    const preloadImages = async () => {
      const promises = Array.from({ length: totalFrames }, (_, i) => {
        return new Promise<void>((resolve) => {
          const img = new Image();
          const frameNum = String(i + 1).padStart(3, "0");
          img.src = `assets/ezgif-frame-${frameNum}.jpg`; // path relative to static export
          img.onload = () => {
            loadedCount++;
            const pct = Math.floor((loadedCount / totalFrames) * 100);
            setProgress(pct);
            
            // Periodically cycle prompts
            const currentPromptIdx = Math.min(
              Math.floor(pct / 10),
              SCIENCE_PROMPTS.length - 1
            );
            setPromptIndex(currentPromptIdx);
            
            loadedImages[i] = img;
            resolve();
          };
          img.onerror = () => {
            // Even if an image fails, count it to prevent blocking
            loadedCount++;
            const pct = Math.floor((loadedCount / totalFrames) * 100);
            setProgress(pct);
            resolve();
          };
        });
      });

      await Promise.all(promises);

      // Brief elegant delay at 100% for impact
      setTimeout(() => {
        setIsFinished(true);
        setTimeout(() => {
          onComplete(loadedImages);
        }, 800);
      }, 500);
    };

    preloadImages();
  }, [onComplete]);

  return (
    <AnimatePresence>
      {!isFinished && (
        <motion.div
          initial={{ opacity: 1 }}
          exit={{ opacity: 0, y: -40 }}
          transition={{ duration: 0.8, ease: [0.76, 0, 0.24, 1] }}
          className="fixed inset-0 z-50 flex flex-col items-center justify-center bg-obsidian select-none"
        >
          {/* Subtle neon glowing mesh backdrop */}
          <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[300px] h-[300px] rounded-full bg-neon-yellow/10 blur-[80px]" />
          
          <div className="relative z-10 flex flex-col items-center w-full max-w-md px-8 text-center">
            {/* Holographic Logo / Brand */}
            <motion.div
              initial={{ scale: 0.9, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              transition={{ duration: 0.5 }}
              className="flex items-center gap-2 mb-12"
            >
              <div className="w-8 h-8 rounded-full border border-neon-yellow flex items-center justify-center shadow-neon-glow">
                <span className="text-[10px] font-bold text-neon-yellow">Nß</span>
              </div>
              <span className="text-xl font-extrabold tracking-[0.25em] text-white">
                NANO <span className="text-neon-yellow">BANANA</span>
              </span>
            </motion.div>

            {/* Glowing Molecular Loader */}
            <div className="relative w-full h-[2px] bg-white/5 rounded-full overflow-hidden mb-6">
              <motion.div
                className="absolute left-0 top-0 h-full bg-gradient-to-r from-neon-yellow to-neon-green shadow-neon-glow"
                initial={{ width: "0%" }}
                animate={{ width: `${progress}%` }}
                transition={{ duration: 0.1 }}
              />
            </div>

            {/* Dynamic Diagnostics */}
            <div className="flex justify-between items-center w-full mb-3 text-[11px] font-mono tracking-wider text-white/40 uppercase">
              <span>SYSTEM DIAGNOSTICS</span>
              <span className="text-neon-yellow glow-text-yellow font-bold">{progress}%</span>
            </div>

            {/* Scientific Prompts */}
            <div className="h-6 overflow-hidden">
              <AnimatePresence mode="wait">
                <motion.p
                  key={promptIndex}
                  initial={{ y: 15, opacity: 0 }}
                  animate={{ y: 0, opacity: 1 }}
                  exit={{ y: -15, opacity: 0 }}
                  transition={{ duration: 0.25 }}
                  className="text-xs font-mono tracking-widest text-neon-yellow/70 uppercase"
                >
                  {SCIENCE_PROMPTS[promptIndex]}
                </motion.p>
              </AnimatePresence>
            </div>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
