import { useEffect, useState, useRef } from "react";
import { motion, useInView, useMotionValue, useTransform, useSpring, useScroll } from "framer-motion";
import { supabase, Database } from "../../lib/supabase";
import Doodle from "../Doodle";

type ProjectType = Database['public']['Tables']['projects']['Row'];

interface ProjectCardProps {
  project: ProjectType;
  index: number;
}

function ProjectCard({ project, index }: ProjectCardProps) {
  const cardRef = useRef<HTMLDivElement>(null);
  const [isHovered, setIsHovered] = useState(false);
  const [livePressed, setLivePressed] = useState(false);
  const [srcPressed, setSrcPressed] = useState(false);

  const mouseX = useMotionValue(0);
  const mouseY = useMotionValue(0);
  const rotateX = useSpring(useTransform(mouseY, [-150, 150], [8, -8]), { stiffness: 200, damping: 25 });
  const rotateY = useSpring(useTransform(mouseX, [-150, 150], [-8, 8]), { stiffness: 200, damping: 25 });

  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    const rect = cardRef.current?.getBoundingClientRect();
    if (!rect) return;
    mouseX.set(e.clientX - rect.left - rect.width / 2);
    mouseY.set(e.clientY - rect.top - rect.height / 2);
  };

  const handleMouseLeave = () => {
    mouseX.set(0);
    mouseY.set(0);
    setIsHovered(false);
  };

  const formatUrl = (url: string) => {
    if (!url) return "";
    return url.startsWith("http") ? url : `https://${url}`;
  };

  return (
    <motion.div
      ref={cardRef}
      initial={{ opacity: 0, y: 60 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.3 }}
      transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1], delay: index * 0.15 }}
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      onMouseEnter={() => setIsHovered(true)}
      style={{ perspective: 1000 }}
      className="flex-shrink-0 w-[85vw] sm:w-[420px] lg:w-[480px]"
    >
      <motion.div
        style={{ rotateX, rotateY }}
        className="border-[3px] border-ink shadow-neubrutal bg-parchment overflow-hidden group"
      >
        {/* Image */}
        <div className="relative overflow-hidden h-60 border-b-[3px] border-ink">
          <motion.img
            src={project.image}
            alt={project.title}
            className="w-full h-full object-cover grayscale contrast-125 group-hover:grayscale-0 group-hover:contrast-100 transition-all duration-700 ease-out"
            animate={{ scale: isHovered ? 1.05 : 1 }}
            transition={{ duration: 0.5 }}
          />
          <div
            className="absolute inset-0 opacity-40 mix-blend-multiply group-hover:opacity-0 transition-opacity duration-700"
            style={{ background: `linear-gradient(to bottom, #F5F5DC, ${project.accent_color})` }}
          />

          {/* Year Badge */}
          <div className="absolute top-4 left-4 bg-ink text-parchment font-jakarta font-black text-xs px-3 py-1 border-[2px] border-parchment">
            {project.year}
          </div>

          {/* Number */}
          <div className="absolute -bottom-6 -right-2 font-jakarta font-black text-[7rem] leading-none text-ink/10 select-none">
            {String(index + 1).padStart(2, "0")}
          </div>
        </div>

        {/* Content */}
        <div className="p-6">
          <div className="flex items-start justify-between mb-3">
            <div>
              <h3 className="font-jakarta font-black text-2xl text-ink leading-tight">
                {project.title}
              </h3>
              <p className="font-fraunces italic text-sm text-ink/60 mt-0.5">
                {project.subtitle}
              </p>
            </div>
            <motion.div
              className="w-3 h-3 rounded-full border-[2px] border-ink mt-2 flex-shrink-0"
              animate={{ backgroundColor: isHovered ? project.accent_color : "transparent" }}
              transition={{ duration: 0.2 }}
            />
          </div>

          <p className="font-fraunces text-sm text-ink/70 leading-relaxed mb-5 line-clamp-3">
            {project.description}
          </p>

          {/* Tags — Redesigned as Technical Specs */}
          <div className="mb-6">
            <div className="flex items-center gap-2 mb-2">
              <div className="w-2 h-2 bg-ink" />
              <span className="font-jakarta font-black text-[9px] uppercase tracking-widest text-ink/40">Technical Specifications</span>
            </div>
            <div className="flex flex-wrap gap-2">
              {project.tags.map((tag) => (
                <span
                  key={tag}
                  className="font-jakarta font-black text-[9px] uppercase tracking-tighter px-1.5 py-0.5 border-[1px] border-ink/20 text-ink/70 bg-ink/5"
                >
                  {tag}
                </span>
              ))}
            </div>
          </div>

          {/* Buttons */}
          <div className="flex items-center gap-3">
            <motion.a
              href={formatUrl(project.live_url)}
              target="_blank"
              rel="noopener noreferrer"
              data-cursor="VIEW"
              style={{ cursor: "none" }}
              animate={{
                boxShadow: livePressed ? "2px 2px 0px 0px #121212" : "6px 6px 0px 0px #121212",
                x: livePressed ? 4 : 0,
                y: livePressed ? 4 : 0,
              }}
              onMouseDown={() => setLivePressed(true)}
              onMouseUp={() => setLivePressed(false)}
              onMouseLeave={() => setLivePressed(false)}
              transition={{ duration: 0.1 }}
              className="flex-1 py-3 bg-ink text-parchment border-[3px] border-ink font-jakarta font-black text-xs uppercase tracking-widest text-center truncate px-2"
            >
              Live Demo ↗
            </motion.a>

            <motion.a
              href={formatUrl(project.source_url)}
              target="_blank"
              rel="noopener noreferrer"
              data-cursor="CODE"
              style={{ cursor: "none" }}
              animate={{
                boxShadow: srcPressed ? "2px 2px 0px 0px #121212" : "6px 6px 0px 0px #121212",
                x: srcPressed ? 4 : 0,
                y: srcPressed ? 4 : 0,
              }}
              onMouseDown={() => setSrcPressed(true)}
              onMouseUp={() => setSrcPressed(false)}
              onMouseLeave={() => setSrcPressed(false)}
              transition={{ duration: 0.1 }}
              className="flex-1 py-3 bg-parchment text-ink border-[3px] border-ink font-jakarta font-black text-xs uppercase tracking-widest text-center"
            >
              Source Code ⌥
            </motion.a>
          </div>
        </div>
      </motion.div>
    </motion.div>
  );
}

export default function Projects() {
  const sectionRef = useRef<HTMLElement>(null);
  const scrollRef = useRef<HTMLDivElement>(null);
  const isInView = useInView(sectionRef, { once: true, amount: 0.1 });
  const [isDragging, setIsDragging] = useState(false);
  const [startX, setStartX] = useState(0);
  const [scrollLeft, setScrollLeft] = useState(0);
  const [projects, setProjects] = useState<ProjectType[]>([]);
  const [loadingDb, setLoadingDb] = useState(true);

  useEffect(() => {
    const fetchProjects = async () => {
      const { data, error } = await supabase
        .from('projects')
        .select('*')
        .order('created_at', { ascending: true });
        
      if (error) {
        console.error("Error fetching projects:", error);
      }
      if (data) {
        setProjects(data as ProjectType[]);
      }
      setLoadingDb(false);
    };

    fetchProjects();
  }, []);

  // Parallax effects
  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ["start end", "end start"]
  });
  
  const y1 = useTransform(scrollYProgress, [0, 1], [150, -150]);
  const y2 = useTransform(scrollYProgress, [0, 1], [-100, 100]);

  const handleMouseDown = (e: React.MouseEvent) => {
    setIsDragging(true);
    setStartX(e.pageX - (scrollRef.current?.offsetLeft || 0));
    setScrollLeft(scrollRef.current?.scrollLeft || 0);
  };

  const handleMouseMove = (e: React.MouseEvent) => {
    if (!isDragging || !scrollRef.current) return;
    e.preventDefault();
    const x = e.pageX - (scrollRef.current.offsetLeft || 0);
    const walk = (x - startX) * 1.5;
    scrollRef.current.scrollLeft = scrollLeft - walk;
  };

  const handleMouseUp = () => setIsDragging(false);

  return (
    <section ref={sectionRef} id="work" className="bg-parchment py-24 relative overflow-hidden">
      {/* Background decoration with Parallax */}
      <motion.div 
        style={{ y: y1 }}
        className="absolute top-10 right-0 w-64 h-64 bg-violet/10 border-[3px] border-ink/10 translate-x-1/2" 
      />
      <motion.div 
        style={{ y: y2 }}
        className="absolute bottom-10 left-0 w-48 h-48 bg-gold/15 border-[3px] border-ink/10 -translate-x-1/2" 
      />

      <div className="w-full max-w-[1200px] mx-auto px-6 md:px-12 lg:px-20 mb-12">
        {/* Section Header */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
        >
          <div className="flex items-center gap-4 mb-6">
            <span className="font-jakarta font-black text-xs uppercase tracking-[0.3em] text-violet">
              03 / Work
            </span>
            <div className="flex-1 h-[2px] bg-ink/20" />
          </div>

          <div className="flex flex-col md:flex-row md:items-end md:justify-between gap-6">
            <h2 className="relative font-jakarta font-black text-[clamp(3rem,7vw,6rem)] text-ink leading-none tracking-tighter">
              SELECTED{" "}
              <span className="text-stroke block md:inline">WORK</span>
              <Doodle type="scribble" className="absolute -bottom-6 left-0 w-32 h-8" color="#6B5B95" delay={0.5} />
            </h2>

            <p className="font-fraunces italic text-ink/60 text-lg max-w-sm">
              A collection of projects I've built with love, code, and too much caffeine.
            </p>
          </div>
        </motion.div>
      </div>

      {/* Horizontal Scroll */}
      <div
        ref={scrollRef}
        className={`horizontal-scroll-container flex gap-6 overflow-x-auto pb-8 px-6 md:px-12 lg:px-20 select-none`}
        style={{
          scrollbarWidth: "none",
          msOverflowStyle: "none",
          cursor: isDragging ? "grabbing" : "grab",
        }}
        onMouseDown={handleMouseDown}
        onMouseMove={handleMouseMove}
        onMouseUp={handleMouseUp}
        onMouseLeave={handleMouseUp}
      >
        {/* Spacer */}
        <div className="flex-shrink-0 w-4 md:w-[calc((100vw-1280px)/2)]" />

        {loadingDb ? (
          <div className="flex-shrink-0 w-[85vw] sm:w-[420px] lg:w-[480px] h-96 flex items-center justify-center border-[3px] border-ink border-dashed">
             <span className="font-jakarta font-black text-ink uppercase tracking-widest animate-pulse">Loading Database...</span>
          </div>
        ) : (
          projects.map((project, index) => (
            <ProjectCard key={project.id} project={project} index={index} />
          ))
        )}

        {/* More coming soon card */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={isInView ? { opacity: 1 } : {}}
          transition={{ delay: 0.8 }}
          className="flex-shrink-0 w-[280px] flex items-center justify-center border-[3px] border-dashed border-ink/40 bg-ink/5"
        >
          <div className="text-center p-8">
            <div className="text-4xl mb-4">🚀</div>
            <p className="font-jakarta font-black text-sm uppercase tracking-wider text-ink/50">
              More Coming
              <br />
              Soon
            </p>
          </div>
        </motion.div>

        <div className="flex-shrink-0 w-12" />
      </div>

      {/* Scroll hint */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={isInView ? { opacity: 1 } : {}}
        transition={{ delay: 1 }}
        className="flex items-center justify-center gap-3 mt-4 text-ink/40"
      >
        <motion.span
          animate={{ x: [0, 8, 0] }}
          transition={{ duration: 1.5, repeat: Infinity, ease: "easeInOut" }}
          className="text-lg"
        >
          →
        </motion.span>
        <span className="font-jakarta text-xs uppercase tracking-widest">
          Drag to explore
        </span>
        <motion.span
          animate={{ x: [0, 8, 0] }}
          transition={{ duration: 1.5, repeat: Infinity, ease: "easeInOut", delay: 0.3 }}
          className="text-lg"
        >
          →
        </motion.span>
      </motion.div>
    </section>
  );
}
