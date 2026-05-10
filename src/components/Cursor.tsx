import { useEffect, useRef, useState } from "react";
import { motion, useMotionValue, useSpring } from "framer-motion";

export default function Cursor() {
  const cursorRef = useRef<HTMLDivElement>(null);
  const cursorTextRef = useRef<HTMLDivElement>(null);
  const [cursorLabel, setCursorLabel] = useState("");
  const [isExpanded, setIsExpanded] = useState(false);

  const mouseX = useMotionValue(0);
  const mouseY = useMotionValue(0);

  const springX = useSpring(mouseX, { stiffness: 500, damping: 40, mass: 0.3 });
  const springY = useSpring(mouseY, { stiffness: 500, damping: 40, mass: 0.3 });

  const textSpringX = useSpring(mouseX, { stiffness: 300, damping: 30, mass: 0.5 });
  const textSpringY = useSpring(mouseY, { stiffness: 300, damping: 30, mass: 0.5 });

  useEffect(() => {
    const moveCursor = (e: MouseEvent) => {
      mouseX.set(e.clientX);
      mouseY.set(e.clientY);
    };

    const handleMouseOver = (e: MouseEvent) => {
      const target = e.target as HTMLElement;
      const link = target.closest("a, button, [data-cursor]");
      if (link) {
        const label = link.getAttribute("data-cursor") || "EXPLORE";
        setCursorLabel(label);
        setIsExpanded(true);
      }
    };

    const handleMouseOut = (e: MouseEvent) => {
      const target = e.target as HTMLElement;
      const link = target.closest("a, button, [data-cursor]");
      if (link) {
        setCursorLabel("");
        setIsExpanded(false);
      }
    };

    window.addEventListener("mousemove", moveCursor);
    window.addEventListener("mouseover", handleMouseOver);
    window.addEventListener("mouseout", handleMouseOut);

    return () => {
      window.removeEventListener("mousemove", moveCursor);
      window.removeEventListener("mouseover", handleMouseOver);
      window.removeEventListener("mouseout", handleMouseOut);
    };
  }, [mouseX, mouseY]);

  return (
    <>
      <motion.div
        ref={cursorRef}
        className="fixed top-0 left-0 pointer-events-none z-[99999] -translate-x-1/2 -translate-y-1/2 flex items-center justify-center"
        style={{ x: springX, y: springY }}
      >
        <motion.div
          animate={{
            width: isExpanded ? 60 : 14,
            height: isExpanded ? 60 : 14,
            backgroundColor: isExpanded ? "transparent" : "#121212",
            borderWidth: isExpanded ? 3 : 0,
            borderColor: "#121212",
            borderStyle: "solid",
            borderRadius: isExpanded ? "8px" : "50%",
            rotate: isExpanded ? -5 : 0,
          }}
          transition={{ duration: 0.2, ease: "easeInOut" }}
        />
      </motion.div>

      <motion.div
        ref={cursorTextRef}
        className="fixed top-0 left-0 pointer-events-none z-[100000] -translate-x-1/2 -translate-y-1/2 flex items-center justify-center"
        style={{ x: textSpringX, y: textSpringY }}
      >
        <motion.span
          animate={{ opacity: isExpanded ? 1 : 0 }}
          transition={{ duration: 0.15 }}
          className="font-jakarta text-[8px] font-black tracking-wider text-ink select-none text-center leading-none"
        >
          {cursorLabel || "EXPLORE"}
        </motion.span>
      </motion.div>
    </>
  );
}
