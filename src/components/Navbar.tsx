"use client";

import { useState } from "react";
import { ShoppingBag, Radio } from "lucide-react";
import { motion } from "framer-motion";

interface NavbarProps {
  cartCount: number;
  onCartClick: () => void;
}

export default function Navbar({ cartCount, onCartClick }: NavbarProps) {
  const [audioActive, setAudioActive] = useState(false);

  return (
    <motion.header
      initial={{ y: -50, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
      className="fixed top-0 left-0 w-full z-40 px-6 py-4 md:px-12 flex justify-between items-center"
    >
      {/* Floating blur container */}
      <div className="absolute inset-0 bg-obsidian/45 backdrop-blur-md border-b border-white/5 pointer-events-none" />

      <div className="relative flex items-center gap-2 select-none">
        <div className="w-8 h-8 rounded-full border border-neon-yellow flex items-center justify-center shadow-neon-glow">
          <span className="text-[10px] font-bold text-neon-yellow">Nß</span>
        </div>
        <span className="text-sm font-extrabold tracking-[0.3em] text-white">
          NANO <span className="text-neon-yellow">BANANA</span>
        </span>
      </div>

      {/* Desktop Navigation Links */}
      <nav className="hidden md:flex items-center gap-8 relative">
        {["Overview", "Bio-Synthesis", "Flavor Matrix", "Pre-Order"].map((item, idx) => (
          <a
            key={idx}
            href={`#${item.toLowerCase().replace(" ", "-")}`}
            className="text-[11px] font-medium tracking-widest text-white/60 hover:text-white uppercase transition-colors relative group py-2"
          >
            {item}
            <span className="absolute bottom-0 left-0 w-0 h-[1px] bg-neon-yellow transition-all duration-300 group-hover:w-full" />
          </a>
        ))}
      </nav>

      {/* Interactive controls */}
      <div className="relative flex items-center gap-4">
        {/* Sound toggle button */}
        <button
          onClick={() => setAudioActive(!audioActive)}
          className="flex items-center gap-2 px-3 py-1.5 rounded-full border border-white/10 hover:border-neon-yellow/30 bg-white/5 transition-all"
        >
          {audioActive ? (
            <div className="flex gap-[2px] items-center h-2.5 w-4 justify-center">
              <span className="w-[2px] bg-neon-yellow animate-scanner-line h-full" style={{ animationDuration: '0.6s' }} />
              <span className="w-[2px] bg-neon-yellow animate-scanner-line h-[60%]" style={{ animationDuration: '0.8s', animationDelay: '0.1s' }} />
              <span className="w-[2px] bg-neon-yellow animate-scanner-line h-[80%]" style={{ animationDuration: '0.7s', animationDelay: '0.2s' }} />
            </div>
          ) : (
            <Radio className="w-3 h-3 text-white/50" />
          )}
          <span className="text-[9px] font-mono tracking-widest text-white/60 uppercase">
            {audioActive ? "AUDIO: ON" : "AUDIO: OFF"}
          </span>
        </button>

        {/* E-commerce cart pill */}
        <button
          onClick={onCartClick}
          className="relative flex items-center gap-2 px-4 py-1.5 rounded-full bg-white text-black font-semibold tracking-wider hover:bg-neon-yellow transition-all hover:scale-105 shadow-neon-glow"
        >
          <ShoppingBag className="w-3.5 h-3.5" />
          <span className="text-[10px] tracking-widest uppercase">ACQUIRE</span>
          {cartCount > 0 && (
            <motion.span
              key={cartCount}
              initial={{ scale: 0.6 }}
              animate={{ scale: 1 }}
              className="absolute -top-1.5 -right-1.5 bg-neon-green text-white font-mono text-[9px] font-extrabold w-4 h-4 rounded-full flex items-center justify-center shadow-neon-glow-green border border-obsidian"
            >
              {cartCount}
            </motion.span>
          )}
        </button>
      </div>
    </motion.header>
  );
}
