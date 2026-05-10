import { useRef } from "react";
import { motion, useInView } from "framer-motion";
import Marquee from "../Marquee";
import Doodle from "../Doodle";

const marqueeItems = [
  "Software Engineer",
  "Fullstack Developer",
  "UI/UX Enthusiast",
  "SMKN 1 Cianjur",
  "React Developer",
  "Neubrutalist Design",
  "System Architecture",
  "Clean Code Advocate",
];

const infoItems = [
  { label: "Location", value: "Cianjur, Indonesia", icon: "📍", rotate: "-1deg" },
  { label: "School", value: "SMKN 1 Cianjur", icon: "🏫", rotate: "1deg" },
  { label: "Role", value: "Web Engineer", icon: "💻", rotate: "0.5deg" },
  { label: "Status", value: "Available", icon: "🚀", rotate: "-0.5deg" },
];

export default function About() {
  const sectionRef = useRef<HTMLElement>(null);
  const isInView = useInView(sectionRef, { once: true, amount: 0.2 });

  return (
    <section ref={sectionRef} id="about" className="relative bg-parchment overflow-hidden lg:overflow-visible">
      {/* Marquee strip — Enhanced Editorial Style */}
      <div className="relative py-1 bg-ink overflow-hidden border-y-[3px] border-ink rotate-[-1.5deg] scale-[1.05] z-10 shadow-neubrutal">
        <div className="absolute inset-0 opacity-20 pointer-events-none mix-blend-overlay bg-noise" />
        
        <div
          className="flex whitespace-nowrap py-3"
          style={{ animation: "marquee 35s linear infinite" }}
        >
          {[...marqueeItems, ...marqueeItems, ...marqueeItems, ...marqueeItems].map((item, i) => (
            <span
              key={i}
              className={`
                inline-flex items-center font-jakarta font-black text-sm uppercase tracking-[0.2em] mx-8 select-none
                ${i % 2 === 0 ? 'text-parchment' : 'text-gold italic font-fraunces'}
              `}
            >
              {item}
              <span className="ml-8 text-violet drop-shadow-[0_0_8px_rgba(107,91,149,0.5)]">✦</span>
            </span>
          ))}
        </div>

        <div className="absolute top-1/2 -translate-y-1/2 right-[10%] hidden md:flex gap-4 pointer-events-none">
          <div className="bg-gold text-ink text-[8px] font-black px-2 py-1 rotate-12 border-2 border-ink">VERIFIED</div>
          <div className="bg-violet text-parchment text-[8px] font-black px-2 py-1 -rotate-6 border-2 border-ink shadow-[2px_2px_0px_0px_#121212]">PROFESSIONAL</div>
        </div>
      </div>

      <div className="w-full max-w-[1400px] mx-auto px-6 md:px-12 lg:px-20 py-24 relative">
        {/* Section Label */}
        <motion.div
          initial={{ opacity: 0, x: -20 }}
          animate={isInView ? { opacity: 1, x: 0 } : {}}
          transition={{ duration: 0.5 }}
          className="flex items-center gap-4 mb-16"
        >
          <span className="font-jakarta font-black text-xs uppercase tracking-[0.3em] text-violet">
            01 / About
          </span>
          <div className="flex-1 h-[2px] bg-ink/20" />
        </motion.div>

        <div className="grid grid-cols-1 lg:grid-cols-[1.2fr_1.5fr_0.8fr] gap-12 lg:gap-16 items-start">
          {/* Left — Photo */}
          <motion.div
            initial={{ opacity: 0, x: -60 }}
            animate={isInView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.9, ease: [0.22, 1, 0.36, 1] }}
            className="relative"
          >
            <motion.div
              className="relative border-[4px] border-ink shadow-neubrutal bg-ink overflow-hidden"
              initial={{ rotate: 2 }}
              animate={{ rotate: 2 }}
              whileHover={{ rotate: 0, scale: 1.02 }}
              transition={{ type: "spring", stiffness: 180, damping: 18 }}
              data-cursor="HELLO"
            >
              <img
                src="/images/ibnu-portrait.jpg"
                alt="Ibnu Hambal Rch"
                className="w-full object-cover h-[450px] lg:h-[500px]"
              />
              <div className="absolute bottom-0 left-0 right-0 p-6 bg-ink/90 border-t-[3px] border-ink">
                <p className="font-fraunces italic text-parchment text-lg leading-snug">
                  "Building digital solutions that bridge the gap between imagination and reality."
                </p>
                <p className="font-jakarta font-black text-xs uppercase text-gold mt-2 tracking-wider">
                  — Ibnu Hambal Rch
                </p>
              </div>
            </motion.div>
            <motion.div
              className="absolute -top-5 -right-5 bg-gold border-[3px] border-ink px-4 py-2 shadow-neubrutal-sm"
              whileHover={{ rotate: 0 }}
              initial={{ rotate: 8 }}
              animate={{ rotate: 8 }}
            >
              <span className="font-jakarta font-black text-xs uppercase text-ink tracking-wider">
                Web Engineer 💻
              </span>
            </motion.div>
          </motion.div>

          {/* Center — Content */}
          <motion.div
            initial={{ opacity: 0, y: 40 }}
            animate={isInView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.9, ease: [0.22, 1, 0.36, 1], delay: 0.15 }}
            className="space-y-8"
          >
            <div>
              <h2 className="font-jakarta font-black text-[clamp(2.5rem,5vw,4rem)] text-ink leading-none tracking-tighter mb-6">
                THE
                <br />
                <span className="text-violet">JOURNEY</span>
              </h2>

              <div className="space-y-6 font-fraunces text-lg text-ink/80 leading-relaxed">
                <p className="first-letter:text-6xl first-letter:font-black first-letter:text-ink first-letter:mr-2 first-letter:float-left first-letter:leading-[0.8] first-letter:font-jakarta">
                  I'm <strong className="text-ink font-black not-italic font-jakarta">Ibnu Hambal Rch</strong> — a Software Engineering student (PPLG-RPL) and passionate web developer from{" "}
                  <span className="relative inline-block bg-gold px-1 font-black text-ink not-italic font-jakarta shadow-[2px_2px_0px_0px_#121212]">
                    SMKN 1 Cianjur
                    <Doodle type="circle" className="absolute -inset-x-2 -inset-y-1 opacity-70" color="#121212" delay={1.2} />
                  </span>.
                </p>
                <p>
                  My journey began with a simple curiosity about how digital systems work — and evolved into a deep passion for crafting <span className="bg-[#61DAFB]/40 px-1 font-black text-ink font-jakarta shadow-[2px_2px_0px_0px_#121212] -rotate-1 inline-block">high-performance</span>, visually stunning digital experiences. I believe that great software is not just functional — it's{" "}
                  <em className="text-violet font-black">impactful</em>.
                </p>
                <p>
                  As a dedicated <strong className="font-jakarta font-black not-italic text-ink">Software Engineer</strong>, I focus on building robust applications using modern web technologies — because true developers embrace the power of innovation.
                </p>
                <p>
                  Beyond web engineering, I explore the realms of <span className="bg-[#EF4444]/30 px-1 font-black text-ink font-jakarta shadow-[2px_2px_0px_0px_#121212] rotate-1 inline-block">cloud infrastructure</span> and system security — understanding architecture deeply enough to build it better.
                </p>
              </div>
            </div>

            <motion.a
              href="#"
              data-cursor="DOWNLOAD"
              style={{ cursor: "none" }}
              whileHover={{ x: -3, y: -3, boxShadow: "13px 13px 0px 0px #121212" }}
              whileTap={{ x: 3, y: 3, boxShadow: "2px 2px 0px 0px #121212" }}
              className="inline-flex items-center gap-3 px-6 py-4 bg-ink text-parchment border-[3px] border-ink shadow-neubrutal font-jakarta font-black text-sm uppercase tracking-wider"
            >
              <span>↓</span>
              Download Resume
            </motion.a>
          </motion.div>

          {/* Right — Technical Sidebar / Spec Sheet */}
          <motion.div
            initial={{ opacity: 0, x: 60 }}
            animate={isInView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.9, ease: [0.22, 1, 0.36, 1], delay: 0.3 }}
            className="hidden lg:flex flex-col gap-6 sticky top-32"
          >
            <div className="flex items-center gap-3 mb-2">
              <div className="w-10 h-[2px] bg-ink" />
              <span className="font-jakarta font-black text-[10px] uppercase tracking-[0.3em] text-ink/40">
                Data Sheet
              </span>
            </div>
            
            <div className="space-y-4">
              {infoItems.map((item, i) => (
                <motion.div
                  key={item.label}
                  whileHover={{ 
                    x: -10, 
                    scale: 1.02,
                    boxShadow: "8px 8px 0px 0px #C5A059" 
                  }}
                  className="p-5 bg-parchment border-[3px] border-ink shadow-neubrutal-sm relative overflow-hidden group"
                >
                  {/* Decorative corner tag */}
                  <div className="absolute top-0 right-0 w-8 h-8 bg-ink/5 rotate-45 translate-x-4 -translate-y-4" />
                  
                  <div className="flex items-start gap-4">
                    <span className="text-2xl grayscale group-hover:grayscale-0 transition-all">{item.icon}</span>
                    <div>
                      <div className="font-jakarta font-black text-[9px] uppercase tracking-widest text-ink/40 mb-1">
                        {item.label}
                      </div>
                      <div className="font-jakarta font-bold text-sm text-ink leading-tight">
                        {item.value}
                      </div>
                    </div>
                  </div>
                </motion.div>
              ))}
            </div>

            {/* System Status Decorative */}
            <div className="mt-8 p-4 border-2 border-dashed border-ink/20">
               <div className="flex items-center gap-2 mb-2">
                  <div className="w-2 h-2 rounded-full bg-green-500 animate-pulse" />
                  <span className="font-jakarta font-black text-[8px] uppercase tracking-widest text-ink/60">System Operational</span>
               </div>
               <p className="font-mono text-[9px] text-ink/40 leading-tight">
                  LATENCY: 24ms<br/>
                  UPLINK: ACTIVE<br/>
                  ENGINE: REACT_V18
               </p>
            </div>
          </motion.div>

          {/* Mobile Info Grid (Still shown on small screens) */}
          <div className="lg:hidden grid grid-cols-2 gap-4 mt-8">
            {infoItems.map((item) => (
              <div key={item.label} className="p-4 bg-parchment border-[3px] border-ink shadow-neubrutal-sm">
                <div className="text-2xl mb-2">{item.icon}</div>
                <div className="font-jakarta font-black text-xs uppercase tracking-widest text-ink/50 mb-1">{item.label}</div>
                <div className="font-jakarta font-bold text-sm text-ink">{item.value}</div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
