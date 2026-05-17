import { useRef } from "react";
import { motion, useScroll, useTransform } from "framer-motion";
import MagneticButton from "../MagneticButton";
import Doodle from "../Doodle";

export default function Hero() {
  const containerRef = useRef<HTMLDivElement>(null);
  const { scrollY } = useScroll();
  const y1 = useTransform(scrollY, [0, 500], [0, 200]);
  const rotate = useTransform(scrollY, [0, 500], [0, 15]);

  const scrollToWork = () => {
    document.getElementById("work")?.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <section
      ref={containerRef}
      className="relative min-h-screen flex flex-col justify-center bg-parchment overflow-hidden border-b-[3px] border-ink"
    >
      {/* Decorative Grid Background */}
      <div 
        className="absolute inset-0 opacity-[0.03] pointer-events-none"
        style={{
          backgroundImage: `radial-gradient(#121212 1px, transparent 1px)`,
          backgroundSize: "30px 30px"
        }}
      />

      <div className="relative z-10 w-full max-w-[1200px] mx-auto px-6 md:px-12 lg:px-20 pt-36 pb-16">
        {/* Top tag */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
          className="inline-flex items-center gap-3 px-4 py-2 bg-ink text-parchment font-jakarta font-black text-xs uppercase tracking-[0.3em] mb-8 shadow-neubrutal-sm"
        >
          <span className="w-2 h-2 bg-gold animate-pulse" />
          Available for projects
        </motion.div>

        <div className="grid grid-cols-1 lg:grid-cols-[1fr_auto] gap-12 items-end">
          <div className="space-y-8">
            <motion.h1
              initial={{ opacity: 0, x: -50 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
              className="font-jakarta font-black text-[clamp(3.5rem,10vw,8.5rem)] leading-[0.85] text-ink tracking-tighter"
            >
              CREATIVE
              <br />
              <span className="text-stroke">ENGINEER</span>
              <span className="text-gold">.</span>
            </motion.h1>

            <motion.p
              initial={{ opacity: 0, x: -30 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.8, delay: 0.2, ease: [0.22, 1, 0.36, 1] }}
              className="font-fraunces italic text-xl md:text-2xl text-ink/80 max-w-2xl leading-relaxed"
            >
              Software Engineering Student &{" "}
              <span className="text-violet font-black not-italic">
                High-Performance Web Developer.
              </span>{" "}
              Crafting digital experiences with{" "}
              <span className="relative inline-block text-gold font-black not-italic">
                precision
                <Doodle type="underline" className="absolute -bottom-2 left-0 w-full h-3" color="#C5A059" delay={2.5} />
              </span>{" "}
              and{" "}
              <span className="relative inline-block text-violet font-black not-italic">
                passion.
                <Doodle type="underline" className="absolute -bottom-2 left-0 w-full h-3 opacity-60" color="#6B5B95" delay={2.8} />
              </span>
            </motion.p>

            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.4 }}
              className="flex flex-wrap gap-6 pt-4"
            >
              <MagneticButton 
                onClick={scrollToWork} 
                cursorLabel="VIEW"
                className="bg-ink text-parchment"
              >
                Selected Work ↓
              </MagneticButton>
              <MagneticButton 
                variant="outline" 
                cursorLabel="HIRE"
                onClick={() => document.getElementById("contact")?.scrollIntoView({ behavior: "smooth" })}
              >
                Let's Talk
              </MagneticButton>
            </motion.div>
          </div>

          {/* Decorative Elements */}
          <motion.div
            initial={{ opacity: 0, scale: 0.8, rotate: -5 }}
            animate={{ opacity: 1, scale: 1, rotate: 0 }}
            transition={{ duration: 1, delay: 0.3, ease: [0.22, 1, 0.36, 1] }}
            className="hidden lg:block relative"
          >
            <div className="w-64 h-64 border-[3px] border-ink bg-violet shadow-neubrutal flex items-center justify-center relative group">
               <img src="/images/logo.png" alt="IHR Logo" className="w-32 h-32 object-contain group-hover:scale-110 transition-transform duration-500" />
               
               {/* Animated Doodles */}
               <Doodle type="arrow-right" className="absolute -top-16 -left-16 w-24 h-24 rotate-[-30deg]" color="#C5A059" delay={1.5} />
               <Doodle type="scribble" className="absolute -bottom-12 -right-8 w-20 h-20" color="#121212" delay={2} />
            </div>
          </motion.div>
        </div>

        {/* Stats Section */}
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.6 }}
          className="mt-16 grid grid-cols-2 md:grid-cols-4 gap-4"
        >
          {[
            { value: "3+", label: "Years of Experience" },
            { value: "10+", label: "Projects Completed" },
            { value: "100+", label: "Git Commits" },
            { value: "24/7", label: "Active Support" },
          ].map((stat) => (
            <div
              key={stat.label}
              className="p-6 border-[3px] border-ink bg-parchment shadow-neubrutal-sm hover:translate-y-[-4px] hover:translate-x-[-2px] hover:shadow-neubrutal transition-all duration-200"
            >
              <div className="font-jakarta font-black text-3xl md:text-4xl text-ink mb-1">
                {stat.value}
              </div>
              <div className="font-jakarta font-bold text-[10px] uppercase tracking-widest text-ink/40">
                {stat.label}
              </div>
            </div>
          ))}
        </motion.div>
      </div>

      {/* Floating Decorative Objects */}
      <motion.div 
        style={{ y: y1, rotate }}
        className="absolute top-20 right-10 w-16 h-16 border-[3px] border-ink bg-gold shadow-neubrutal-sm hidden md:block" 
      />
      <motion.div 
        initial={{ y: 0 }}
        animate={{ y: [0, -20, 0] }}
        transition={{ duration: 4, repeat: Infinity, ease: "easeInOut" }}
        className="absolute bottom-20 left-10 w-12 h-12 rounded-full border-[3px] border-ink bg-violet shadow-neubrutal-sm hidden md:block" 
      />
    </section>
  );
}
