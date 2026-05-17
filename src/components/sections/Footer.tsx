import { motion, useDragControls } from "framer-motion";
import MagneticButton from "../MagneticButton";
import Doodle from "../Doodle";

interface SocialLinkProps {
  label: string;
  href: string;
  icon: string;
  color: string;
}

function SocialLink({ label, href, icon, color }: SocialLinkProps) {
  return (
    <motion.a
      href={href}
      target="_blank"
      rel="noopener noreferrer"
      data-cursor="OPEN"
      whileHover={{ y: -5, x: -3, boxShadow: "10px 10px 0px 0px #121212" }}
      className={`
        flex flex-col items-center justify-center p-6 
        border-[3px] border-ink shadow-neubrutal-sm 
        bg-parchment group transition-all relative overflow-hidden
      `}
      style={{ cursor: "none" }}
    >
      <span className={`text-4xl mb-3 group-hover:scale-110 transition-transform relative z-10`}>{icon}</span>
      <span className="font-jakarta font-black text-xs uppercase tracking-widest text-ink/50 group-hover:text-ink relative z-10">
        {label}
      </span>
      <div className={`absolute inset-0 ${color} opacity-0 group-hover:opacity-10 transition-opacity`} />
    </motion.a>
  );
}

interface StickerProps {
  emoji: string;
  label: string;
  href: string;
  color: string;
  rotation: number;
  pos: { left: string; top: string };
  cursorLabel?: string;
}

function Sticker({ emoji, label, href, color, rotation, pos, cursorLabel = "OPEN" }: StickerProps) {
  const dragControls = useDragControls();

  return (
    <motion.a
      href={href}
      target="_blank"
      rel="noopener noreferrer"
      drag
      dragControls={dragControls}
      dragMomentum={false}
      dragElastic={0.05}
      initial={{ rotate: rotation, scale: 0, opacity: 0 }}
      whileInView={{ scale: 1, opacity: 1 }}
      viewport={{ once: true }}
      transition={{ type: "spring", stiffness: 200, damping: 18, delay: 0.2 }}
      whileHover={{ scale: 1.12, rotate: rotation + 4, zIndex: 50 }}
      whileDrag={{ scale: 1.15, rotate: 0, zIndex: 100 }}
      whileTap={{ scale: 0.95 }}
      data-cursor={cursorLabel}
      style={{ 
        cursor: "none", 
        position: "absolute",
        left: pos.left,
        top: pos.top
      }}
      className={`
        sticker inline-flex flex-col items-center justify-center gap-2
        w-20 h-20 md:w-24 md:h-24 border-[3px] border-ink shadow-neubrutal-sm
        font-jakarta font-black text-xs uppercase tracking-wider
        text-ink ${color} select-none
      `}
      aria-label={`Open ${label}`}
    >
      {/* Tape effect */}
      <div className="absolute -top-3 left-1/2 -translate-x-1/2 w-10 h-4 bg-white/40 border border-ink/10 rotate-2 z-20 pointer-events-none" />
      
      <span className="text-2xl md:text-3xl relative z-10" aria-hidden="true">{emoji}</span>
      <span className="text-[8px] md:text-[9px] text-center leading-tight relative z-10">{label}</span>
    </motion.a>
  );
}

const stickers: StickerProps[] = [
  {
    emoji: "🐙",
    label: "GitHub",
    href: "https://github.com/Zenixu",
    color: "bg-ink text-parchment",
    rotation: -14,
    pos: { left: "5%", top: "10%" },
    cursorLabel: "GITHUB",
  },
  {
    emoji: "📸",
    label: "Instagram",
    href: "https://instagram.com/aruthtale",
    color: "bg-[#E1306C]/20",
    rotation: 8,
    pos: { left: "25%", top: "40%" },
    cursorLabel: "INSTA",
  },
  {
    emoji: "✉️",
    label: "Email Me",
    href: "mailto:aruthtale@gmail.com",
    color: "bg-gold/60",
    rotation: -5,
    pos: { left: "45%", top: "15%" },
    cursorLabel: "EMAIL",
  },
  {
    emoji: "✨",
    label: "Clean Code",
    href: "#",
    color: "bg-violet/20",
    rotation: 12,
    pos: { left: "65%", top: "50%" },
    cursorLabel: "CLEAN",
  },
  {
    emoji: "💻",
    label: "Portfolio",
    href: "#",
    color: "bg-parchment",
    rotation: -8,
    pos: { left: "85%", top: "10%" },
    cursorLabel: "VIEW",
  },
];

export default function Footer() {
  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  return (
    <footer className="bg-parchment border-t-[3px] border-ink relative overflow-hidden">
      {/* Decorative Grid Background */}
      <div className="absolute inset-0 opacity-[0.03] pointer-events-none"
        style={{
          backgroundImage: `radial-gradient(#121212 1px, transparent 1px)`,
          backgroundSize: "20px 20px"
        }}
      />

      <div className="max-w-[1200px] mx-auto px-6 md:px-12 lg:px-20 pt-24 pb-12 relative z-10">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
          {/* Left Side: Editorial Branding */}
          <div className="space-y-8">
            <div className="overflow-hidden">
              <motion.h2 
                initial={{ y: "100%" }}
                whileInView={{ y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
                className="font-jakarta font-black text-[clamp(2.5rem,6vw,5rem)] text-ink leading-none tracking-tighter"
              >
                IBNU <span className="text-stroke">HAMBAL</span>
                <br />
                RCH<span className="text-gold">.</span>
              </motion.h2>
            </div>
            
            <p className="font-fraunces italic text-xl text-ink/60 max-w-sm leading-relaxed">
              Crafting digital experiences with precision, passion, and a healthy dose of caffeine.
            </p>

            <div className="flex flex-wrap gap-4">
              <div className="relative">
                <MagneticButton 
                  onClick={scrollToTop} 
                  variant="outline" 
                  cursorLabel="TOP"
                  className="text-xs"
                >
                  Back to Top ↑
                </MagneticButton>
                <Doodle type="arrow-right" className="absolute -left-12 top-0 w-10 h-10 rotate-[-120deg] opacity-40" color="#C5A059" delay={1} />
              </div>
              <div className="flex items-center gap-3 px-4 py-3 bg-violet/10 border-[3px] border-ink border-dashed">
                 <div className="w-2 h-2 rounded-full bg-violet animate-ping" />
                 <span className="font-jakarta font-black text-[10px] uppercase tracking-widest text-ink">
                    Available for collab
                 </span>
              </div>
            </div>
          </div>

          {/* Right Side: Social Grid */}
          <div className="grid grid-cols-2 sm:grid-cols-3 gap-4">
            <SocialLink label="GitHub" href="https://github.com/Zenixu" icon="🐙" color="bg-ink" />
            <SocialLink label="Instagram" href="https://instagram.com/aruthtale" icon="📸" color="bg-violet" />
            <SocialLink label="LinkedIn" href="#" icon="💼" color="bg-gold" />
            <SocialLink label="Twitter" href="#" icon="🐦" color="bg-blue-400" />
            <SocialLink label="Email" href="mailto:aruthtale@gmail.com" icon="✉️" color="bg-red-400" />
            <SocialLink label="Whatsapp" href="https://wa.me/6282114073679" icon="📞" color="bg-green-500" />
          </div>
        </div>
      </div>

      {/* Interactive Sticker Desk Area */}
      <div className="relative border-y-[3px] border-ink bg-[#E8E8C8] overflow-hidden group py-12">
        {/* Desk texture - Cutting Mat style */}
        <div className="absolute inset-0 opacity-[0.07] pointer-events-none"
          style={{
            backgroundImage: `
              linear-gradient(#121212 1px, transparent 1px),
              linear-gradient(90deg, #121212 1px, transparent 1px)
            `,
            backgroundSize: "40px 40px"
          }}
        />
        <div className="absolute inset-0 opacity-[0.03] pointer-events-none"
          style={{
            backgroundImage: `
              linear-gradient(#121212 2px, transparent 2px),
              linear-gradient(90deg, #121212 2px, transparent 2px)
            `,
            backgroundSize: "200px 200px"
          }}
        />

        <div className="relative max-w-[1200px] mx-auto px-6 h-[320px] md:h-[280px]">
          {/* Workspace Label - Tape Style */}
          <div className="absolute top-0 left-1/2 -translate-x-1/2 -translate-y-1/2 z-20">
            <div className="bg-[#f1f18e] border-[2px] border-ink/20 px-6 py-2 shadow-sm -rotate-1 skew-x-2">
               <span className="font-jakarta font-black text-[10px] uppercase tracking-[0.3em] text-ink/60 whitespace-nowrap">
                  Personal Workspace / Drag to explore
               </span>
            </div>
          </div>

          {/* Stickers Container */}
          <div className="relative w-full h-full" style={{ perspective: "1200px" }}>
            {stickers.map((sticker, i) => (
              <Sticker key={i} {...sticker} />
            ))}

            {/* Non-draggable decorative elements */}
            <div className="absolute bottom-8 right-12 opacity-20 pointer-events-none hidden md:block">
               <div className="w-32 h-32 border-[3px] border-ink rounded-full flex items-center justify-center rotate-12">
                  <span className="font-jakarta font-black text-[8px] uppercase tracking-widest text-center">
                    Original<br/>Coffee<br/>Stain
                  </span>
               </div>
            </div>
          </div>
        </div>
      </div>

      {/* Bottom Credit Bar */}
      <div className="bg-ink px-6 md:px-12 lg:px-20 py-8">
        <div className="max-w-[1200px] mx-auto flex flex-col md:flex-row justify-between items-center gap-6">
          <div className="flex flex-col md:flex-row items-center gap-4 md:gap-8 text-center md:text-left">
             <div className="font-jakarta font-black text-[11px] uppercase tracking-[0.25em] text-parchment flex items-center justify-center md:justify-start">
               <img src="/images/logo.png" alt="IHR Logo" className="h-4 w-auto object-contain mr-2" /> — Ibnu Hambal Rch
             </div>
             <div className="font-jakarta text-[10px] uppercase tracking-[0.2em] text-parchment/40">
               © 2025 All Rights Reserved
             </div>
          </div>

            <div className="flex flex-col items-end gap-1">
              <div className="flex items-center gap-6">
                <div className="flex items-center gap-2">
                  <div className="w-1.5 h-1.5 rounded-full bg-green-500" />
                  <span className="font-jakarta font-black text-[10px] uppercase tracking-widest text-parchment/60">
                    Fullstack Development 🌐
                  </span>
                </div>
                <div className="font-jakarta font-black text-[10px] uppercase tracking-widest text-gold">
                  React + Tailwind + Framer
                </div>
              </div>
              <div className="font-mono text-[8px] text-parchment/20 uppercase tracking-widest">
                System Time: {new Date().toLocaleTimeString('id-ID', { timeZone: 'Asia/Jakarta' })} — Status: OK
              </div>
            </div>
        </div>
      </div>

      {/* Final Accent Strip */}
      <div className="h-2 bg-gold w-full" />
    </footer>
  );
}
