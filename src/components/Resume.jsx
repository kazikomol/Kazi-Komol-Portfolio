import React from 'react';
import { motion } from 'framer-motion';
import Magnetic from './Magnetic';

const Resume = () => {
  const downloadUrl = "https://docs.google.com/document/d/1-qZgROMk5eIhMfjm5JyPMZaWVrRvceexWzdLeqV9Fs0/export?format=pdf";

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
            href={downloadUrl}
            className="px-6 py-3 bg-brand-emerald text-black font-semibold rounded-full hover:bg-white transition-colors flex items-center gap-2 shadow-[0_0_20px_rgba(16,185,129,0.3)] hover:shadow-[0_0_30px_rgba(255,255,255,0.4)] interactive group"
          >
            <svg className="w-5 h-5 group-hover:-translate-y-1 transition-transform" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 16v1a3 3 0 003 3h10a3 3 0 003-3v-1m-4-4l-4 4m0 0l-4-4m4 4V4" /></svg>
            Download PDF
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
          <p className="text-gray-400 text-sm md:text-base space-y-1 md:space-y-0 md:space-x-4 flex flex-col md:flex-row justify-center items-center">
            <span>Near Evercare Hospital, Bashundhara, Dhaka</span>
            <span className="hidden md:inline text-brand-emerald">•</span>
            <span>01620014343</span>
            <span className="hidden md:inline text-brand-emerald">•</span>
            <span>kazikomol2@gmail.com</span>
            {/* <span className="hidden md:inline text-brand-emerald">•</span>
            <span>/Kazi Komol</span> */}
          </p>
        </motion.div>

        {/* Objective */}
        <motion.section variants={itemVariants} className="relative z-10">
          <h3 className="text-xl font-semibold text-brand-emerald mb-4 uppercase tracking-wider flex items-center gap-2">
            <div className="w-2 h-2 bg-brand-emerald rounded-full"></div>
            Objective
          </h3>
          <p className="text-gray-300 leading-relaxed pl-4 border-l border-white/10">
            Currently a 3rd-year CSE student with hands-on experience in programming. Passionate about learning new technologies and developing practical solutions. I want to get practical experience and work on useful projects. Eager to contribute to real-world projects while improving problem-solving and teamwork skills.
          </p>
        </motion.section>

        {/* Skills */}
        <motion.section variants={itemVariants} className="relative z-10">
          <h3 className="text-xl font-semibold text-brand-emerald mb-4 uppercase tracking-wider flex items-center gap-2">
            <div className="w-2 h-2 bg-brand-emerald rounded-full"></div>
            Core Competencies
          </h3>
          <ul className="space-y-3 text-gray-300 list-disc list-inside marker:text-brand-emerald pl-4">
            <li><strong className="text-white">Teamwork & Collaboration:</strong> Worked effectively with diverse teams, contributing to shared goals and fostering a cooperative environment.</li>
            <li><strong className="text-white">Data Analysis & Visualization:</strong> Proficient in data mining and visualization techniques to extract insights from complex datasets.</li>
            <li><strong className="text-white">Technical Documentation & Communication:</strong> Skilled at preparing technical documents, reports, and data queries for clear communication of findings.</li>
            <li><strong className="text-white">Problem-Solving & Adaptability:</strong> Strong analytical skills to tackle complex challenges under pressure, delivering innovative and practical solutions.</li>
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
              C, C++, Java, JavaScript, SQL
            </div>
            <div className="bg-white/5 p-4 rounded-xl border border-white/5 hover:border-brand-emerald/30 transition-colors">
              <strong className="block text-white mb-2">Web Technologies</strong>
              HTML5, CSS3, React, Tailwind
            </div>
            <div className="bg-white/5 p-4 rounded-xl border border-white/5 hover:border-brand-emerald/30 transition-colors">
              <strong className="block text-white mb-2">Office Tools</strong>
              Microsoft Office, Google Workspace
            </div>
            <div className="bg-white/5 p-4 rounded-xl border border-white/5 hover:border-brand-emerald/30 transition-colors">
              <strong className="block text-white mb-2">Design Tools</strong>
              Canva, Figma
            </div>
          </div>
        </motion.section>

        {/* Experience */}
        <motion.section variants={itemVariants} className="relative z-10">
          <h3 className="text-xl font-semibold text-brand-emerald mb-6 uppercase tracking-wider flex items-center gap-2">
            <div className="w-2 h-2 bg-brand-emerald rounded-full"></div>
            Leadership & Experience
          </h3>
          
          <div className="space-y-8 pl-4">
            <div className="relative pl-6 border-l border-brand-emerald/30">
              <div className="absolute w-3 h-3 bg-brand-emerald rounded-full -left-[6.5px] top-1.5 shadow-[0_0_10px_rgba(16,185,129,0.5)]"></div>
              <h4 className="text-lg font-bold text-white">Campus Ambassador</h4>
              <div className="text-brand-emerald text-sm mb-2">UIU CSE FEST 2025</div>
              <ul className="list-disc list-inside text-gray-300 space-y-1 marker:text-brand-emerald/50">
                <li>Spearheaded campus promotions through events and driving brand visibility & student engagement.</li>
                <li>Leveraged social media marketing to boost FEST brand awareness.</li>
              </ul>
            </div>

            <div className="relative pl-6 border-l border-white/10">
              <div className="absolute w-3 h-3 bg-white/20 rounded-full -left-[6.5px] top-1.5"></div>
              <h4 className="text-lg font-bold text-white">Co-head of the Event Management</h4>
              <div className="text-gray-400 text-sm mb-2">UIU APP FORUM | Oct 2024 - present</div>
              <ul className="list-disc list-inside text-gray-300 space-y-1 marker:text-gray-600">
                <li>Planned and coordinated technical events and workshops. Managed event registrations and logistics.</li>
                <li>Build connections with companies and institutions to foster partnerships.</li>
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
              <p className="text-gray-300">Bachelor of Science in Computer Science & Engineering (CSE)</p>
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
              {["AI", "Machine Learning", "Mobile Dev", "Web Dev", "Data Science", "Cloud"].map((interest, index) => (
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
