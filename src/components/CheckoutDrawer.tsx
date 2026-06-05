"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { X, Trash2, ShieldCheck, Zap, RefreshCw } from "lucide-react";

interface CartItem {
  id: string;
  name: string;
  price: number;
  quantity: number;
}

interface CheckoutDrawerProps {
  isOpen: boolean;
  onClose: () => void;
  cartItems: CartItem[];
  onUpdateQuantity: (id: string, newQty: number) => void;
  onRemoveItem: (id: string) => void;
  onClearCart: () => void;
}

export default function CheckoutDrawer({
  isOpen,
  onClose,
  cartItems,
  onUpdateQuantity,
  onRemoveItem,
  onClearCart,
}: CheckoutDrawerProps) {
  const [checkoutStep, setCheckoutStep] = useState<"cart" | "processing" | "success">("cart");
  const [securingSignal, setSecuringSignal] = useState("");

  const subtotal = cartItems.reduce((acc, item) => acc + item.price * item.quantity, 0);
  const delivery = subtotal > 0 ? 0 : 0;
  const total = subtotal + delivery;

  const handleCheckout = () => {
    setCheckoutStep("processing");
    const signals = [
      "Establishing quantum handshakes...",
      "Encrypting wallet protocol signatures...",
      "Routing potassium order ledger nodes...",
      "Transmitting molecular dispatch logs...",
      "Securing logistics drone coordinates...",
    ];

    let count = 0;
    setSecuringSignal(signals[0]);

    const interval = setInterval(() => {
      count++;
      if (count < signals.length) {
        setSecuringSignal(signals[count]);
      } else {
        clearInterval(interval);
        setCheckoutStep("success");
      }
    }, 900);
  };

  const resetDrawer = () => {
    setCheckoutStep("cart");
    onClearCart();
    onClose();
  };

  return (
    <AnimatePresence>
      {isOpen && (
        <>
          {/* Backdrop Shadow Overlay */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 0.6 }}
            exit={{ opacity: 0 }}
            onClick={onClose}
            className="fixed inset-0 z-50 bg-black backdrop-blur-sm cursor-pointer"
          />

          {/* Sliding E-Commerce Drawer */}
          <motion.div
            initial={{ x: "100%" }}
            animate={{ x: 0 }}
            exit={{ x: "100%" }}
            transition={{ type: "spring", damping: 30, stiffness: 300 }}
            className="fixed top-0 right-0 h-full w-full max-w-[460px] z-50 bg-obsidian border-l border-white/5 shadow-2xl flex flex-col justify-between"
          >
            {/* Header */}
            <div className="p-6 border-b border-white/5 flex items-center justify-between">
              <div className="flex items-center gap-2">
                <span className="w-5 h-5 rounded-full border border-neon-yellow flex items-center justify-center">
                  <span className="text-[7px] font-bold text-neon-yellow">Nß</span>
                </span>
                <span className="text-xs font-black tracking-widest text-white uppercase">
                  QUANTUM ORDER HUB
                </span>
              </div>
              <button
                onClick={onClose}
                className="w-8 h-8 rounded-full border border-white/10 hover:border-white/20 flex items-center justify-center hover:bg-white/5 transition-all"
              >
                <X className="w-4 h-4 text-white" />
              </button>
            </div>

            {/* Main Content Area based on state */}
            <div className="flex-1 overflow-y-auto p-6 no-scrollbar">
              {checkoutStep === "cart" ? (
                cartItems.length === 0 ? (
                  <div className="h-full flex flex-col items-center justify-center text-center py-12">
                    <div className="w-12 h-12 rounded-full border border-white/10 flex items-center justify-center mb-4 text-white/30">
                      <Zap className="w-6 h-6" />
                    </div>
                    <span className="text-sm font-semibold tracking-wider block text-white/60 mb-2">
                      CART ENTIRELY VACANT
                    </span>
                    <p className="text-[11px] text-white/40 max-w-[240px]">
                      Synthesize some delicious premium banana molecules inside the Flavor Matrix.
                    </p>
                  </div>
                ) : (
                  <div className="flex flex-col gap-4">
                    <span className="text-[9px] font-mono tracking-widest text-white/40 uppercase">
                      ACQUIRED MOLECULAR FORMULAS ({cartItems.length})
                    </span>
                    {cartItems.map((item) => (
                      <div
                        key={item.id}
                        className="glass-panel p-4 rounded-xl flex items-center justify-between gap-4 border border-white/5 relative"
                      >
                        <div className="flex-1">
                          <span className="text-[9px] font-mono text-neon-yellow uppercase block mb-1">
                            Formula Pack (6 Cans)
                          </span>
                          <span className="text-xs font-black text-white tracking-wide block uppercase">
                            {item.name}
                          </span>
                          <span className="text-xs font-bold text-white/50 block mt-1.5">
                            ${item.price.toFixed(2)}
                          </span>
                        </div>

                        {/* Quantity Counter */}
                        <div className="flex items-center gap-2 border border-white/10 bg-white/5 px-2 py-1 rounded-full">
                          <button
                            onClick={() => onUpdateQuantity(item.id, item.quantity - 1)}
                            className="w-5 h-5 rounded-full hover:bg-white/10 flex items-center justify-center text-xs font-bold text-white/60 hover:text-white"
                          >
                            -
                          </button>
                          <span className="text-xs font-mono font-bold w-4 text-center">
                            {item.quantity}
                          </span>
                          <button
                            onClick={() => onUpdateQuantity(item.id, item.quantity + 1)}
                            className="w-5 h-5 rounded-full hover:bg-white/10 flex items-center justify-center text-xs font-bold text-white/60 hover:text-white"
                          >
                            +
                          </button>
                        </div>

                        {/* Trash icon */}
                        <button
                          onClick={() => onRemoveItem(item.id)}
                          className="text-white/30 hover:text-red-500 transition-colors p-1"
                        >
                          <Trash2 className="w-4 h-4" />
                        </button>
                      </div>
                    ))}
                  </div>
                )
              ) : checkoutStep === "processing" ? (
                <div className="h-full flex flex-col items-center justify-center text-center py-12">
                  <RefreshCw className="w-8 h-8 text-neon-yellow animate-spin mb-6" />
                  <span className="text-xs font-mono tracking-widest text-neon-yellow uppercase block mb-3">
                    TRANSMITTING ORDER METRICS
                  </span>
                  <p className="text-[11px] font-mono text-white/50 italic max-w-[280px]">
                    "{securingSignal}"
                  </p>
                </div>
              ) : (
                <div className="h-full flex flex-col items-center justify-center text-center py-12">
                  <div className="w-16 h-16 rounded-full border border-neon-green flex items-center justify-center mb-6 shadow-neon-glow-green bg-neon-green/5">
                    <ShieldCheck className="w-8 h-8 text-neon-green" />
                  </div>
                  <span className="text-base font-extrabold tracking-widest block text-white mb-2">
                    TRANSMISSION ACQUIRED
                  </span>
                  <span className="text-[10px] font-mono text-neon-green glow-text-green uppercase tracking-widest block mb-4">
                    SYSCODE: BANANA-SECURE-PASSED
                  </span>
                  <p className="text-[11px] text-white/60 max-w-[280px] leading-relaxed mb-6">
                    Our quantum autonomous delivery logistics team has scheduled your bio-elixir synthesis. A dispatch drone will hone in on your coordinates.
                  </p>
                  <button
                    onClick={resetDrawer}
                    className="px-6 py-2.5 rounded-full bg-white hover:bg-neon-yellow text-black font-extrabold text-xs tracking-wider uppercase transition-colors"
                  >
                    RETURN TO SYNTHESIS
                  </button>
                </div>
              )}
            </div>

            {/* Footer Summary (Sticky at bottom) */}
            {checkoutStep === "cart" && cartItems.length > 0 && (
              <div className="p-6 border-t border-white/5 bg-white/[0.01]">
                <div className="flex flex-col gap-3 mb-6">
                  <div className="flex justify-between text-xs tracking-wider">
                    <span className="text-white/50 font-medium">SUBTOTAL</span>
                    <span className="font-bold text-white">${subtotal.toFixed(2)}</span>
                  </div>
                  <div className="flex justify-between text-xs tracking-wider">
                    <span className="text-white/50 font-medium">HYPER-LOOP DELIVERY</span>
                    <span className="font-bold text-neon-green glow-text-green">FREE</span>
                  </div>
                  <div className="h-[1px] bg-white/5 my-1" />
                  <div className="flex justify-between items-baseline">
                    <span className="text-xs font-black tracking-widest text-white">TOTAL INVOICE</span>
                    <span className="text-xl font-black text-neon-yellow glow-text-yellow">${total.toFixed(2)}</span>
                  </div>
                </div>

                <button
                  onClick={handleCheckout}
                  className="w-full flex items-center justify-center gap-2 py-4 rounded-xl bg-neon-yellow hover:bg-neon-yellowHover text-black font-extrabold text-xs tracking-widest uppercase transition-all duration-300 shadow-neon-glow"
                >
                  <ShieldCheck className="w-4 h-4" />
                  <span>TRANSMIT ORDER SECURELY</span>
                </button>
              </div>
            )}
          </motion.div>
        </>
      )}
    </AnimatePresence>
  );
}
