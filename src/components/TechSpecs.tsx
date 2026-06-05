"use client";

import { motion } from "framer-motion";
import { Atom, Zap, Droplet, ShieldCheck } from "lucide-react";

interface SpecItem {
  icon: React.ReactNode;
  label: string;
  value: string;
  metric: string;
  description: string;
  glowColor: string;
}

const SPECS: SpecItem[] = [
  {
    icon: <Atom className="w-5 h-5 text-neon-yellow" />,
    label: "POTASSIUM MATRIX",
    value: "K-9⁺",
    metric: "Synthesized",
    description: "Bio-engineered nano potassium particles formulated for rapid neural and muscular cellular absorption.",
    glowColor: "group-hover:border-neon-yellow/30 shadow-neon-glow",
  },
  {
    icon: <Zap className="w-5 h-5 text-amber-400" />,
    label: "CELLULAR ENERGY",
    value: "+140",
    metric: "mV Vector",
    description: "Amplifies mitochondria membrane potential, delivering clean bio-energy without high fructose crashes.",
    glowColor: "group-hover:border-amber-400/30 shadow-neon-glow",
  },
  {
    icon: <Droplet className="w-5 h-5 text-neon-cyan" />,
    label: "NANO EMULSION",
    value: "2.4",
    metric: "Nano-meters",
    description: "Ultra-small particle droplets bypass regular digestive latency, triggering instantaneous electrolyte hydration.",
    glowColor: "group-hover:border-neon-cyan/30",
  },
  {
    icon: <ShieldCheck className="w-5 h-5 text-neon-green" />,
    label: "SMART-ALLOY CAN",
    value: "100%",
    metric: "Thermal-Lock",
    description: "Double-walled titanium eco-cannister vacuum seals freshness and blocks thermal degradation.",
    glowColor: "group-hover:border-neon-green/30 shadow-neon-glow-green",
  },
];

export default function TechSpecs() {
  return (
    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 w-full max-w-6xl mx-auto px-6">
      {SPECS.map((spec, idx) => (
        <motion.div
          key={idx}
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.5, delay: idx * 0.1 }}
          className="group scanner-container glass-panel p-6 rounded-2xl transition-all duration-300 hover:-translate-y-2 hover:bg-white/[0.03]"
        >
          {/* Glowing Top Corner Accent */}
          <div className="absolute top-0 right-0 w-24 h-24 bg-white/5 rounded-bl-[100px] pointer-events-none group-hover:bg-neon-yellow/5 transition-colors" />

          {/* Icon Circle */}
          <div className="w-10 h-10 rounded-xl bg-white/5 border border-white/10 flex items-center justify-center mb-6 group-hover:scale-110 transition-transform">
            {spec.icon}
          </div>

          {/* Diagnostic Category */}
          <span className="text-[9px] font-mono tracking-widest text-white/40 block mb-2">
            {spec.label}
          </span>

          {/* Major Stat Metric */}
          <div className="flex items-baseline gap-1.5 mb-4">
            <span className="text-3xl font-extrabold tracking-tight text-white group-hover:text-neon-yellow transition-colors">
              {spec.value}
            </span>
            <span className="text-xs font-semibold text-white/50 lowercase tracking-wide">
              {spec.metric}
            </span>
          </div>

          {/* Explanatory description */}
          <p className="text-[11px] leading-relaxed text-white/60 tracking-wider">
            {spec.description}
          </p>

          {/* Bottom indicator strip */}
          <div className="mt-6 flex justify-between items-center text-[8px] font-mono text-white/20">
            <span>CORE SPECIFICATION</span>
            <span className="group-hover:text-neon-yellow transition-colors">ACTIVE</span>
          </div>
        </motion.div>
      ))}
    </div>
  );
}
