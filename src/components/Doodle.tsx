import { motion, Variants } from "framer-motion";

interface DoodleProps {
  type: "arrow-down" | "arrow-right" | "circle" | "scribble" | "underline";
  className?: string;
  color?: string;
  delay?: number;
}

export default function Doodle({ type, className = "", color = "currentColor", delay = 0 }: DoodleProps) {
  const draw: Variants = {
    hidden: { pathLength: 0, opacity: 0 },
    visible: {
      pathLength: 1,
      opacity: 1,
      transition: {
        pathLength: { delay, type: "spring", duration: 1.5, bounce: 0 },
        opacity: { delay, duration: 0.01 }
      }
    }
  };

  const renderDoodle = () => {
    switch (type) {
      case "arrow-down":
        return (
          <svg viewBox="0 0 100 100" className={className} fill="none">
            <motion.path
              d="M50,10 Q50,90 50,90 M20,60 Q50,95 80,60"
              stroke={color}
              strokeWidth="4"
              strokeLinecap="round"
              strokeLinejoin="round"
              variants={draw}
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true }}
            />
          </svg>
        );
      case "arrow-right":
        return (
          <svg viewBox="0 0 100 50" className={className} fill="none">
            <motion.path
              d="M10,25 Q90,25 90,25 M60,5 Q95,25 60,45"
              stroke={color}
              strokeWidth="4"
              strokeLinecap="round"
              strokeLinejoin="round"
              variants={draw}
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true }}
            />
          </svg>
        );
      case "circle":
        return (
          <svg viewBox="0 0 100 100" className={className} fill="none">
            <motion.path
              d="M50,10 A40,40 0 1,1 49.9,10"
              stroke={color}
              strokeWidth="3"
              strokeLinecap="round"
              variants={draw}
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true }}
            />
          </svg>
        );
      case "scribble":
        return (
          <svg viewBox="0 0 100 40" className={className} fill="none">
            <motion.path
              d="M10,20 Q20,5 30,20 T50,20 T70,20 T90,20"
              stroke={color}
              strokeWidth="4"
              strokeLinecap="round"
              variants={draw}
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true }}
            />
          </svg>
        );
      case "underline":
        return (
          <svg viewBox="0 0 200 20" className={className} fill="none" preserveAspectRatio="none">
            <motion.path
              d="M5,15 Q100,5 195,15"
              stroke={color}
              strokeWidth="6"
              strokeLinecap="round"
              variants={draw}
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true }}
            />
          </svg>
        );
    }
  };

  return <div className={`pointer-events-none ${className}`}>{renderDoodle()}</div>;
}
