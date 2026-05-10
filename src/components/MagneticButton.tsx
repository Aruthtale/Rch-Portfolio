import { useRef, useState, ReactNode } from "react";
import { motion } from "framer-motion";

interface MagneticButtonProps {
  children: ReactNode;
  className?: string;
  onClick?: (e?: React.MouseEvent) => void;
  href?: string;
  target?: string;
  variant?: "default" | "violet" | "gold" | "outline";
  cursorLabel?: string;
  disabled?: boolean;
  type?: "button" | "submit" | "reset";
}

export default function MagneticButton({
  children,
  className = "",
  onClick,
  href,
  target,
  variant = "default",
  cursorLabel = "GO",
  disabled = false,
  type = "button",
}: MagneticButtonProps) {
  const buttonRef = useRef<any>(null);
  const [position, setPosition] = useState({ x: 0, y: 0 });
  const [isPressed, setIsPressed] = useState(false);

  const variantStyles: Record<string, string> = {
    default: "bg-ink text-parchment border-ink",
    violet: "bg-violet text-parchment border-ink",
    gold: "bg-gold text-ink border-ink",
    outline: "bg-parchment text-ink border-ink",
  };

  const handleMouseMove = (e: React.MouseEvent) => {
    const rect = buttonRef.current?.getBoundingClientRect();
    if (!rect) return;
    const centerX = rect.left + rect.width / 2;
    const centerY = rect.top + rect.height / 2;
    const distX = e.clientX - centerX;
    const distY = e.clientY - centerY;
    setPosition({ x: distX * 0.35, y: distY * 0.35 });
  };

  const handleMouseLeave = () => {
    setPosition({ x: 0, y: 0 });
  };

  const content = (
    <motion.button
      type={type}
      ref={buttonRef}
      onMouseMove={disabled ? undefined : handleMouseMove}
      onMouseLeave={handleMouseLeave}
      onMouseDown={disabled ? undefined : () => setIsPressed(true)}
      onMouseUp={disabled ? undefined : () => setIsPressed(false)}
      animate={{
        x: disabled ? 0 : position.x,
        y: disabled ? 0 : position.y,
        boxShadow: isPressed && !disabled
          ? "2px 2px 0px 0px #121212"
          : "8px 8px 0px 0px #121212",
        translateX: isPressed && !disabled ? "3px" : "0px",
        translateY: isPressed && !disabled ? "3px" : "0px",
      }}
      transition={{ type: "spring", stiffness: 350, damping: 25 }}
      onClick={disabled ? undefined : onClick}
      data-cursor={disabled ? "NONE" : cursorLabel}
      className={`
        inline-flex items-center justify-center gap-2
        px-6 py-5 border-[3px] font-jakarta font-black text-sm tracking-wide
        uppercase transition-colors duration-150 select-none
        ${variantStyles[variant]}
        ${disabled ? "opacity-50 cursor-not-allowed grayscale pointer-events-none" : ""}
        ${className}
      `}
      style={{ cursor: "none" }}
    >
      {children}
    </motion.button>
  );

  if (href) {
    return (
      <a href={href} target={target} rel={target === "_blank" ? "noopener noreferrer" : undefined} style={{ cursor: "none" }} className="inline-block">
        {content}
      </a>
    );
  }

  return content;
}
