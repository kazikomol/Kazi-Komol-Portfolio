import React, { useRef, useState } from 'react';
import { motion, useScroll, useTransform, useMotionValue, useSpring, AnimatePresence } from 'framer-motion';
import studynookImg from '../assets/studynook-cover.svg';
import turfhubImg from '../assets/turfhub-cover.svg';
import project1Img from '../assets/Project-1.png';
import project2Img from '../assets/Project-2.png';
import project3Img from '../assets/Project-3.png';
import ProjectModal from './ProjectModal';


const ProjectCard = ({ project, onOpenModal }) => {
  const { title, description, link, stack, year, imageSrc } = project;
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
      className="group relative glass-dark rounded-[2.5rem] p-8 sm:p-12 border border-white/5 overflow-hidden transition-all duration-700 hover:border-brand-emerald/40 hover:shadow-[0_0_100px_rgba(16,185,129,0.1)]"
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

      <div className="grid lg:grid-cols-2 gap-12 lg:gap-16 items-center relative z-10">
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

          <div className="pt-4 flex flex-wrap items-center gap-6">
            <button
              onClick={() => onOpenModal(project)}
              className="inline-flex items-center gap-3 px-6 py-3.5 bg-brand-emerald/10 hover:bg-brand-emerald text-brand-emerald hover:text-black font-black text-xs tracking-[0.25em] uppercase rounded-full border border-brand-emerald/30 transition-all duration-500 interactive group/btn shadow-[0_0_20px_rgba(16,185,129,0.1)]"
            >
              <span>About Project</span>
              <svg className="w-4 h-4 transform group-hover/btn:translate-x-1 transition-transform" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M13 16h-1v-4h-1m1-4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
              </svg>
            </button>

            <a target='_blank' rel="noopener noreferrer" className="inline-flex items-center gap-4 text-white font-black text-xs tracking-[0.3em] uppercase group/link interactive" href={link}>
              <span className="relative">
                {project.linkLabel || 'Launch Demo'}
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
            alt={title}
          />
          <div className="absolute inset-0 bg-gradient-to-t from-brand-dark/80 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-700"></div>
        </div>
      </div>
    </motion.div>
  );
};

const Projects = () => {
  const [selectedProject, setSelectedProject] = useState(null);

  const projects = [
    {
      title: "StudyNook",
      tagline: "A full-stack study room booking system — browse rooms, book a time slot, and manage your bookings and listings.",
      description: "StudyNook is a complete booking application built with Next.js, Node.js, Express.js, and MongoDB, deployed live on Vercel. It includes REST API endpoints for room listings and bookings, authentication with Better Auth, Google OAuth, and JWT-based HTTP-only cookies, and a responsive interface with search and filters.",
      features: [
        "Room Listings: Browse study rooms with search and filter functionality.",
        "Booking with Conflict Checks: Time-conflict detection prevents double-booking the same room.",
        "My Bookings & My Listings: Signed-in users manage their own bookings and room listings.",
        "Authentication: Better Auth with Google OAuth and JWT-based HTTP-only cookies, including auth validation.",
        "Full-Stack Architecture: Separate Next.js client and Node.js/Express server, both on GitHub."
      ],
      challenges: "The core challenge was preventing double-bookings: booking requests are checked against existing reservations for the same room and time slot on the server before they are confirmed, so two users cannot reserve the same slot.",
      link: "https://studynook-a9.vercel.app/",
      github: "https://github.com/kazikomol/studynook-a9",
      githubLabel: "GitHub — Client",
      githubServer: "https://github.com/kazikomol/studynook-server",
      stack: "Next.js, Node.js, Express.js, MongoDB, Better Auth, JWT, Tailwind CSS, HeroUI",
      year: "2026",
      imageSrc: studynookImg
    },
    {
      title: "Tiles Gallery",
      tagline: "An interactive web application to explore, filter, and manage modern tile and surface collections.",
      description: "Tiles Gallery provides a digital showcase for interior designers, homeowners, and contractors to browse tile categories, view material specifications, and save favorites in a responsive, modern web platform.",
      features: [
        "Search & Filter: Search tiles by name, material, category, finish, and price range.",
        "User Authentication: Secure email/password and Google login powered by Better Auth.",
        "Responsive & Interactive UI: Modern layout built with smooth animations and responsive components.",
        "Material Specifications: View detailed specifications and finishes for each tile product."
      ],
      challenges: "Combining rich tile imagery with fast browsing meant keeping search and filtering responsive while the gallery stays visual — solved with a clean category/filter structure and animated, lightweight cards.",
      link: "https://tiles-gallery-a8-three.vercel.app",
      github: "https://github.com/kazikomol/Tiles-Gallery-A8",
      stack: "Next.js, JavaScript, Tailwind CSS, DaisyUI, HeroUI, Better Auth, Framer Motion",
      year: "2026",
      imageSrc: project1Img
    },
    {
      title: "TurfHub",
      tagline: "UI/UX design and product analysis for a sports turf booking platform (team project).",
      description: "TurfHub is a team UI/UX project for booking sports turfs. We analyzed requirements, defined the core features and user flows, and designed wireframes and an interactive prototype in Figma.",
      features: [
        "Requirement Analysis: Defined core features for turf discovery and booking as a team.",
        "User Flows: Mapped the booking journey from finding a turf to confirming a slot.",
        "Wireframing: Low-fidelity layouts to validate structure before visual design.",
        "Interactive Prototype: Clickable Figma prototype of the main screens and flows."
      ],
      challenges: "The challenge was turning a booking idea into a flow a first-time user can finish without help — keeping turf selection, time-slot choice, and confirmation to a small number of clear steps.",
      link: "https://www.figma.com/proto/qagbpSZd0AmyHqNR0LgWJ5/TurfHub?node-id=328-3861&t=N1a6fhPfnBiTuhNe-1&starting-point-node-id=328%3A3861",
      linkLabel: "View Prototype",
      github: "https://docs.google.com/document/d/1WZwDjxyr6pc1jpmqzCHID60ZX2pEywaHrrm_yr3RPy8/edit?usp=sharing",
      githubLabel: "Project Document",
      stack: "Figma, Google Stitch, UI/UX Design, User Flows, Wireframing, Prototyping",
      year: "2026",
      imageSrc: turfhubImg
    },
    {
      title: "Dragon News Next",
      tagline: "A responsive, modern news platform with categorized articles, breaking headlines, and localized updates.",
      description: "Dragon News provides an intuitive digital reading experience for staying informed with categorized coverage — International, National, Sports, Business, Tech, and more — built with modern performance and scalability in mind.",
      features: [
        "Categorized News Feed: Explore news by categories such as International, National, Sports, Business, and Tech.",
        "Breaking Headlines: Top ticker/banner highlighting critical breaking news and updates.",
        "Fully Responsive UI: Optimized viewing experience across mobile, tablet, and desktop screens.",
        "Detailed News View: Dedicated pages for in-depth article reading with media integration.",
        "Dynamic Date Display: Integrated date/time tracker and localized context updates."
      ],
      challenges: "Keeping a content-heavy news layout readable on every screen size — category navigation, headline ticker, and article pages all had to stay clear from mobile to desktop.",
      link: "https://dragon-news-next-phi.vercel.app/",
      github: "https://github.com/kazikomol/Dragon-news-next",
      stack: "Next.js, Tailwind CSS, DaisyUI, HeroUI",
      year: "2026",
      imageSrc: project2Img
    },
    {
      title: "KenKeeper",
      tagline: "A personal relationship manager that helps you stay meaningfully connected with your friends.",
      description: "KenKeeper helps you track interactions, milestones, and the health of your friendships over time, so important connections do not quietly fade. It focuses on a clean user experience and efficient data handling for storing and retrieving contact information.",
      features: [
        "Friend & Contact Management: Store and organize the people you want to stay connected with.",
        "Interaction Tracking: Record interactions so you can see who you have not reached out to in a while.",
        "Milestones: Keep track of important dates and moments for each friend.",
        "Fully Responsive Design: Optimized for mobile, tablet, and desktop devices.",
        "Dynamic UX & Fast Performance: Smooth navigation and lightweight rendering for fast load times."
      ],
      challenges: "Turning 'stay in touch' into something measurable — the interface surfaces interaction recency and milestones at a glance instead of burying them in plain contact lists.",
      link: "https://kenkeeper-plum.vercel.app",
      github: "https://github.com/kazikomol/b-13-assignment-7",
      stack: "React, React Router, Tailwind CSS, DaisyUI, JavaScript, React Icons",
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
            <ProjectCard key={index} project={project} onOpenModal={setSelectedProject} />
          ))}
        </div>
      </div>

      {/* Project Details Modal */}
      <AnimatePresence>
        {selectedProject && (
          <ProjectModal
            project={selectedProject}
            onClose={() => setSelectedProject(null)}
          />
        )}
      </AnimatePresence>
    </section>
  );
};

export default Projects;

