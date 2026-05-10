import { useRef, useState } from "react";
import { motion, useInView, useDragControls } from "framer-motion";
import MagneticButton from "../MagneticButton";

interface StickerProps {
  emoji: string;
  label: string;
  href: string;
  color: string;
  rotation: number;
  initialPos: { x: number; y: number };
  cursorLabel?: string;
}

function Sticker({ emoji, label, href, color, rotation, initialPos, cursorLabel = "OPEN" }: StickerProps) {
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
      initial={{ x: initialPos.x, y: initialPos.y, rotate: rotation, scale: 0, opacity: 0 }}
      animate={{ x: initialPos.x, y: initialPos.y, rotate: rotation, scale: 1, opacity: 1 }}
      transition={{ type: "spring", stiffness: 200, damping: 18, delay: 0.2 }}
      whileHover={{ scale: 1.12, rotate: rotation + 4, zIndex: 10 }}
      whileDrag={{ scale: 1.15, rotate: 0, zIndex: 20 }}
      whileTap={{ scale: 0.95 }}
      data-cursor={cursorLabel}
      style={{ cursor: "none", position: "absolute" }}
      className={`
        sticker inline-flex flex-col items-center justify-center gap-2
        w-24 h-24 border-[3px] border-ink shadow-neubrutal-sm
        font-jakarta font-black text-xs uppercase tracking-wider
        text-ink ${color} select-none
      `}
      aria-label={`Open ${label}`}
    >
      <span className="text-3xl" aria-hidden="true">{emoji}</span>
      <span className="text-[9px] text-center leading-tight">{label}</span>
    </motion.a>
  );
}

export default function Contact() {
  const sectionRef = useRef<HTMLElement>(null);
  const isInView = useInView(sectionRef, { once: true, amount: 0.2 });
  const [formData, setFormData] = useState({ name: "", email: "", message: "" });
  const [sent, setSent] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setSent(true);
    setTimeout(() => setSent(false), 3000);
    setFormData({ name: "", email: "", message: "" });
  };

  return (
    <section ref={sectionRef} id="contact" className="bg-parchment paper-lines overflow-hidden">
      {/* Main contact form area */}
      <div className="w-full max-w-[1200px] mx-auto px-6 md:px-12 lg:px-20 py-24 relative">
        {/* Decorative background doodles/elements */}
        <div className="absolute top-0 right-0 pointer-events-none opacity-10">
          <svg width="300" height="300" viewBox="0 0 200 200" className="rotate-12">
            <path d="M20,100 Q50,20 100,100 T180,100" fill="none" stroke="currentColor" strokeWidth="4" className="text-violet" />
            <circle cx="150" cy="50" r="20" fill="none" stroke="currentColor" strokeWidth="2" className="text-gold" />
          </svg>
        </div>

        {/* Section Header */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.7 }}
          className="mb-16"
        >
          <div className="flex items-center gap-4 mb-6">
            <span className="font-jakarta font-black text-xs uppercase tracking-[0.3em] text-violet">
              04 / Contact
            </span>
            <div className="flex-1 h-[2px] bg-ink/20" />
          </div>

          <h2 className="font-jakarta font-black text-[clamp(3rem,8vw,7rem)] text-ink leading-none tracking-tighter">
            LET'S{" "}
            <span className="text-violet">BUILD</span>
            <br />
            TOGETHER
            <span className="text-gold">.</span>
          </h2>
        </motion.div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16">
          {/* Left — Contact Info */}
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            animate={isInView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1], delay: 0.15 }}
            className="space-y-12"
          >
            <p className="font-fraunces italic text-xl text-ink/80 leading-relaxed">
              Have a project in mind? Want to collaborate? Or just want to talk about{" "}
              <span className="text-violet font-black not-italic">modern tech</span> and{" "}
              <span className="text-gold font-black not-italic">digital strategy</span>?
              <br />
              <br />
              I'm all ears — and my inbox is always open.
            </p>

            {/* Contact Cards — Spiced up with Tape and Editorial style */}
            <div className="space-y-8">
              {[
                { icon: "✉️", label: "Email", value: "aruthtale@gmail.com", href: "mailto:aruthtale@gmail.com", tapeColor: "bg-gold/40" },
                { icon: "🐙", label: "GitHub", value: "github.com/Zenixu", href: "https://github.com/Zenixu", tapeColor: "bg-violet/30" },
                { icon: "📍", label: "Location", value: "Cianjur, West Java, Indonesia", href: "#", tapeColor: "bg-parchment/60" },
              ].map((item, i) => (
                <motion.a
                  key={item.label}
                  href={item.href}
                  target={item.href !== "#" ? "_blank" : undefined}
                  rel="noopener noreferrer"
                  data-cursor="OPEN"
                  style={{ cursor: "none" }}
                  whileHover={{ x: 8, boxShadow: "12px 12px 0px 0px #121212" }}
                  transition={{ duration: 0.2 }}
                  className="flex items-center gap-6 p-6 bg-parchment border-[3px] border-ink shadow-neubrutal-sm group relative"
                >
                  {/* Tape decoration */}
                  <div className={`tape w-16 h-5 -top-3 -left-2 rotate-[-5deg] ${item.tapeColor} opacity-80`} />
                  
                  <span className="text-4xl flex-shrink-0 grayscale group-hover:grayscale-0 transition-all transform group-hover:scale-110 duration-300">
                    {item.icon}
                  </span>
                  
                  <div className="relative z-10 flex-1">
                    <div className="font-jakarta text-[10px] font-black uppercase tracking-[0.2em] text-violet mb-1">
                      {item.label}
                    </div>
                    <div className="font-jakarta font-black text-lg md:text-xl text-ink group-hover:text-violet transition-colors break-all">
                      {item.value}
                    </div>
                  </div>
                  
                  {/* Decorative stamp on hover */}
                  <div className="absolute right-4 top-1/2 -translate-y-1/2 opacity-0 group-hover:opacity-100 transition-opacity rotate-12 bg-gold text-ink text-[10px] font-black px-2 py-1 border-2 border-ink hidden sm:block">
                    CONNECT
                  </div>
                </motion.a>
              ))}
            </div>

            {/* Availability Badge */}
            <div className="inline-flex items-center gap-4 px-6 py-4 bg-ink border-[3px] border-ink shadow-neubrutal text-parchment group">
              <div className="relative flex h-3 w-3">
                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-green-400 opacity-75"></span>
                <span className="relative inline-flex rounded-full h-3 w-3 bg-green-500"></span>
              </div>
              <span className="font-jakarta font-black text-xs uppercase tracking-[0.2em]">
                Status: <span className="text-gold">Active</span> — Available for Freelance
              </span>
            </div>
          </motion.div>

          {/* Right — Contact Form */}
          <motion.div
            initial={{ opacity: 0, x: 50 }}
            animate={isInView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1], delay: 0.25 }}
            className="relative"
          >
            {/* Form decorative "paper clip" */}
            <div className="absolute -top-4 left-10 w-8 h-16 border-[4px] border-ink rounded-full z-20 hidden md:block opacity-20 rotate-12" />
            
            <form
              onSubmit={handleSubmit}
              className="border-[3px] border-ink shadow-neubrutal bg-parchment p-8 space-y-8 relative z-10"
            >
              {/* Noise texture for the form paper */}
              <div className="absolute inset-0 opacity-[0.03] pointer-events-none bg-noise" />

              <div className="space-y-2">
                <label className="font-jakarta font-black text-xs uppercase tracking-widest text-ink/60 flex items-center gap-2">
                  <span className="w-1.5 h-1.5 rounded-full bg-violet" />
                  Your Name
                </label>
                <input
                  type="text"
                  value={formData.name}
                  onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                  placeholder="What should I call you?"
                  required
                  style={{ cursor: "text" }}
                  className="w-full px-5 py-4 bg-white border-[3px] border-ink font-jakarta font-bold text-ink placeholder:text-ink/20 focus:outline-none focus:border-violet focus:shadow-[6px_6px_0px_0px_#6B5B95] transition-all"
                />
              </div>

              <div className="space-y-2">
                <label className="font-jakarta font-black text-xs uppercase tracking-widest text-ink/60 flex items-center gap-2">
                  <span className="w-1.5 h-1.5 rounded-full bg-gold" />
                  Email Address
                </label>
                <input
                  type="email"
                  value={formData.email}
                  onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                  placeholder="where_can_i_reach_you@mail.com"
                  required
                  style={{ cursor: "text" }}
                  className="w-full px-5 py-4 bg-white border-[3px] border-ink font-jakarta font-bold text-ink placeholder:text-ink/20 focus:outline-none focus:border-gold focus:shadow-[6px_6px_0px_0px_#C5A059] transition-all"
                />
              </div>

              <div className="space-y-2">
                <label className="font-jakarta font-black text-xs uppercase tracking-widest text-ink/60 flex items-center gap-2">
                  <span className="w-1.5 h-1.5 rounded-full bg-ink" />
                  Message
                </label>
                <textarea
                  value={formData.message}
                  onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                  placeholder="Briefly describe your project or idea..."
                  required
                  rows={6}
                  style={{ cursor: "text" }}
                  className="w-full px-5 py-4 bg-white border-[3px] border-ink font-jakarta font-bold text-ink placeholder:text-ink/20 focus:outline-none focus:border-ink focus:shadow-[6px_6px_0px_0px_#121212] transition-all resize-none"
                />
              </div>

              <MagneticButton
                variant="default"
                cursorLabel="SEND"
                className="w-full py-5 text-lg font-black"
                onClick={() => {}}
              >
                {sent ? "✓ DISPATCHED!" : "SEND DISPATCH →"}
              </MagneticButton>
              
              <p className="font-jakarta text-[10px] text-center uppercase tracking-widest text-ink/40 mt-4">
                Encryption Status: <span className="text-green-600 font-bold">Secure</span>
              </p>
            </form>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
