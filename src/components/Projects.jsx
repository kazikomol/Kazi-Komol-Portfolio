import React, { useRef, useState } from 'react';
import { motion, useScroll, useTransform, useMotionValue, useSpring, AnimatePresence } from 'framer-motion';
import studynookImg from '../assets/studynook-cover.svg';
import turfhubImg from '../assets/turfhub-cover.svg';
import sparrsoImg from '../assets/sparrso-cover.svg';
import project1Img from '../assets/Project-1.png';
import project2Img from '../assets/Project-2.png';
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
            {project.type && <span className="text-[10px] font-black text-gray-400 tracking-[0.3em] uppercase px-3 py-1 border border-white/10 rounded-full">{project.type}</span>}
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
      type: "Full-Stack Web App",
      tagline: "A full-stack study room booking system — browse rooms, book a time slot, and manage your bookings and listings.",
      description: "My strongest project: a complete booking application with a Next.js client, a Node.js/Express server, and a MongoDB database, deployed live on Vercel with real authentication and double-booking protection.",
      about: "StudyNook solves a real campus problem: students need quiet study rooms, but finding a free room and reserving it without clashing with someone else is messy. I built the whole product end to end — a Next.js frontend, a separate Node.js and Express.js backend with REST API endpoints for room listings and bookings, and MongoDB for data. Users sign in with Better Auth (email/password or Google OAuth, with JWT-based HTTP-only cookies), search and filter rooms, book a time slot, and manage everything from My Bookings and My Listings. The server checks every booking against existing reservations, so the same room can never be double-booked for the same time.",
      features: [
        "Room Listings: Browse study rooms with search and filter functionality.",
        "Booking with Conflict Checks: Server-side time-conflict detection prevents double-booking the same room.",
        "My Bookings & My Listings: Signed-in users manage their own bookings and room listings.",
        "Authentication: Better Auth with Google OAuth and JWT-based HTTP-only cookies, including auth validation.",
        "Full-Stack Architecture: Separate Next.js client and Node.js/Express server, both open on GitHub, deployed live on Vercel."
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
      type: "Frontend Web App",
      tagline: "An interactive gallery to explore, filter, and manage modern tile and surface collections.",
      description: "A visual product-gallery experience for interior designers, homeowners, and contractors — browse tile categories, check material specifications and finishes, and save favorites, with secure sign-in.",
      about: "Tiles Gallery is a digital showcase for tile and surface collections. Instead of a plain product list, it is designed like a designer's catalogue: large imagery, categories by material and finish, and detailed specification views for each tile. Users can search and filter by name, material, category, finish, and price range, sign in securely with Better Auth (email/password or Google), and save favorites. It is built with Next.js and JavaScript, styled with Tailwind CSS, DaisyUI, and HeroUI, and animated with Framer Motion for a smooth, responsive browsing experience on any device.",
      features: [
        "Search & Filter: Search tiles by name, material, category, finish, and price range.",
        "User Authentication: Secure email/password and Google login powered by Better Auth.",
        "Material Specifications: Detailed specification and finish view for each tile product.",
        "Responsive & Animated UI: Smooth Framer Motion animations and a layout that adapts from mobile to desktop."
      ],
      challenges: "Combining rich tile imagery with fast browsing meant keeping search and filtering responsive while the gallery stays visual — solved with a clean category/filter structure and animated, lightweight cards.",
      link: "https://tiles-gallery-a8-three.vercel.app",
      github: "https://github.com/kazikomol/Tiles-Gallery-A8",
      stack: "Next.js, JavaScript, Tailwind CSS, DaisyUI, HeroUI, Better Auth, Framer Motion",
      year: "2026",
      imageSrc: project1Img
    },
    {
      title: "SPARRSO Redesign",
      type: "Figma · UI/UX Design",
      tagline: "“মহাকাশ থেকে বাংলাদেশ” (Bangladesh from Space) — a Bangla-first redesign of the SPARRSO government website for the a2i UI Design Challenge.",
      description: "A solo Figma design entry for the a2i UI Design Challenge: 4 screens (homepage and flood-map inner page, desktop and mobile) that present SPARRSO's real content in plain Bangla citizens can actually use.",
      about: "SPARRSO is Bangladesh's space research and remote sensing organization, but its website is hard for ordinary citizens to understand. For the a2i UI Design Challenge, I redesigned it solo in Figma around one idea — “মহাকাশ থেকে বাংলাদেশ” (Bangladesh from Space): a dark satellite-view hero of the Bangladesh delta, then plain-Bangla paths to the things citizens actually need, like historical flood and inundation maps (ঐতিহাসিক বন্যা ও প্লাবন মানচিত্র), research divisions, notices, and how to request data. The entry is exactly 4 screens — homepage desktop and mobile, plus the flood-map inner page desktop and mobile. I audited the real SPARRSO site first, so the design keeps its true content (13 divisions and 6 branches, historical archive maps, the manual data-request process) and makes no fake real-time claims — sample data is honestly labelled নমুনা তথ্য. The design focuses on visual quality, Bangla readability, accessibility, and mobile responsiveness.",
      features: [
        "4 Challenge Screens: Homepage and flood-map inner page, each in desktop and mobile versions, designed in Figma.",
        "Bangla-First UX: Plain-Bangla navigation and search (e.g. বন্যার মানচিত্র, আমন ধান, উপকূল) for non-technical citizens.",
        "Content Audit: Based on the real SPARRSO website — true divisions, historical maps, and data-request steps, with no invented services.",
        "Honest Data Design: Historical/archive labelling and নমুনা তথ্য (sample data) markers instead of fake live-data claims.",
        "Accessible & Responsive: Readable Bangla typography, clear hierarchy, and layouts designed for both large and small screens."
      ],
      challenges: "The hardest part was honesty plus beauty: government content must stay unchanged, yet the design had to feel world-class. I solved it by researching the real site first, then building a satellite-imagery visual identity around only the services SPARRSO truly offers.",
      link: "https://www.figma.com/design/84G5YSyMgF3pK0V68EjAlW/",
      linkLabel: "View in Figma",
      stack: "Figma, UI/UX Design, Bangla Typography, Responsive Design, Accessibility, Content Audit",
      year: "2026",
      imageSrc: sparrsoImg
    },
    {
      title: "TurfHub",
      type: "Figma · UI/UX Design",
      tagline: "UI/UX design and product analysis for a sports turf booking platform (team project).",
      description: "A team Figma project: we analyzed requirements for booking sports turfs, defined the core features and user flows, and designed wireframes and a clickable prototype.",
      about: "TurfHub is a team UI/UX project for a sports turf booking platform — the kind of app players in Dhaka use to find a ground, pick a time slot, and book it. My work covered the product side as much as the screens: analyzing requirements with the team, defining the core features, and mapping the user flow from discovering a turf to confirming a booking. We then turned those flows into wireframes to validate the structure, and finally into an interactive Figma prototype of the main screens. A project document records the analysis behind the design, so the work shows product thinking — requirements, flows, and decisions — not just pretty screens.",
      features: [
        "Requirement Analysis: Defined core features for turf discovery, slot selection, and booking as a team.",
        "User Flows: Mapped the full booking journey from finding a turf to confirming a slot.",
        "Wireframing: Low-fidelity layouts to validate structure before visual design.",
        "Interactive Prototype: Clickable Figma prototype of the main screens and flows.",
        "Project Documentation: Written analysis of requirements and design decisions alongside the prototype."
      ],
      challenges: "The challenge was turning a booking idea into a flow a first-time user can finish without help — keeping turf selection, time-slot choice, and confirmation to a small number of clear steps.",
      link: "https://www.figma.com/proto/qagbpSZd0AmyHqNR0LgWJ5/TurfHub?node-id=328-3861&t=N1a6fhPfnBiTuhNe-1&starting-point-node-id=328%3A3861",
      linkLabel: "View Prototype",
      github: "https://docs.google.com/document/d/1WZwDjxyr6pc1jpmqzCHID60ZX2pEywaHrrm_yr3RPy8/edit?usp=sharing",
      githubLabel: "Project Document",
      stack: "Figma, Google Stitch, UI/UX Design, User Flows, Wireframing, Prototyping, Requirement Analysis",
      year: "2026",
      imageSrc: turfhubImg
    },
    {
      title: "Dragon News Next",
      type: "Frontend Web App",
      tagline: "A responsive news platform with categorized articles, breaking headlines, and localized updates.",
      description: "A Next.js news-reading experience: categorized coverage (International, National, Sports, Business, Tech), a breaking-headline ticker, and dedicated article pages that stay readable on every screen.",
      about: "Dragon News Next is a modern news platform built with Next.js. Readers browse categorized coverage — International, National, Sports, Business, Tech, and more — follow breaking headlines in a top ticker, and open dedicated article pages for in-depth reading with media. A dynamic date display keeps the front page feeling current, and the whole layout is responsive, so category navigation, headlines, and articles stay clear from mobile to desktop. It is styled with Tailwind CSS, DaisyUI, and HeroUI.",
      features: [
        "Categorized News Feed: Explore news by categories such as International, National, Sports, Business, and Tech.",
        "Breaking Headlines: Top ticker/banner highlighting critical breaking news and updates.",
        "Detailed News View: Dedicated pages for in-depth article reading with media integration.",
        "Fully Responsive UI: Optimized viewing experience across mobile, tablet, and desktop screens."
      ],
      challenges: "Keeping a content-heavy news layout readable on every screen size — category navigation, headline ticker, and article pages all had to stay clear from mobile to desktop.",
      link: "https://dragon-news-next-phi.vercel.app/",
      github: "https://github.com/kazikomol/Dragon-news-next",
      stack: "Next.js, Tailwind CSS, DaisyUI, HeroUI",
      year: "2026",
      imageSrc: project2Img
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

