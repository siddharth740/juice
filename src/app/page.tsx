"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { ArrowDown, Info, ShoppingBag, ShieldCheck, HelpCircle } from "lucide-react";

import { useScrollProgress } from "@/hooks/useScrollProgress";
import Preloader from "@/components/Preloader";
import ScrollyCanvas from "@/components/ScrollyCanvas";
import Navbar from "@/components/Navbar";
import TechSpecs from "@/components/TechSpecs";
import FlavorSelector from "@/components/FlavorSelector";
import CheckoutDrawer from "@/components/CheckoutDrawer";

interface CartItem {
  id: string;
  name: string;
  price: number;
  quantity: number;
}

export default function Home() {
  const [loadedImages, setLoadedImages] = useState<HTMLImageElement[]>([]);
  const [cart, setCart] = useState<CartItem[]>([]);
  const [isCartOpen, setIsCartOpen] = useState(false);
  const [isLoaded, setIsLoaded] = useState(false);

  // Custom hook to calculate scroll ratio (0.0 to 1.0)
  const scrollProgress = useScrollProgress();

  const handlePreloadComplete = (images: HTMLImageElement[]) => {
    setLoadedImages(images);
    setIsLoaded(true);
  };

  const handleAddToCart = (flavorName: string) => {
    setCart((prev) => {
      const existing = prev.find((item) => item.id === flavorName);
      if (existing) {
        return prev.map((item) =>
          item.id === flavorName ? { ...item, quantity: item.quantity + 1 } : item
        );
      }
      return [...prev, { id: flavorName, name: flavorName, price: 45.00, quantity: 1 }];
    });
    // Snappy feedback: open the drawer immediately on pre-ordering
    setIsCartOpen(true);
  };

  const handleUpdateQuantity = (id: string, newQty: number) => {
    if (newQty <= 0) {
      handleRemoveItem(id);
      return;
    }
    setCart((prev) =>
      prev.map((item) => (item.id === id ? { ...item, quantity: newQty } : item))
    );
  };

  const handleRemoveItem = (id: string) => {
    setCart((prev) => prev.filter((item) => item.id !== id));
  };

  const handleClearCart = () => {
    setCart([]);
  };

  const totalCartCount = cart.reduce((acc, item) => acc + item.quantity, 0);

  return (
    <main className="relative min-h-[500vh] bg-obsidian text-white overflow-x-hidden select-none">
      
      {/* 1. Immersive Preloader Screen */}
      <Preloader onComplete={handlePreloadComplete} />

      <AnimatePresence>
        {isLoaded && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 1 }}
            className="w-full"
          >
            {/* 2. Floating Navbar */}
            <Navbar cartCount={totalCartCount} onCartClick={() => setIsCartOpen(true)} />

            {/* 3. HTML5 Canvas Image Sequence (Fixed Background) */}
            <div className="fixed inset-0 w-full h-full z-10 pointer-events-none">
              <ScrollyCanvas images={loadedImages} progress={scrollProgress} />
            </div>

            {/* 4. Interactive Narrative Content Panels (Foreground) */}
            
            {/* PANEL 1: HERO - THE GENESIS */}
            <section
              id="overview"
              className="relative z-20 min-h-screen flex flex-col items-center justify-between py-24 px-6 text-center"
            >
              {/* Top Spacing to account for navbar */}
              <div />

              {/* Title Section */}
              <div className="max-w-4xl flex flex-col items-center">
                <motion.div
                  initial={{ scale: 0.9, opacity: 0 }}
                  animate={{ scale: 1, opacity: 1 }}
                  transition={{ duration: 0.8, ease: "easeOut" }}
                  className="px-4 py-1.5 rounded-full border border-neon-yellow/20 bg-neon-yellow/5 text-neon-yellow text-[10px] font-mono tracking-[0.3em] mb-6 uppercase inline-flex items-center gap-2"
                >
                  <span className="w-1.5 h-1.5 rounded-full bg-neon-yellow animate-pulse" />
                  <span>SYNTHESIZING CELLULAR HYDRATION</span>
                </motion.div>

                <motion.h1
                  initial={{ y: 30, opacity: 0 }}
                  animate={{ y: 0, opacity: 1 }}
                  transition={{ duration: 0.8, delay: 0.1, ease: "easeOut" }}
                  className="text-4xl sm:text-6xl md:text-8xl font-black tracking-tight leading-none mb-8 text-gradient-yellow uppercase"
                >
                  NANO BANANA
                </motion.h1>

                <motion.p
                  initial={{ y: 20, opacity: 0 }}
                  animate={{ y: 0, opacity: 1 }}
                  transition={{ duration: 0.8, delay: 0.2, ease: "easeOut" }}
                  className="text-xs sm:text-sm md:text-base text-white/60 font-light tracking-widest max-w-xl leading-relaxed uppercase"
                >
                  The world's first bio-synthesized, premium molecular potassium elixir. Formulated for high bio-availability and cell hydration.
                </motion.p>
              </div>

              {/* Scroll Trigger Prompt */}
              <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ duration: 0.5, delay: 0.6 }}
                className="flex flex-col items-center gap-2 cursor-pointer group"
                onClick={() => window.scrollTo({ top: window.innerHeight, behavior: "smooth" })}
              >
                <span className="text-[10px] font-mono tracking-[0.3em] text-white/40 uppercase group-hover:text-neon-yellow transition-colors">
                  SCROLL TO DETONATE SYNTHESIS
                </span>
                <ArrowDown className="w-4 h-4 text-white/30 group-hover:text-neon-yellow transition-colors animate-float" />
              </motion.div>
            </section>

            {/* PANEL 2: BIO-SYNTHESIS & TECHNICAL SPECS */}
            <section
              id="bio-synthesis"
              className="relative z-20 min-h-screen flex flex-col justify-center py-24 bg-gradient-to-b from-transparent via-obsidian/85 to-transparent"
            >
              <div className="w-full max-w-6xl mx-auto px-6 mb-16 text-center md:text-left flex flex-col md:flex-row justify-between items-end gap-6">
                <div>
                  <div className="flex items-center justify-center md:justify-start gap-2 mb-3">
                    <Info className="w-4 h-4 text-neon-green" />
                    <span className="text-[10px] font-mono tracking-widest text-neon-green uppercase block">
                      MOLECULAR METRICS
                    </span>
                  </div>
                  <h2 className="text-3xl sm:text-4xl font-black tracking-wider text-white uppercase">
                    THE BIO-SYNTHESIS SCIENCE
                  </h2>
                </div>
                <p className="text-[11px] sm:text-xs text-white/50 max-w-sm tracking-wider uppercase leading-relaxed text-center md:text-left">
                  By micro-emulsifying key nutritional channels, we bypass traditional digestion pathways, delivering absolute cellular charge in milliseconds.
                </p>
              </div>

              {/* Grid of Custom Specs Cards */}
              <TechSpecs />
            </section>

            {/* PANEL 3: CELLULAR CHARGE FOCUS */}
            <section
              className="relative z-20 min-h-screen flex items-center justify-center py-24 bg-gradient-to-b from-transparent via-obsidian/75 to-transparent px-6"
            >
              <motion.div
                initial={{ opacity: 0, scale: 0.95 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true }}
                transition={{ duration: 0.8 }}
                className="w-full max-w-4xl glass-panel p-8 md:p-12 rounded-3xl relative overflow-hidden border border-white/5 text-center flex flex-col items-center"
              >
                {/* Visual target reticle overlay */}
                <div className="absolute top-6 left-6 text-white/20 font-mono text-[9px]">SYS: LOCK_ON_BOTTLE</div>
                <div className="absolute top-6 right-6 text-white/20 font-mono text-[9px]">TARGET_CELL: DETECTED</div>

                <div className="w-12 h-12 rounded-full border border-neon-yellow flex items-center justify-center mb-6 shadow-neon-glow bg-neon-yellow/5">
                  <span className="text-xs font-bold text-neon-yellow">K⁺</span>
                </div>

                <h3 className="text-2xl sm:text-4xl font-black tracking-widest text-gradient-yellow uppercase mb-6">
                  98.7% BIO-AVAILABLE ATOMIC CHARGE
                </h3>

                <p className="text-xs sm:text-sm text-white/70 max-w-2xl leading-relaxed tracking-wider mb-8 uppercase">
                  Unlike traditional nutritional beverages that lose up to 70% of active minerals in metabolic breakdown, Nano Banana embeds molecules in biocompatible lipid matrices. These deliver potassium and active electrolytes directly to the muscle cells for immediate energy restoration.
                </p>

                <div className="flex gap-4 md:gap-8 flex-wrap justify-center">
                  <div className="glass-panel px-6 py-3.5 rounded-2xl flex items-center gap-3">
                    <span className="w-2.5 h-2.5 rounded-full bg-neon-yellow shadow-neon-glow" />
                    <span className="text-[10px] font-mono tracking-widest text-white/80">POTASSIUM K-9</span>
                  </div>
                  <div className="glass-panel px-6 py-3.5 rounded-2xl flex items-center gap-3">
                    <span className="w-2.5 h-2.5 rounded-full bg-neon-green shadow-neon-glow-green" />
                    <span className="text-[10px] font-mono tracking-widest text-white/80">LIPID MATRIX SHIELD</span>
                  </div>
                  <div className="glass-panel px-6 py-3.5 rounded-2xl flex items-center gap-3">
                    <span className="w-2.5 h-2.5 rounded-full bg-neon-cyan" />
                    <span className="text-[10px] font-mono tracking-widest text-white/80">IONIC FLUID ABSORPTION</span>
                  </div>
                </div>
              </motion.div>
            </section>

            {/* PANEL 4: FLAVOR MATRIX SELECTION */}
            <section
              id="flavor-matrix"
              className="relative z-20 min-h-screen flex flex-col justify-center py-24 bg-gradient-to-b from-transparent via-obsidian/85 to-transparent"
            >
              <div className="w-full max-w-5xl mx-auto px-6 mb-16 text-center">
                <span className="text-[10px] font-mono tracking-widest text-neon-yellow uppercase block mb-3">
                  THE ATOMIC SYNTHESIS
                </span>
                <h2 className="text-3xl sm:text-5xl font-black tracking-wider text-white uppercase">
                  FLAVOR MATRIX CONFIGURATOR
                </h2>
                <p className="text-xs text-white/50 max-w-md mx-auto tracking-wider uppercase mt-4 leading-relaxed">
                  Select a molecular formula base below to analyze its biochem diagnostics and pre-order your custom synthesis pack.
                </p>
              </div>

              {/* Flavor Selector Panel */}
              <FlavorSelector onAddToCart={handleAddToCart} />
            </section>

            {/* PANEL 5: SHOP - PRE-ORDER ACQUISITION & FOOTER */}
            <section
              id="pre-order"
              className="relative z-20 min-h-screen flex flex-col justify-between py-24 bg-gradient-to-t from-obsidian via-obsidian/90 to-transparent px-6"
            >
              {/* Empty placeholder to center bottom card */}
              <div />

              {/* Acquisition Board */}
              <motion.div
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                className="w-full max-w-4xl glass-panel p-8 md:p-12 rounded-3xl mx-auto border border-white/5 relative flex flex-col items-center text-center"
              >
                <span className="text-[10px] font-mono tracking-[0.2em] text-neon-yellow uppercase block mb-3">
                  PRE-ORDER ACQUISITION LIVE
                </span>
                <h3 className="text-3xl sm:text-5xl font-black tracking-widest text-white uppercase mb-4">
                  ACQUIRE THE FUTURE
                </h3>
                <p className="text-xs text-white/50 max-w-md leading-relaxed tracking-wider mb-8 uppercase">
                  Secure your limited synthetic production pack of Nano Banana (includes 6 heavy-duty insulated smart titanium cannisters). Orders dispatch immediately via priority hyper-loop drone grids.
                </p>

                <div className="flex gap-4 flex-wrap justify-center">
                  <button
                    onClick={() => handleAddToCart("Original Gold")}
                    className="flex items-center justify-center gap-2 px-6 py-3.5 rounded-full bg-white hover:bg-neon-yellow text-black font-extrabold text-xs tracking-widest uppercase transition-all shadow-neon-glow"
                  >
                    <ShoppingBag className="w-4 h-4" />
                    <span>PRE-ORDER ORIGINAL</span>
                  </button>
                  <button
                    onClick={() => setIsCartOpen(true)}
                    className="flex items-center justify-center gap-2 px-6 py-3.5 rounded-full border border-white/10 hover:border-white/20 bg-white/5 text-white font-bold text-xs tracking-widest uppercase transition-all"
                  >
                    <span>OPEN QUANTUM CART ({totalCartCount})</span>
                  </button>
                </div>

                <div className="mt-8 flex justify-center items-center gap-4 text-white/30 text-[9px] font-mono uppercase tracking-widest">
                  <span className="flex items-center gap-1"><ShieldCheck className="w-3.5 h-3.5 text-neon-green" /> 256-BIT ENCRYPTION SECURED</span>
                  <span>•</span>
                  <span>SATISFACTION GUARANTEED</span>
                </div>
              </motion.div>

              {/* FOOTER */}
              <footer className="w-full max-w-6xl mx-auto border-t border-white/5 mt-20 pt-8 flex flex-col md:flex-row justify-between items-center gap-6 text-[10px] font-mono tracking-widest text-white/40 uppercase">
                <div className="flex items-center gap-2">
                  <div className="w-6 h-6 rounded-full border border-white/10 flex items-center justify-center">
                    <span className="text-[8px] font-bold text-white/60">Nß</span>
                  </div>
                  <span>© 2026 NANO BANANA LABS. ALL SYNTHETIC CODES RESERVED.</span>
                </div>
                <div className="flex gap-6">
                  <a href="#overview" className="hover:text-white transition-colors">OVERVIEW</a>
                  <a href="#bio-synthesis" className="hover:text-white transition-colors">DIAGNOSTICS</a>
                  <a href="#flavor-matrix" className="hover:text-white transition-colors">FLAVORS</a>
                </div>
              </footer>
            </section>

            {/* 5. Slide-Out E-Commerce Hub Drawer */}
            <CheckoutDrawer
              isOpen={isCartOpen}
              onClose={() => setIsCartOpen(false)}
              cartItems={cart}
              onUpdateQuantity={handleUpdateQuantity}
              onRemoveItem={handleRemoveItem}
              onClearCart={handleClearCart}
            />

          </motion.div>
        )}
      </AnimatePresence>
    </main>
  );
}
