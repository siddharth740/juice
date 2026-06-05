"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { ShoppingBag, Percent, Shield, Heart } from "lucide-react";

interface Flavor {
  id: string;
  name: string;
  tagline: string;
  colorClass: string;
  bgGlow: string;
  potassium: string;
  bioavailability: string;
  energy: string;
  ingredients: string[];
  description: string;
}

const FLAVORS: Flavor[] = [
  {
    id: "gold",
    name: "ORIGINAL GOLD",
    tagline: "Pure Potassium Elixir",
    colorClass: "text-neon-yellow border-neon-yellow/30 bg-neon-yellow/5",
    bgGlow: "rgba(234, 179, 8, 0.1)",
    potassium: "1400 mg",
    bioavailability: "98.7%",
    energy: "+140 mV",
    ingredients: ["Synthesized Banana Nectar", "Ionic Potassium-9", "Electrolytic Marine Minerals"],
    description: "The core master formula. Smooth, rich, and velvet natural banana nectar supercharged with active ionic potassium ions for rapid cellular recovery and atomic hydration.",
  },
  {
    id: "matcha",
    name: "MATCHA ION",
    tagline: "Cognitive Focus Emulsion",
    colorClass: "text-neon-green border-neon-green/30 bg-neon-green/5",
    bgGlow: "rgba(34, 197, 94, 0.1)",
    potassium: "1250 mg",
    bioavailability: "96.5%",
    energy: "+125 mV",
    ingredients: ["Ceremonial Matcha Micro-crystals", "L-Theanine Peptides", "Organic Banana Emulsion"],
    description: "Infused with ceremonial green tea stone-ground micro-particles. Delivers sustained calm focus, sharp mental acuity, and cell-membrane energy potential without jittery spikes.",
  },
  {
    id: "cocoa",
    name: "COSMIC COCOA",
    tagline: "Neurotransmitting Dopamine Synergy",
    colorClass: "text-amber-500 border-amber-500/30 bg-amber-500/5",
    bgGlow: "rgba(245, 158, 11, 0.1)",
    potassium: "1350 mg",
    bioavailability: "97.2%",
    energy: "+135 mV",
    ingredients: ["Bio-enhanced Dark Raw Cocoa", "Natural Magnesium Complex", "Peptide Banana Extract"],
    description: "Rich, velvety organic cocoa molecules synergized with high-potency magnesium compounds. Formulated to spark serotonin and dopamine production while strengthening bio-resilience.",
  },
];

interface FlavorSelectorProps {
  onAddToCart: (flavorName: string) => void;
}

export default function FlavorSelector({ onAddToCart }: FlavorSelectorProps) {
  const [activeTab, setActiveTab] = useState<number>(0);
  const activeFlavor = FLAVORS[activeTab];

  return (
    <div className="w-full max-w-5xl mx-auto px-6 grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
      {/* Flavor Selection Tabs (Left Column) */}
      <div className="lg:col-span-4 flex flex-col gap-4 w-full">
        <span className="text-[10px] font-mono tracking-widest text-white/40 uppercase">
          CHOOSE FLAVOR SYNTHESIS
        </span>
        {FLAVORS.map((flavor, idx) => (
          <button
            key={flavor.id}
            onClick={() => setActiveTab(idx)}
            className={`w-full text-left p-5 rounded-2xl border transition-all duration-300 relative overflow-hidden ${
              activeTab === idx
                ? "border-neon-yellow bg-white/5 shadow-neon-glow"
                : "border-white/5 bg-transparent hover:border-white/10 hover:bg-white/[0.01]"
            }`}
          >
            {/* Active visual highlight bar */}
            {activeTab === idx && (
              <motion.div
                layoutId="flavorActiveIndicator"
                className="absolute left-0 top-0 bottom-0 w-[4px] bg-neon-yellow"
              />
            )}
            <span className="text-xs font-mono text-white/40 block mb-1">
              FORMULA 0{idx + 1}
            </span>
            <span className={`text-base font-black tracking-wider block ${activeTab === idx ? "text-neon-yellow" : "text-white"}`}>
              {flavor.name}
            </span>
            <span className="text-[11px] text-white/50 block font-light tracking-wide mt-1">
              {flavor.tagline}
            </span>
          </button>
        ))}
      </div>

      {/* Flavor Details panel (Right Column) */}
      <div className="lg:col-span-8 w-full glass-panel rounded-3xl p-6 md:p-8 relative overflow-hidden">
        {/* Dynamic backdrop glow that shifts color depending on flavor */}
        <div
          className="absolute inset-0 transition-all duration-500 pointer-events-none opacity-20"
          style={{
            background: `radial-gradient(circle at 70% 30%, ${activeFlavor.bgGlow} 0%, transparent 60%)`,
          }}
        />

        <AnimatePresence mode="wait">
          <motion.div
            key={activeFlavor.id}
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: -20 }}
            transition={{ duration: 0.3 }}
            className="relative z-10 flex flex-col gap-6"
          >
            {/* Header */}
            <div>
              <span className="text-[10px] font-mono tracking-widest text-neon-yellow uppercase block mb-1">
                {activeFlavor.tagline}
              </span>
              <h3 className="text-2xl md:text-3xl font-black tracking-wider text-white">
                {activeFlavor.name}
              </h3>
            </div>

            {/* Description */}
            <p className="text-xs md:text-sm text-white/70 leading-relaxed tracking-wider">
              {activeFlavor.description}
            </p>

            {/* Bio-Diagnostics stats */}
            <div className="grid grid-cols-3 gap-4 border-y border-white/5 py-6">
              <div className="text-center md:text-left">
                <div className="flex justify-center md:justify-start items-center gap-1.5 text-[9px] font-mono tracking-wider text-white/40 mb-1">
                  <Shield className="w-3 h-3 text-neon-yellow" />
                  <span>POTASSIUM</span>
                </div>
                <span className="text-lg md:text-xl font-extrabold text-white">
                  {activeFlavor.potassium}
                </span>
              </div>
              <div className="text-center md:text-left">
                <div className="flex justify-center md:justify-start items-center gap-1.5 text-[9px] font-mono tracking-wider text-white/40 mb-1">
                  <Percent className="w-3 h-3 text-neon-green" />
                  <span>BIO-ABSORPTION</span>
                </div>
                <span className="text-lg md:text-xl font-extrabold text-neon-green">
                  {activeFlavor.bioavailability}
                </span>
              </div>
              <div className="text-center md:text-left">
                <div className="flex justify-center md:justify-start items-center gap-1.5 text-[9px] font-mono tracking-wider text-white/40 mb-1">
                  <Heart className="w-3 h-3 text-amber-500" />
                  <span>POTENTIAL</span>
                </div>
                <span className="text-lg md:text-xl font-extrabold text-white">
                  {activeFlavor.energy}
                </span>
              </div>
            </div>

            {/* Active Synthesis Ingredients */}
            <div>
              <span className="text-[9px] font-mono tracking-widest text-white/40 block mb-3 uppercase">
                ACTIVE SYNTHESIS CARRIERS:
              </span>
              <ul className="flex flex-wrap gap-2.5">
                {activeFlavor.ingredients.map((ing, i) => (
                  <li
                    key={i}
                    className="text-[10px] font-mono tracking-wider px-3.5 py-1.5 rounded-full bg-white/5 border border-white/10 text-white/80"
                  >
                    • {ing}
                  </li>
                ))}
              </ul>
            </div>

            {/* E-Commerce Pre-Order Button */}
            <div className="mt-4 flex items-center justify-between gap-6 flex-wrap">
              <div className="flex flex-col">
                <span className="text-[9px] font-mono text-white/40 uppercase">INVESTMENT / UNIT PACK (6 CANNISTERS)</span>
                <span className="text-2xl font-black text-white">$45.00</span>
              </div>
              <button
                onClick={() => onAddToCart(activeFlavor.name)}
                className="flex items-center justify-center gap-2.5 px-8 py-4 rounded-full bg-white hover:bg-neon-yellow text-black font-extrabold text-xs tracking-widest uppercase transition-all duration-300 hover:scale-105 shadow-neon-glow"
              >
                <ShoppingBag className="w-4 h-4" />
                <span>PRE-ORDER FORMULA</span>
              </button>
            </div>
          </motion.div>
        </AnimatePresence>
      </div>
    </div>
  );
}
