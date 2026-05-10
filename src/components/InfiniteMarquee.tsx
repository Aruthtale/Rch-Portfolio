import { motion } from "framer-motion";

const techStack = [
  { name: "React", icon: "⚛️" },
  { name: "Next.js", icon: "▲" },
  { name: "TypeScript", icon: "📘" },
  { name: "Tailwind CSS", icon: "🎨" },
  { name: "Supabase", icon: "⚡" },
  { name: "PostgreSQL", icon: "🐘" },
  { name: "Framer Motion", icon: "✨" },
  { name: "DevOps", icon: "🚀" },
  { name: "Node.js", icon: "🟢" },
];

export default function InfiniteMarquee() {
  return (
    <div className="relative py-10 bg-ink border-y-[3px] border-ink overflow-hidden z-20">
      <div className="flex whitespace-nowrap">
        <motion.div
          animate={{ x: ["0%", "-50%"] }}
          transition={{
            x: {
              repeat: Infinity,
              repeatType: "loop",
              duration: 25,
              ease: "linear",
            },
          }}
          className="flex gap-16 items-center"
        >
          {[...techStack, ...techStack, ...techStack].map((tech, i) => (
            <div key={i} className="flex items-center gap-6">
              <span className="text-4xl">{tech.icon}</span>
              <span className="font-jakarta font-black text-4xl md:text-5xl text-parchment uppercase tracking-tighter">
                {tech.name}
              </span>
              <span className="text-gold/30 text-4xl mx-4">/</span>
            </div>
          ))}
        </motion.div>
      </div>
    </div>
  );
}
