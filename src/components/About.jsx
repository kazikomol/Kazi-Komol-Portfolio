import React, { useEffect, useRef } from 'react';
import { motion } from 'framer-motion';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import profileImg from '../assets/komol2.jpg';

gsap.registerPlugin(ScrollTrigger);

const About = () => {
  const sectionRef = useRef(null);
  const textRef = useRef(null);
  const infoBoxesRef = useRef([]);
  const imageRef = useRef(null);

  useEffect(() => {
    const validBoxes = infoBoxesRef.current.filter(Boolean);

    const ctx = gsap.context(() => {
      const tl = gsap.timeline({
        scrollTrigger: {
          trigger: sectionRef.current,
          start: 'top 75%',
          toggleActions: 'play none none reverse',
        }
      });

      // 1. Text header fade up
      tl.fromTo(textRef.current,
        { y: 30, opacity: 0 },
        { y: 0, opacity: 1, duration: 0.8, ease: 'power3.out' }
      )
        // 2. The 4 info boxes animate in first (staggered fade-up/scale-in)
        .fromTo(validBoxes,
          { y: 40, opacity: 0, scale: 0.95 },
          { y: 0, opacity: 1, scale: 1, stagger: 0.15, duration: 0.7, ease: 'power3.out' },
          '-=0.3'
        )
        // 3. Immediately after boxes settle, the profile image smoothly fades/slides into view on the right
        .fromTo(imageRef.current,
          { x: 60, opacity: 0 },
          { x: 0, opacity: 1, duration: 1.0, ease: 'power3.out' },
          '+=0.05'
        );

    }, sectionRef);

    return () => ctx.revert();
  }, []);

  const infoBoxes = [
    {
      title: "Full-Stack Development",
      desc: "JavaScript, React, Next.js, Node.js, Express, and MongoDB — from interface to database, deployed live.",
      icon: "M9.75 17L9 21h6l-.75-4M3 13h18M5 17h14a2 2 0 002-2V5a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z"
    },
    {
      title: "UI/UX Design",
      desc: "Figma design with user flows, wireframes, and interactive prototypes — including a government website redesign.",
      icon: "M12 18h.01M8 21h8a2 2 0 002-2V5a2 2 0 00-2-2H8a2 2 0 00-2 2v14a2 2 0 002 2z"
    },
    {
      title: "Event & Operations Leadership",
      desc: "Co-Head of Event & Operations at UIU APP Forum — leading teams and coordinating partners like Robi/bdapps and Banglalink.",
      icon: "M13 10V3L4 14h7v7l9-11h-7z"
    },
    {
      title: "Product Thinking",
      desc: "Requirement analysis, SRS, SDLC, and Jira — understanding the problem before building the solution.",
      icon: "M15 15l-2 5L9 9l11 4-5 2zm0 0l5 5"
    }
  ];

  return (
    <section ref={sectionRef} className="py-32 px-6 relative" id="about">
      <div className="max-w-7xl mx-auto">
        <div className="grid lg:grid-cols-12 gap-12 lg:gap-16 items-start">

          {/* Left Column: Story Content & 4 Info Boxes */}
          <div className="lg:col-span-7 space-y-10">

            {/* Header & Story Text */}
            <div ref={textRef} className="space-y-6">
              <div className="inline-flex items-center space-x-4">
                <span className="w-12 h-[1px] bg-brand-emerald"></span>
                <span className="text-brand-emerald uppercase tracking-[0.3em] text-[10px] font-bold">The Story</span>
              </div>

              <h2 className="text-4xl md:text-5xl lg:text-6xl font-black tracking-tighter leading-none">
                Driven by a passion for solving <span className="text-brand-emerald">complex</span>, technical <span className="block overflow-hidden text-transparent [-webkit-text-stroke:1.5px_rgba(255,255,255,0.65)] ">challenges</span>.
              </h2>

              <p className="text-gray-200 text-base md:text-lg leading-relaxed">
                Hello! I am Kazi Zahir Ahamed Komol, a 4th-year Computer Science & Engineering student at United International University (UIU) in Dhaka, Bangladesh. I build full-stack web applications with JavaScript, React, Next.js, Node.js, and MongoDB, and I design interfaces in Figma — from user flows and wireframes to interactive prototypes. Outside the classroom, I serve as Co-Head of Event & Operations at the UIU APP Forum, leading volunteer teams and coordinating external partners for large university events. I am a fresher seeking my first internship where I can contribute real development, design, and operations skills and grow with a team.
              </p>
            </div>

            {/* 4 Info Boxes Section */}
            <div className="space-y-6">
              {/* Title before Info Boxes */}
              <h3 className="text-2xl font-bold text-white tracking-tight">
                Core Expertise & Skills
              </h3>

              {/* 4 Info Boxes Grid */}
              <div className="grid sm:grid-cols-2 gap-5">
                {infoBoxes.map((card, i) => (
                  <div
                    key={i}
                    ref={(el) => (infoBoxesRef.current[i] = el)}
                    className="group glass-dark p-6 rounded-2xl space-y-4 hover:border-brand-emerald/40 transition-all duration-500 interactive border border-white/10"
                  >
                    <div className="w-11 h-11 rounded-xl bg-brand-emerald/10 flex items-center justify-center text-brand-emerald group-hover:bg-brand-emerald group-hover:text-brand-dark transition-all duration-500">
                      <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path d={card.icon} strokeLinecap="round" strokeLinejoin="round" strokeWidth="2"></path>
                      </svg>
                    </div>
                    <h3 className="text-lg font-bold text-white">{card.title}</h3>
                    <p className="text-xs text-gray-200 leading-relaxed">{card.desc}</p>
                  </div>
                ))}
              </div>
            </div>

          </div>

          {/* Right Column: Sleek Minimalist Profile Image */}
          <div className="lg:col-span-5 flex justify-center lg:justify-end">
            <div ref={imageRef} className="lg:sticky lg:top-32 w-full max-w-md">
              <div
                className="relative w-full aspect-[4/5] rounded-3xl overflow-hidden group border-2 border-white/15 hover:border-brand-emerald/50 shadow-2xl shadow-brand-emerald/20 transition-all duration-500"
              >
                {/* Subtle Glow Backdrop */}
                <div className="absolute -inset-2 bg-gradient-to-r from-brand-emerald/30 to-blue-500/25 rounded-3xl blur-xl opacity-60 group-hover:opacity-100 transition duration-1000 group-hover:duration-200"></div>

                {/* Profile Image */}
                <div className="relative w-full h-full rounded-3xl overflow-hidden bg-brand-card">
                  <img loading="lazy" decoding="async"
                    src={profileImg}
                    alt="Kazi Komol"
                    className="w-full h-full object-cover scale-100 group-hover:scale-105 transition-all duration-700 ease-out"
                  />

                  {/* Minimalist Gradient Overlay */}
                  <div className="absolute inset-0 bg-gradient-to-t from-brand-dark/80 via-transparent to-transparent pointer-events-none"></div>

                  {/* Subtle Bottom Accent Tag */}
                  <div className="absolute bottom-6 left-6 right-6 p-4 rounded-2xl bg-brand-dark/60 backdrop-blur-md border border-white/15 pointer-events-none">
                    <p className="text-sm text-brand-emerald font-semibold uppercase tracking-wider">Kazi Komol</p>
                    <p className="text-xs text-gray-300 mt-1">Full Stack Developer, UI/UX Designer & CSE Student</p>
                  </div>
                </div>
              </div>
            </div>
          </div>

        </div>
      </div>
    </section>
  );
};

export default About;