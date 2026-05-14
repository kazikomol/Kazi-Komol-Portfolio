import React, { useRef, useState } from 'react';
import { motion, useScroll, useTransform, useMotionValue, useSpring } from 'framer-motion';
import project1Img from '../assets/Project-1.png';
import project2Img from '../assets/Project-2.png';
import project3Img from '../assets/Project-3.png';

const ProjectCard = ({ title, description, link, stack, year, imageSrc }) => {
  const cardRef = useRef(null);
  const { scrollYProgress } = useScroll({
    target: cardRef,
    offset: ["start end", "end start"]
  });

  const y = useTransform(scrollYProgress, [0, 1], ["-15%", "15%"]);
  const mouseX = useMotionValue(0);
  const mouseY = useMotionValue(0);
  const smoothX = useSpring(mouseX, { damping: 50, stiffness: 400 });
  const smoothY = useSpring(mouseY, { damping: 50, stiffness: 400 });
  const [isHovered, setIsHovered] = useState(false);

  const handleMouseMove = (e) => {
    if (!cardRef.current) return;
    const rect = cardRef.current.getBoundingClientRect();
    mouseX.set(e.clientX - rect.left);
    mouseY.set(e.clientY - rect.top);
  };

  return (
    <motion.div 
      ref={cardRef}
      onMouseMove={handleMouseMove}
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
      initial={{ opacity: 0, y: 100 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-100px" }}
      transition={{ duration: 1.2, ease: [0.22, 1, 0.36, 1] }}
      className="group relative glass-dark rounded-[2.5rem] p-12 border border-white/5 overflow-hidden transition-all duration-700 hover:border-brand-emerald/40 hover:shadow-[0_0_100px_rgba(16,185,129,0.1)]"
    >
      <motion.div 
        className="absolute inset-0 pointer-events-none z-0"
        animate={{ opacity: isHovered ? 1 : 0 }}
        style={{
          background: useTransform(
            () => `radial-gradient(1000px circle at ${smoothX.get()}px ${smoothY.get()}px, rgba(16, 185, 129, 0.08), transparent 40%)`
          )
        }}
      />
      
      <div className="grid lg:grid-cols-2 gap-16 items-center relative z-10">
        <div className="space-y-8">
          <div className="flex items-center gap-4">
            <span className="text-[10px] font-black text-brand-emerald tracking-[0.5em] uppercase px-3 py-1 bg-brand-emerald/10 rounded-full">{year}</span>
            <div className="h-[1px] flex-grow bg-white/5"></div>
          </div>
          
          <h3 className="text-4xl md:text-5xl font-black tracking-tighter leading-none group-hover:text-brand-emerald transition-colors duration-500 uppercase">{title}</h3>
          
          <p className="text-gray-400 text-lg leading-relaxed">
            {description}
          </p>

          <div className="flex flex-wrap gap-2">
            {stack.split(',').map((item, i) => (
              <span key={i} className="text-[10px] font-bold text-gray-500 uppercase tracking-widest border border-white/5 px-4 py-1.5 rounded-full">{item.trim()}</span>
            ))}
          </div>

          <div className="pt-4">
            <a target='_blank' rel="noopener noreferrer" className="inline-flex items-center gap-4 text-white font-black text-xs tracking-[0.3em] uppercase group/link interactive" href={link}>
              <span className="relative">
                LAUNCH CASE STUDY
                <span className="absolute -bottom-2 left-0 w-0 h-[2px] bg-brand-emerald group-hover/link:w-full transition-all duration-500"></span>
              </span>
              <div className="w-10 h-10 rounded-full border border-white/10 flex items-center justify-center group-hover/link:border-brand-emerald group-hover/link:bg-brand-emerald group-hover/link:text-white transition-all duration-500">
                <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path d="M14 5l7 7m0 0l-7 7m7-7H3" strokeLinecap="round" strokeLinejoin="round" strokeWidth="2"></path></svg>
              </div>
            </a>
          </div>
        </div>

        <div className="aspect-[16/10] bg-[#0B1118] rounded-3xl shadow-2xl overflow-hidden relative border border-white/5 group-hover:border-brand-emerald/20 transition-all duration-700">
          <motion.img
            style={{ y, scale: 1.2 }}
            className="w-full h-full object-cover grayscale group-hover:grayscale-0 group-hover:scale-105 transition-all duration-1000 ease-expo"
            src={imageSrc}
          />
          <div className="absolute inset-0 bg-gradient-to-t from-brand-dark/80 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-700"></div>
        </div>
      </div>
    </motion.div>
  );
};

const Projects = () => {
  const projects = [
    {
      title: "DigiTools Platform",
      description: "A high-performance marketplace for digital collectibles with real-time trading analytics and seamless wallet integration.",
      link: "https://digitoolsssplatform.netlify.app/",
      stack: "React, Tailwindcss, DaisyUI, GSAP",
      year: "2026",
      imageSrc: project1Img
    },
    {
      title: "Job Tracker Pro",
      description: "Intuitive career management suite designed to organize application workflows and automate status monitoring for developers.",
      link: "https://kazikomol.github.io/B-13-Assingnment-4/",
      stack: "JavaScript, Tailwind, Framer Motion",
      year: "2025",
      imageSrc: project2Img
    },
    {
      title: "Github Issue Manager",
      description: "Modern dashboard for managing repositories and tracking issues with a focus on developer productivity and clean UI.",
      link: "https://kazikomol.github.io/b13-assignment-5/",
      stack: "Html, Tailwindcss, JavaScript",
      year: "2026",
      imageSrc: project3Img
    }
  ];

  return (
    <section className="py-32 px-6 relative" id="projects">
      <div className="max-w-7xl mx-auto">
        <div className="flex flex-col items-center mb-24 text-center">
          <div className="inline-flex items-center space-x-4 mb-6">
            <span className="w-12 h-[1px] bg-brand-emerald"></span>
            <span className="text-brand-emerald uppercase tracking-[0.3em] text-[10px] font-bold">Featured Work</span>
            <span className="w-12 h-[1px] bg-brand-emerald"></span>
          </div>
          <h2 className="text-5xl md:text-6xl font-black tracking-tighter uppercase">SELECTED <span className="text-brand-emerald">PROJECTS</span></h2>
        </div>
        
        <div className="grid grid-cols-1 gap-32">
          {projects.map((project, index) => (
            <ProjectCard key={index} {...project} />
          ))}
        </div>
      </div>
    </section>
  );
};

export default Projects;
