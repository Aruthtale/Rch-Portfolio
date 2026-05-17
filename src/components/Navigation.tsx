import { useState, useEffect, useRef } from "react";
import { motion, AnimatePresence, useMotionValue, useSpring } from "framer-motion";
import Doodle from "./Doodle";

const navLinks = [
  { label: "ABOUT", href: "#about" },
  { label: "SKILLS", href: "#skills" },
  { label: "WORK", href: "#work" },
  { label: "CONTACT", href: "#contact" },
];

function MagneticNavLink({ label, href }: { label: string; href: string }) {
  const ref = useRef<HTMLAnchorElement>(null);
  const [hovered, setHovered] = useState(false);

  const x = useMotionValue(0);
  const y = useMotionValue(0);
  const springX = useSpring(x, { stiffness: 300, damping: 25 });
  const springY = useSpring(y, { stiffness: 300, damping: 25 });

  const handleMouseMove = (e: React.MouseEvent) => {
    const el = ref.current;
    if (!el) return;
    const rect = el.getBoundingClientRect();
    const cx = rect.left + rect.width / 2;
    const cy = rect.top + rect.height / 2;
    x.set((e.clientX - cx) * 0.35);
    y.set((e.clientY - cy) * 0.35);
  };

  const handleMouseLeave = () => {
    x.set(0);
    y.set(0);
    setHovered(false);
  };

  return (
    <motion.a
      ref={ref}
      href={href}
      onMouseMove={handleMouseMove}
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={handleMouseLeave}
      style={{ x: springX, y: springY, cursor: "none" }}
      data-cursor="GO"
      className="relative flex flex-col items-center font-jakarta font-bold text-lg uppercase tracking-widest text-ink hover:text-violet transition-colors duration-200 select-none"
    >
      {label}
      <AnimatePresence>
        {hovered && (
          <motion.span
            key="dot"
            initial={{ scale: 0, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            exit={{ scale: 0, opacity: 0 }}
            transition={{ type: "spring", stiffness: 400, damping: 20 }}
            className="absolute -bottom-2 left-1/2 -translate-x-1/2 w-1.5 h-1.5 rounded-full bg-gold"
          />
        )}
      </AnimatePresence>
    </motion.a>
  );
}

export default function Navigation() {
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 60);
    window.addEventListener("scroll", onScroll);
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <motion.header
      initial={{ y: -100, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
      className="fixed top-0 left-0 right-0 z-[9990] flex justify-center pt-5 px-4"
    >
      {/* Floating Dock */}
      <motion.nav
        className={`
          relative flex items-center justify-between gap-6
          px-6 py-3 border-2 border-ink
          shadow-[4px_4px_0px_0px_#121212]
          backdrop-blur-md transition-all duration-300 w-full max-w-4xl
          ${scrolled
            ? "bg-parchment/85"
            : "bg-parchment/70"
          }
        `}
      >
        {/* Logo */}
          <motion.a
            href="#"
            className="relative select-none flex-shrink-0 flex items-center justify-center"
            style={{ cursor: "none" }}
            whileHover={{ scale: 1.06 }}
            data-cursor="HOME"
          >
            <img src="/images/logo.png" alt="IHR Logo" className="h-8 w-auto object-contain" />
            <Doodle type="underline" className="absolute -bottom-1 left-0 w-full h-1 opacity-40" color="#6B5B95" delay={0.8} />
          </motion.a>

        {/* Desktop Links */}
        <div className="hidden md:flex items-center gap-8">
          {navLinks.map((link) => (
            <MagneticNavLink key={link.href} label={link.label} href={link.href} />
          ))}
        </div>

        {/* CTA */}
        <div className="hidden md:block flex-shrink-0">
          <motion.a
            href="#contact"
            data-cursor="HIRE ME"
            style={{ cursor: "none" }}
            whileHover={{ x: -3, y: -3, boxShadow: "8px 8px 0px 0px #121212" }}
            whileTap={{ x: 2, y: 2, boxShadow: "2px 2px 0px 0px #121212" }}
            className="font-jakarta font-black text-sm uppercase tracking-wider px-5 py-2.5 bg-violet text-parchment border-[2px] border-ink shadow-[4px_4px_0px_0px_#121212] transition-all duration-150 inline-block"
          >
            Hire Me
          </motion.a>
        </div>

        {/* Mobile Toggle */}
        <button
          className="md:hidden flex flex-col gap-1.5 p-2"
          style={{ cursor: "none" }}
          onClick={() => setMenuOpen(!menuOpen)}
          aria-label="Toggle menu"
        >
          <motion.span
            animate={{ rotate: menuOpen ? 45 : 0, y: menuOpen ? 8 : 0 }}
            className="block w-6 h-[3px] bg-ink origin-center"
          />
          <motion.span
            animate={{ opacity: menuOpen ? 0 : 1 }}
            className="block w-6 h-[3px] bg-ink"
          />
          <motion.span
            animate={{ rotate: menuOpen ? -45 : 0, y: menuOpen ? -8 : 0 }}
            className="block w-6 h-[3px] bg-ink origin-center"
          />
        </button>
      </motion.nav>

      {/* Mobile Menu */}
      <AnimatePresence>
        {menuOpen && (
          <motion.div
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: "auto", opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ duration: 0.3, ease: "easeInOut" }}
            className="absolute top-full left-4 right-4 mt-2 bg-parchment/95 backdrop-blur-md border-2 border-ink shadow-[4px_4px_0px_0px_#121212] overflow-hidden md:hidden"
          >
            <div className="px-6 py-6 flex flex-col gap-5">
              {navLinks.map((link) => (
                <a
                  key={link.href}
                  href={link.href}
                  onClick={() => setMenuOpen(false)}
                  style={{ cursor: "none" }}
                  aria-label={`Navigate to ${link.label}`}
                  className="font-jakarta font-black text-2xl uppercase text-ink hover:text-violet transition-colors"
                >
                  {link.label}
                </a>
              ))}
              <a
                href="#contact"
                onClick={() => setMenuOpen(false)}
                style={{ cursor: "none" }}
                className="mt-2 font-jakarta font-black text-sm uppercase tracking-wider px-5 py-3 bg-violet text-parchment border-[2px] border-ink shadow-[4px_4px_0px_0px_#121212] text-center"
              >
                Hire Me
              </a>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.header>
  );
}
