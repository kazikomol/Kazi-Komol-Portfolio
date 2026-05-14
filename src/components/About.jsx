import React, { useEffect, useRef } from 'react';
import { motion } from 'framer-motion';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

const About = () => {
  const sectionRef = useRef(null);
  const countRefs = [useRef(null), useRef(null), useRef(null)];

  useEffect(() => {
    const ctx = gsap.context(() => {
      // Counter animation
      countRefs.forEach((ref, i) => {
        gsap.from(ref.current, {
          textContent: 0,
          duration: 2,
          ease: "power2.out",
          snap: { textContent: 1 },
          scrollTrigger: {
            trigger: ref.current,
            start: "top 90%",
          }
        });
      });
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  const stats = [
    { label: 'Projects Completed', value: '120', ref: countRefs[0] },
    { label: 'Satisfied Clients', value: '55', ref: countRefs[1] },
    { label: 'Years Experience', value: '10', ref: countRefs[2] },
  ];

  const cardVariants = {
    hidden: { opacity: 0, y: 20 },
    visible: (i) => ({
      opacity: 1,
      y: 0,
      transition: {
        delay: i * 0.1,
        duration: 0.8,
        ease: [0.22, 1, 0.36, 1]
      }
    })
  };

  return (
    <section ref={sectionRef} className="py-32 px-6 relative overflow-hidden" id="about">
      <div className="max-w-7xl mx-auto">
        <div className="grid lg:grid-cols-2 gap-24 items-center">
          <div className="space-y-8">
            <div className="inline-flex items-center space-x-4">
              <span className="w-12 h-[1px] bg-brand-emerald"></span>
              <span className="text-brand-emerald uppercase tracking-[0.3em] text-[10px] font-bold">The Story</span>
            </div>
            
            <h2 className="text-5xl md:text-6xl font-black tracking-tighter leading-none">
              Driven by a passion for solving <span className="text-brand-emerald">complex</span>,<br /> 
              technical <span className="text-stroke">challenges</span>.
            </h2>
            
            <p className="text-gray-400 text-lg leading-relaxed max-w-xl">
            Hello! I am Kazi Zahir Ahamed Komol, a tech enthusiast and an ambitious Web Developer from Bangladesh. Currently, I am pursuing my Bachelor's degree in Computer Science & Engineering (CSE) at a leading university in Bangladesh. I am actively developing my skills in programming, web development, and emerging technologies like Artificial Intelligence (AI).
 
            </p>
            {/* Stats */}

            {/* <div className="grid grid-cols-3 gap-8 pt-8 border-t border-white/10">
              {stats.map((stat, i) => (
                <div key={i} className="space-y-1">
                  <div className="text-3xl md:text-4xl font-black text-white flex items-center">
                    <span ref={stat.ref}>{stat.value}</span>
                    <span className="text-brand-emerald text-xl ml-1">+</span>
                  </div>
                  <p className="text-[10px] text-gray-500 uppercase tracking-widest font-bold leading-tight">{stat.label}</p>
                </div>
              ))}
            </div> */}
          </div>

          <div className="grid md:grid-cols-2 gap-6">
            {[
              { 
                title: "Modern Frameworks", 
                desc: "React, Next.js, and Node architecture built for scale.",
                icon: "M9.75 17L9 21h6l-.75-4M3 13h18M5 17h14a2 2 0 002-2V5a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z"
              },
              { 
                title: "User-Centric Design", 
                desc: "Creating interfaces that users love to use and interact with.",
                icon: "M12 18h.01M8 21h8a2 2 0 002-2V5a2 2 0 00-2-2H8a2 2 0 00-2 2v14a2 2 0 002 2z",
                offset: true
              },
              { 
                title: "High Performance", 
                desc: "Optimized for lightning-fast load times and perfect SEO scores.",
                icon: "M13 10V3L4 14h7v7l9-11h-7z"
              },
              { 
                title: "Motion Design", 
                desc: "Fluid animations that bring digital products to life.",
                icon: "M15 15l-2 5L9 9l11 4-5 2zm0 0l5 5",
                offset: true
              }
            ].map((card, i) => (
              <motion.div
                key={i}
                custom={i}
                initial="hidden"
                whileInView="visible"
                viewport={{ once: true, margin: "-50px" }}
                variants={cardVariants}
                className={`group glass-dark p-8 rounded-3xl space-y-6 hover:border-brand-emerald/30 transition-all duration-500 interactive ${card.offset ? 'md:mt-6' : ''}`}
              >
                <div className="w-12 h-12 rounded-2xl bg-brand-emerald/10 flex items-center justify-center text-brand-emerald group-hover:bg-brand-emerald group-hover:text-white transition-all duration-500">
                  <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path d={card.icon} strokeLinecap="round" strokeLinejoin="round" strokeWidth="2"></path>
                  </svg>
                </div>
                <h3 className="text-xl font-bold">{card.title}</h3>
                <p className="text-sm text-gray-500 leading-relaxed">{card.desc}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default About;
