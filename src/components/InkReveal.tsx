import { useEffect, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";

export default function InkReveal() {
  const [isVisible, setIsVisible] = useState(true);
  const [phase, setPhase] = useState<"ink" | "reveal" | "done">("ink");

  useEffect(() => {
    const t1 = setTimeout(() => setPhase("reveal"), 1400);
    const t2 = setTimeout(() => setPhase("done"), 2600);
    const t3 = setTimeout(() => setIsVisible(false), 2800);

    return () => {
      clearTimeout(t1);
      clearTimeout(t2);
      clearTimeout(t3);
    };
  }, []);

  return (
    <AnimatePresence>
      {isVisible && (
        <motion.div
          className="fixed inset-0 z-[99999] flex items-center justify-center bg-ink pointer-events-all"
          exit={{ opacity: 0 }}
          transition={{ duration: 0.4, ease: "easeInOut" }}
        >
          {/* Ink spread animation */}
          <div className="relative flex flex-col items-center gap-6">
            {/* Animated logo */}
            <motion.div
              initial={{ scale: 0.5, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
              className="select-none flex items-center justify-center"
            >
              <img src="/images/logo.png" alt="IHR Logo" className="h-24 md:h-32 w-auto object-contain" />
            </motion.div>

            <motion.p
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.5, duration: 0.6 }}
              className="font-fraunces italic text-parchment/60 text-lg"
            >
              Loading portfolio...
            </motion.p>

            {/* Progress bar */}
            <div className="w-48 h-[3px] bg-parchment/20 overflow-hidden">
              <motion.div
                className="h-full bg-gradient-to-r from-violet to-gold"
                initial={{ width: "0%" }}
                animate={{ width: "100%" }}
                transition={{ duration: 1.4, ease: "easeInOut" }}
              />
            </div>
          </div>

          {/* Ink blob that expands and reveals page */}
          <AnimatePresence>
            {phase === "reveal" && (
              <motion.div
                className="absolute inset-0 bg-parchment"
                initial={{ clipPath: "circle(0% at 50% 50%)" }}
                animate={{ clipPath: "circle(150% at 50% 50%)" }}
                transition={{ duration: 1.0, ease: [0.77, 0, 0.175, 1] }}
              />
            )}
          </AnimatePresence>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
