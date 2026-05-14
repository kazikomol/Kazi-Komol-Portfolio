import React, { useEffect, useRef } from 'react';
import { motion } from 'framer-motion';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

const Experience = () => {
  const sectionRef = useRef(null);
  
  useEffect(() => {
    const ctx = gsap.context(() => {
      const lines = gsap.utils.toArray('.timeline-line-animated');
      
      lines.forEach((line) => {
        gsap.fromTo(line, 
          { height: 0 }, 
          {
            height: "100%",
            ease: "none",
            scrollTrigger: {
              trigger: line.parentElement,
              start: "top 70%",
              end: "bottom 60%",
              scrub: 1
            }
          }
        );
      });
    }, sectionRef);
    
    return () => ctx.revert();
  }, []);

  const experiences = {
    education: [
      { date: '2023 - Present', title: 'BSC. IN COMPUTER SCIENCE', org: 'United International University' },
      { date: '2020 - 2022', title: 'HIGHER SECONDARY SCHOOL', org: 'Dhaka Imperial College' },
      { date: '2020', title: 'SECONDARY SCHOOL CERTIFICATE', org: 'Banani Bidyaniketan School' },
    ],
    volunteer: [
      { date: '2025 - Present', title: 'Co-Head Of Events', org: 'UIU App Forum' },
      { date: '2024 - 2025', title: 'Jnr Executive', org: 'UIU App Forum' },
      { date: '2025', title: 'Campus Ambasador', org: 'UIU CSE Fest 2025' },
    ]
  };

  return (
    <section className="py-32 px-6 relative overflow-hidden" id="experience" ref={sectionRef}>
      <div className="max-w-7xl mx-auto relative z-10">
        <div className="flex flex-col items-center mb-24 text-center">
          <div className="inline-flex items-center space-x-4 mb-6">
            <span className="w-12 h-[1px] bg-brand-emerald"></span>
            <span className="text-brand-emerald uppercase tracking-[0.3em] text-[10px] font-bold">The Journey</span>
            <span className="w-12 h-[1px] bg-brand-emerald"></span>
          </div>
          <h2 className="text-5xl md:text-6xl font-black tracking-tighter uppercase">CAREER <span className="text-brand-emerald">&</span> GROWTH</h2>
        </div>

        <div className="grid lg:grid-cols-3 gap-20">
          {/* Education */}
          <div className="space-y-16">
            <h3 className="text-sm text-brand-emerald uppercase tracking-[0.3em] font-black flex items-center gap-4">
              <span className="p-2 bg-brand-emerald/10 rounded-lg text-brand-emerald">
                <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path d="M12 14l9-5-9-5-9 5 9 5z" strokeLinecap="round" strokeLinejoin="round" strokeWidth="2"></path><path d="M12 14l6.16-3.422a12.083 12.083 0 01.665 6.479A11.952 11.952 0 0012 20.055a11.952 11.952 0 00-6.824-2.998 12.078 12.078 0 01.665-6.479L12 14z" strokeLinecap="round" strokeLinejoin="round" strokeWidth="2"></path></svg>
              </span>
              Academic Foundation
            </h3>
            
            <div className="relative pl-10 space-y-16">
              <div className="absolute left-[15px] top-2 bottom-0 w-[1px] bg-white/5"></div>
              <div className="timeline-line-animated absolute left-[15px] top-2 w-[1px] bg-gradient-to-b from-brand-emerald to-transparent shadow-[0_0_15px_rgba(16,185,129,0.5)] z-10"></div>
              
              {experiences.education.map((item, i) => (
                <motion.div 
                  key={i}
                  initial={{ opacity: 0, x: -20 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: i * 0.2 }}
                  className="relative"
                >
                  <div className="absolute -left-[32px] top-[6px] w-[15px] h-[15px] bg-brand-dark border-2 border-brand-emerald rounded-full z-20"></div>
                  <p className="text-brand-emerald text-[10px] font-black uppercase tracking-widest mb-2">{item.date}</p>
                  <h4 className="text-xl font-bold text-white mb-1">{item.title}</h4>
                  <p className="text-gray-500 text-sm">{item.org}</p>
                </motion.div>
              ))}
            </div>
          </div>

          {/* Volunteer */}
          <div className="space-y-16">
            <h3 className="text-sm text-brand-emerald uppercase tracking-[0.3em] font-black flex items-center gap-4">
              <span className="p-2 bg-brand-emerald/10 rounded-lg text-brand-emerald">
                <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path d="M17 20h5v-2a3 3 0 00-5.356-1.857M17 20H7m10 0v-2c0-.656-.126-1.283-.356-1.857M7 20H2v-2a3 3 0 005.356-1.857M7 20v-2c0-.656.126-1.283.356-1.857m0 0a5.002 5.002 0 019.288 0M15 7a3 3 0 11-6 0 3 3 0 016 0zm6 3a2 2 0 11-4 0 2 2 0 014 0zM7 10a2 2 0 11-4 0 2 2 0 014 0z" strokeLinecap="round" strokeLinejoin="round" strokeWidth="2"></path></svg>
              </span>
              Community & Leadership
            </h3>
            
            <div className="relative pl-10 space-y-16">
              <div className="absolute left-[15px] top-2 bottom-0 w-[1px] bg-white/5"></div>
              <div className="timeline-line-animated absolute left-[15px] top-2 w-[1px] bg-gradient-to-b from-brand-emerald to-transparent shadow-[0_0_15px_rgba(16,185,129,0.5)] z-10"></div>
              
              {experiences.volunteer.map((item, i) => (
                <motion.div 
                  key={i}
                  initial={{ opacity: 0, x: -20 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: i * 0.2 }}
                  className="relative"
                >
                  <div className="absolute -left-[32px] top-[6px] w-[15px] h-[15px] bg-brand-dark border-2 border-brand-emerald rounded-full z-20"></div>
                  <p className="text-brand-emerald text-[10px] font-black uppercase tracking-widest mb-2">{item.date}</p>
                  <h4 className="text-xl font-bold text-white mb-1">{item.title}</h4>
                  <p className="text-gray-500 text-sm">{item.org}</p>
                </motion.div>
              ))}
            </div>
          </div>
          {/* JOB experience */}
            <div className="space-y-16">
            <h3 className="text-sm text-brand-emerald uppercase tracking-[0.3em] font-black flex items-center gap-4">
              <span className="p-2 bg-brand-emerald/10 rounded-lg text-brand-emerald">
                <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path d="M12 14l9-5-9-5-9 5 9 5z" strokeLinecap="round" strokeLinejoin="round" strokeWidth="2"></path><path d="M12 14l6.16-3.422a12.083 12.083 0 01.665 6.479A11.952 11.952 0 0012 20.055a11.952 11.952 0 00-6.824-2.998 12.078 12.078 0 01.665-6.479L12 14z" strokeLinecap="round" strokeLinejoin="round" strokeWidth="2"></path></svg>
              </span>
              Work Experience
            </h3>
            
            <div className="relative pl-10 space-y-16">
              <div className="absolute left-[15px] top-2 bottom-0 w-[1px] bg-white/5"></div>
              <div className="timeline-line-animated absolute left-[15px] top-2 w-[1px] bg-gradient-to-b from-brand-emerald to-transparent shadow-[0_0_15px_rgba(16,185,129,0.5)] z-10"></div>
              
              {/* {experiences.education.map((item, i) => (
                <motion.div 
                  key={i}
                  initial={{ opacity: 0, x: -20 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: i * 0.2 }}
                  className="relative"
                >
                  <div className="absolute -left-[32px] top-[6px] w-[15px] h-[15px] bg-brand-dark border-2 border-brand-emerald rounded-full z-20"></div>
                  <p className="text-brand-emerald text-[10px] font-black uppercase tracking-widest mb-2">{item.date}</p>
                  <h4 className="text-xl font-bold text-white mb-1">{item.title}</h4>
                  <p className="text-gray-500 text-sm">{item.org}</p>
                </motion.div>
              ))} */}
              <p>No entites yet</p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Experience;
