import { motion, AnimatePresence } from "framer-motion";
import { useEffect } from "react";

export type ToastType = "success" | "error" | "info";

interface ToastProps {
  message: string;
  type: ToastType;
  isVisible: boolean;
  onClose: () => void;
}

export default function Toast({ message, type, isVisible, onClose }: ToastProps) {
  useEffect(() => {
    if (isVisible) {
      const timer = setTimeout(() => {
        onClose();
      }, 5000);
      return () => clearTimeout(timer);
    }
  }, [isVisible, onClose]);

  const colors = {
    success: "bg-gold",
    error: "bg-[#EF4444]",
    info: "bg-violet",
  };

  const icons = {
    success: "✅",
    error: "⚠️",
    info: "ℹ️",
  };

  return (
    <AnimatePresence>
      {isVisible && (
        <motion.div
          initial={{ x: 100, opacity: 0 }}
          animate={{ x: 0, opacity: 1 }}
          exit={{ x: 100, opacity: 0 }}
          className="fixed top-8 right-8 z-[100] pointer-events-none"
        >
          <div className={`
            pointer-events-auto
            min-w-[300px] max-w-md
            p-5 border-[3px] border-ink
            shadow-neubrutal flex items-center gap-4
            ${colors[type]}
          `}>
            <span className="text-2xl">{icons[type]}</span>
            <div className="flex-1">
              <p className="font-jakarta font-black text-ink text-sm uppercase tracking-wider">
                {type === 'success' ? 'System Success' : type === 'error' ? 'System Error' : 'Notification'}
              </p>
              <p className="font-jakarta font-bold text-ink/80 text-xs mt-1">
                {message}
              </p>
            </div>
            <button 
              onClick={onClose}
              className="text-ink hover:scale-125 transition-transform"
            >
              ✕
            </button>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
