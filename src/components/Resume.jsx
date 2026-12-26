
import { motion } from 'framer-motion';
import Magnetic from './Magnetic';

const Resume = () => {
  const cvDownloadUrl = '/Kazi-Komol-CV.pdf';

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.15,
        delayChildren: 0.2
      }
    }
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 30 },
    visible: { opacity: 1, y: 0, transition: { duration: 0.6, ease: "easeOut" } }
  };

  return (
    <div className="pt-32 pb-20 px-6 max-w-4xl mx-auto min-h-[80vh]">
      <motion.div 
        initial={{ opacity: 0, y: -20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8 }}
        className="flex flex-col md:flex-row justify-between items-start md:items-center mb-12 gap-6"
      >
        <h1 className="text-4xl md:text-5xl font-bold tracking-tight">
          My <span className="text-brand-emerald">Resume</span>
        </h1>
        <Magnetic>
          <a
            href={cvDownloadUrl}
            download="Kazi-Komol-CV.pdf"
            className="px-6 py-3 bg-brand-emerald text-black font-semibold rounded-full hover:bg-white transition-colors flex items-center gap-2 shadow-[0_0_20px_rgba(16,185,129,0.3)] hover:shadow-[0_0_30px_rgba(255,255,255,0.4)] interactive group"
          >
            <svg className="w-5 h-5 group-hover:-translate-y-1 transition-transform" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 16v1a3 3 0 003 3h10a3 3 0 003-3v-1m-4-4l-4 4m0 0l-4-4m4 4V4" /></svg>
            Download CV (PDF)
          </a>
        </Magnetic>
      </motion.div>

      <motion.div 
        variants={containerVariants}
        initial="hidden"
        animate="visible"
        className="bg-white/5 border border-white/10 rounded-2xl p-8 md:p-12 space-y-12 backdrop-blur-md relative overflow-hidden"
      >
        {/* Subtle background glow */}
        <div className="absolute top-0 right-0 w-[300px] h-[300px] bg-brand-emerald/5 rounded-full blur-[100px] pointer-events-none mix-blend-screen"></div>

        {/* Header */}
        <motion.div variants={itemVariants} className="text-center border-b border-white/8 pb-8 relative z-10">
          <h2 className="text-3xl font-bold text-white mb-5">KAZI ZAHIR AHAMED KOMOL</h2>
          <p className="text-gray-200 text-sm md:text-base space-y-1 md:space-y-0 md:space-x-4 flex flex-col md:flex-row justify-center items-center">
            <span>Dhaka, Bangladesh</span>
            <span className="hidden md:inline text-brand-emerald">•</span>
            <span>+880 1952-299873</span>
            <span className="hidden md:inline text-brand-emerald">•</span>
            <span>kazikomol2@gmail.com</span>
            <span className="hidden md:inline text-brand-emerald">•</span>
            <a href="https://www.linkedin.com/in/kazi-komol/" target="_blank" rel="noopener noreferrer" className="hover:text-brand-emerald transition-colors">LinkedIn</a>
            <span className="hidden md:inline text-brand-emerald">•</span>
            <a href="https://github.com/kazikomol" target="_blank" rel="noopener noreferrer" className="hover:text-brand-emerald transition-colors">GitHub</a>
            <span className="hidden md:inline text-brand-emerald">•</span>
            <a href="https://kazi-komol-portfolio.vercel.app/" target="_blank" rel="noopener noreferrer" className="hover:text-brand-emerald transition-colors">Portfolio</a>
          </p>
        </motion.div>

        {/* Objective */}
        <motion.section variants={itemVariants} className="relative z-10">
          <h3 className="text-xl font-semibold text-brand-emerald mb-4 uppercase tracking-wider flex items-center gap-2">
            <div className="w-2 h-2 bg-brand-emerald rounded-full"></div>
            Objective
          </h3>
          <p className="text-gray-300 leading-relaxed pl-4 border-l border-white/10">
            4th-year Computer Science & Engineering undergraduate at United International University (UIU) and a fresher seeking my first internship. I build full-stack web applications with JavaScript, React, Next.js, Node.js, and MongoDB, design interfaces in Figma, and lead event operations as Co-Head of Event & Operations at the UIU APP Forum (volunteer role). Eager to contribute to real product work and grow with a team.
          </p>
        </motion.section>

        {/* Skills */}
        <motion.section variants={itemVariants} className="relative z-10">
          <h3 className="text-xl font-semibold text-brand-emerald mb-4 uppercase tracking-wider flex items-center gap-2">
            <div className="w-2 h-2 bg-brand-emerald rounded-full"></div>
            Core Competencies
          </h3>
          <ul className="space-y-3 text-gray-300 list-disc list-inside marker:text-brand-emerald pl-4">
            <li><strong className="text-white">Full-Stack Development:</strong> Built and deployed complete web applications with authentication, REST APIs, and databases.</li>
            <li><strong className="text-white">UI/UX & Product Thinking:</strong> Figma design, user flows, wireframing, prototyping, requirement analysis, SRS, and SDLC.</li>
            <li><strong className="text-white">Event & Operations Leadership:</strong> Leading volunteer teams and coordinating external partners for large university events.</li>
            <li><strong className="text-white">Communication & Teamwork:</strong> Stakeholder communication with guests, partners, and cross-functional student teams.</li>
          </ul>
        </motion.section>

        {/* Technical Skills */}
        <motion.section variants={itemVariants} className="relative z-10">
          <h3 className="text-xl font-semibold text-brand-emerald mb-4 uppercase tracking-wider flex items-center gap-2">
            <div className="w-2 h-2 bg-brand-emerald rounded-full"></div>
            Technical Skills
          </h3>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4 text-gray-300 pl-4">
            <div className="bg-white/5 p-4 rounded-xl border border-white/5 hover:border-brand-emerald/30 transition-colors">
              <strong className="block text-white mb-2">Programming Languages</strong>
              JavaScript (ES6+), C, C++, Java, SQL
            </div>
            <div className="bg-white/5 p-4 rounded-xl border border-white/5 hover:border-brand-emerald/30 transition-colors">
              <strong className="block text-white mb-2">Frontend Development</strong>
              React, Next.js, React Router, Tailwind CSS, DaisyUI, HeroUI, HTML5, CSS3
            </div>
            <div className="bg-white/5 p-4 rounded-xl border border-white/5 hover:border-brand-emerald/30 transition-colors">
              <strong className="block text-white mb-2">Backend, Database & Tools</strong>
              Node.js, Express, REST APIs, MongoDB, MySQL, JWT, Better Auth, Git, GitHub, VS Code, Vercel
            </div>
            <div className="bg-white/5 p-4 rounded-xl border border-white/5 hover:border-brand-emerald/30 transition-colors">
              <strong className="block text-white mb-2">UI/UX & Product Tools</strong>
              Figma, Google Stitch, Canva, Jira, Meta Business Suite
            </div>
          </div>
        </motion.section>


        {/* Projects */}
        <motion.section variants={itemVariants} className="relative z-10">
          <h3 className="text-xl font-semibold text-brand-emerald mb-6 uppercase tracking-wider flex items-center gap-2">
            <div className="w-2 h-2 bg-brand-emerald rounded-full"></div>
            Projects
          </h3>
          <div className="space-y-6 pl-4">
            <div>
              <h4 className="text-lg font-bold text-white">StudyNook — Full-Stack Study Room Booking System</h4>
              <p className="text-gray-300 leading-relaxed">Next.js, Node.js, Express, MongoDB, Better Auth, JWT. Room listings with search/filters, booking with server-side conflict checks, My Bookings/Listings, deployed live. <a href="https://studynook-a9.vercel.app/" target="_blank" rel="noopener noreferrer" className="text-brand-emerald hover:underline">Live</a> · <a href="https://github.com/kazikomol/studynook-a9" target="_blank" rel="noopener noreferrer" className="text-brand-emerald hover:underline">GitHub</a></p>
            </div>
            <div>
              <h4 className="text-lg font-bold text-white">Tiles Gallery — Interactive Tile Collection Gallery</h4>
              <p className="text-gray-300 leading-relaxed">Next.js, Tailwind CSS, DaisyUI, HeroUI, Better Auth, Framer Motion. Search/filter by material, finish, and price, with specifications and favorites. <a href="https://tiles-gallery-a8-three.vercel.app" target="_blank" rel="noopener noreferrer" className="text-brand-emerald hover:underline">Live</a> · <a href="https://github.com/kazikomol/Tiles-Gallery-A8" target="_blank" rel="noopener noreferrer" className="text-brand-emerald hover:underline">GitHub</a></p>
            </div>
            <div>
              <h4 className="text-lg font-bold text-white">SPARRSO Redesign — Figma UI/UX (a2i UI Design Challenge)</h4>
              <p className="text-gray-300 leading-relaxed">Solo Bangla-first redesign of the SPARRSO government website: 4 screens (homepage and flood-map inner page, desktop and mobile), based on a real content audit. <a href="https://www.figma.com/design/84G5YSyMgF3pK0V68EjAlW/" target="_blank" rel="noopener noreferrer" className="text-brand-emerald hover:underline">Figma</a></p>
            </div>
            <div>
              <h4 className="text-lg font-bold text-white">TurfHub — Figma UI/UX & Product Analysis (Team Project)</h4>
              <p className="text-gray-300 leading-relaxed">Sports turf booking platform: requirement analysis, user flows, wireframes, and interactive prototype. <a href="https://www.figma.com/proto/qagbpSZd0AmyHqNR0LgWJ5/TurfHub?node-id=328-3861&t=N1a6fhPfnBiTuhNe-1&starting-point-node-id=328%3A3861" target="_blank" rel="noopener noreferrer" className="text-brand-emerald hover:underline">Prototype</a></p>
            </div>
          </div>
        </motion.section>

        {/* Volunteer Experience */}
        <motion.section variants={itemVariants} className="relative z-10">
          <h3 className="text-xl font-semibold text-brand-emerald mb-6 uppercase tracking-wider flex items-center gap-2">
            <div className="w-2 h-2 bg-brand-emerald rounded-full"></div>
            Volunteer Experience
          </h3>
          
          <div className="space-y-8 pl-4">
            <div className="relative pl-6 border-l border-brand-emerald/30">
              <div className="absolute w-3 h-3 bg-brand-emerald rounded-full -left-[6.5px] top-1.5 shadow-[0_0_10px_rgba(16,185,129,0.5)]"></div>
              <h4 className="text-lg font-bold text-white">Co-Head of Event & Operations</h4>
              <div className="text-brand-emerald text-sm mb-2">UIU APP Forum | Oct 2025 - Present (Volunteer)</div>
              <ul className="list-disc list-inside text-gray-300 space-y-1 marker:text-brand-emerald/50">
                <li>Lead event planning and delivery: forming teams, assigning responsibilities, coordinating operations, and overseeing execution.</li>
                <li>Coordinated external partners including Robi Axiata PLC/bdapps and Banglalink/hSenid Mobile for large university events.</li>
                <li>Planned and led a campus-wide Treasure Hunt competition involving 36 teams.</li>
              </ul>
            </div>

            <div className="relative pl-6 border-l border-white/10">
              <div className="absolute w-3 h-3 bg-white/20 rounded-full -left-[6.5px] top-1.5"></div>
              <h4 className="text-lg font-bold text-white">Junior Executive</h4>
              <div className="text-gray-200 text-sm mb-2">UIU APP Forum | Jul 2024 - Sep 2025 (Volunteer)</div>
              <ul className="list-disc list-inside text-gray-300 space-y-1 marker:text-gray-300">
                <li>Coordinated communications with guests, partners, and external stakeholders while supporting event operations.</li>
              </ul>
            </div>

            <div className="relative pl-6 border-l border-white/10">
              <div className="absolute w-3 h-3 bg-white/20 rounded-full -left-[6.5px] top-1.5"></div>
              <h4 className="text-lg font-bold text-white">Campus Ambassador</h4>
              <div className="text-gray-200 text-sm mb-2">UIU CSE FEST 2025 (Volunteer)</div>
              <ul className="list-disc list-inside text-gray-300 space-y-1 marker:text-gray-300">
                <li>Promoted the fest on campus and through social media to drive student engagement and brand visibility.</li>
              </ul>
            </div>

            <div className="relative pl-6 border-l border-white/10">
              <div className="absolute w-3 h-3 bg-white/20 rounded-full -left-[6.5px] top-1.5"></div>
              <h4 className="text-lg font-bold text-white">Event Volunteer</h4>
              <div className="text-gray-200 text-sm mb-2">UIU CSE Project Show (Volunteer)</div>
              <ul className="list-disc list-inside text-gray-300 space-y-1 marker:text-gray-300">
                <li>Helped run project show events and supported participating student teams.</li>
              </ul>
            </div>
          </div>
        </motion.section>

        {/* Education & Certifications */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-12 relative z-10">
          <motion.section variants={itemVariants}>
            <h3 className="text-xl font-semibold text-brand-emerald mb-4 uppercase tracking-wider flex items-center gap-2">
              <div className="w-2 h-2 bg-brand-emerald rounded-full"></div>
              Education
            </h3>
            <div className="bg-white/5 p-6 rounded-xl border border-white/10 h-full hover:bg-white/10 transition-colors">
              <div className="text-brand-emerald text-sm mb-1">2023 - present</div>
              <h4 className="text-lg font-bold text-white mb-2">United International University</h4>
              <p className="text-gray-300">Bachelor of Science in Computer Science & Engineering (CSE) — 4th-year undergraduate</p>
            </div>
          </motion.section>

          <motion.section variants={itemVariants}>
            <h3 className="text-xl font-semibold text-brand-emerald mb-4 uppercase tracking-wider flex items-center gap-2">
              <div className="w-2 h-2 bg-brand-emerald rounded-full"></div>
              Certifications
            </h3>
            <ul className="space-y-3">
              <li className="bg-white/5 p-4 rounded-xl border border-white/10 text-gray-300 flex items-center gap-3 hover:translate-x-2 transition-transform">
                <div className="w-2 h-2 bg-brand-emerald rounded-full shadow-[0_0_5px_rgba(16,185,129,0.5)]"></div>
                GP Academy - LINKEDIN 101
              </li>
              <li className="bg-white/5 p-4 rounded-xl border border-white/10 text-gray-300 flex items-center gap-3 hover:translate-x-2 transition-transform">
                <div className="w-2 h-2 bg-brand-emerald rounded-full shadow-[0_0_5px_rgba(16,185,129,0.5)]"></div>
                GP Academy - Smart CV
              </li>
            </ul>
          </motion.section>
        </div>

        {/* Interests & Languages */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-12 relative z-10">
          <motion.section variants={itemVariants}>
            <h3 className="text-xl font-semibold text-brand-emerald mb-4 uppercase tracking-wider flex items-center gap-2">
              <div className="w-2 h-2 bg-brand-emerald rounded-full"></div>
              Interests
            </h3>
            <div className="flex flex-wrap gap-3">
              {["Web Development", "UI/UX Design", "Product Management", "Event Operations", "Technology Events"].map((interest, index) => (
                <span key={index} className="px-4 py-2 bg-white/5 border border-white/10 rounded-full text-sm text-gray-300 hover:border-brand-emerald hover:text-brand-emerald transition-colors cursor-default">
                  {interest}
                </span>
              ))}
            </div>
          </motion.section>

          <motion.section variants={itemVariants}>
            <h3 className="text-xl font-semibold text-brand-emerald mb-4 uppercase tracking-wider flex items-center gap-2">
              <div className="w-2 h-2 bg-brand-emerald rounded-full"></div>
              Languages
            </h3>
            <div className="flex flex-col gap-4">
              <div className="flex justify-between items-center bg-white/5 px-6 py-3 rounded-xl border border-white/10">
                <span className="text-white font-bold">Bangla</span>
                <span className="text-brand-emerald text-sm">Native</span>
              </div>
              <div className="flex justify-between items-center bg-white/5 px-6 py-3 rounded-xl border border-white/10">
                <span className="text-white font-bold">English</span>
                <span className="text-brand-emerald text-sm">Professional</span>
              </div>
            </div>
          </motion.section>
        </div>

      </motion.div>
    </div>
  );
};

export default Resume;
