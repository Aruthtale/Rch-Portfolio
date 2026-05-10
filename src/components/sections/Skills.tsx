import { useRef } from "react";
import { motion, useInView } from "framer-motion";

const techStack = [
  { name: "React", icon: "⚛️", accent: "#61DAFB", tag: "Frontend" },
  { name: "Next.js", icon: "▲", accent: "#121212", tag: "Framework" },
  { name: "TypeScript", icon: "📘", accent: "#3178C6", tag: "Language" },
  { name: "HTML5", icon: "🧡", accent: "#E34F26", tag: "Core" },
  { name: "CSS3", icon: "💙", accent: "#1572B6", tag: "Core" },
  { name: "JavaScript", icon: "💛", accent: "#F7DF1E", tag: "Language" },
  { name: "Python", icon: "🐍", accent: "#3776AB", tag: "Language" },
  { name: "PHP", icon: "🐘", accent: "#777BB4", tag: "Language" },
  { name: "Laravel", icon: "🔴", accent: "#FF2D20", tag: "Framework" },
  { name: "Supabase", icon: "⚡", accent: "#3ECF8E", tag: "Database" },
  { name: "PostgreSQL", icon: "🐘", accent: "#336791", tag: "Database" },
  { name: "Tailwind", icon: "🎨", accent: "#38B2AC", tag: "Styling" },
];

const tools = [
  { name: "Antigravity", icon: "🛸", accent: "#6B5B95", tag: "AI Tool" },
  { name: "OpenClaw", icon: "🦞", accent: "#EF4444", tag: "AI Tool" },
  { name: "Gemini CLI", icon: "♊", accent: "#8E75C2", tag: "AI Tool" },
  { name: "Vercel", icon: "▲", accent: "#121212", tag: "Hosting" },
  { name: "Figma", icon: "🎨", accent: "#F24E1E", tag: "Design" },
  { name: "VS Code", icon: "💻", accent: "#007ACC", tag: "IDE" },
  { name: "Git", icon: "🐙", accent: "#F05032", tag: "Version" },
  { name: "DevOps", icon: "🚀", accent: "#6B5B95", tag: "Workflow" },
  { name: "Framer", icon: "✨", accent: "#FF0055", tag: "Motion" },
];

export default function Skills() {
  const sectionRef = useRef<HTMLElement>(null);
  const isInView = useInView(sectionRef, { once: true, amount: 0.1 });

  return (
    <section ref={sectionRef} id="skills" className="relative bg-parchment py-24 overflow-hidden border-y-[3px] border-ink">
      <div className="w-full max-w-[1200px] mx-auto px-6 md:px-12 lg:px-20 relative z-10 mb-16">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.5 }}
          className="flex flex-col md:flex-row md:items-end justify-between gap-8"
        >
          <div>
            <div className="flex items-center gap-4 mb-6">
              <span className="font-jakarta font-black text-xs uppercase tracking-[0.3em] text-violet">
                02 / Skills
              </span>
              <div className="flex-1 h-[2px] bg-ink/20" />
            </div>
            <h2 className="font-jakarta font-black text-[clamp(2.5rem,7vw,5rem)] text-ink leading-none tracking-tighter">
              TECH STACK <br />
              <span className="text-stroke">& TOOLS</span>
            </h2>
          </div>
          <div className="max-w-sm">
             <div className="p-4 border-2 border-dashed border-ink/20 bg-parchment">
                <p className="font-fraunces italic text-lg text-ink/60">
                   "Mastering the tools of today to build the architecture of tomorrow."
                </p>
             </div>
          </div>
        </motion.div>
      </div>

      <div className="space-y-6">
        {/* Row 1: Tech Stack — Moving Right to Left */}
        <div className="relative flex overflow-hidden py-4">
          <motion.div
            animate={{ x: ["0%", "-50%"] }}
            transition={{
              x: { repeat: Infinity, repeatType: "loop", duration: 35, ease: "linear" },
            }}
            className="flex gap-6 px-3"
          >
            {[...techStack, ...techStack].map((skill, i) => (
              <SkillCard key={`tech-${i}`} skill={skill} />
            ))}
          </motion.div>
        </div>

        {/* Row 2: Tools — Moving Left to Right */}
        <div className="relative flex overflow-hidden py-4">
          <motion.div
            animate={{ x: ["-50%", "0%"] }}
            transition={{
              x: { repeat: Infinity, repeatType: "loop", duration: 30, ease: "linear" },
            }}
            className="flex gap-6 px-3"
          >
            {[...tools, ...tools].map((skill, i) => (
              <SkillCard key={`tool-${i}`} skill={skill} />
            ))}
          </motion.div>
        </div>
      </div>
    </section>
  );
}

function SkillCard({ skill }: { skill: any }) {
  return (
    <motion.div
      whileHover={{ 
        y: -12, 
        scale: 1.05,
        boxShadow: `12px 12px 0px 0px ${skill.accent === '#121212' ? '#C5A059' : skill.accent}`,
        borderColor: skill.accent === '#121212' ? '#121212' : skill.accent,
        zIndex: 50
      }}
      className="flex-shrink-0 w-[180px] md:w-[220px] p-8 bg-parchment border-[3px] border-ink shadow-neubrutal-sm transition-colors duration-300 group cursor-none relative"
      data-cursor="TECH"
    >
      <div className="flex flex-col items-center text-center gap-6">
        <div className="text-5xl group-hover:scale-110 transition-transform duration-300">
          {skill.icon}
        </div>
        <div>
          <h3 className="font-jakarta font-black text-xl text-ink whitespace-nowrap">
            {skill.name}
          </h3>
          <span className="font-jakarta font-black text-[10px] uppercase tracking-widest text-ink/30 mt-1 block">
            {skill.tag}
          </span>
        </div>
      </div>
    </motion.div>
  );
}
