import React, { useState, useEffect, useRef } from 'react';
import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';
import gsap from 'gsap';
import portfolioCover from '../assets/portfolio-cover.jpg';

const Typewriter = ({ words }) => {
  const [index, setIndex] = useState(0);
  const [subIndex, setSubIndex] = useState(0);
  const [reverse, setReverse] = useState(false);
  const [blink, setBlink] = useState(true);

  // Blinking cursor toggle
  useEffect(() => {
    const cursorInterval = setInterval(() => {
      setBlink((prev) => !prev);
    }, 500);
    return () => clearInterval(cursorInterval);
  }, []);

  // Typing logic
  useEffect(() => {
    if (subIndex === words[index].length + 1 && !reverse) {
      const timeout = setTimeout(() => {
        setReverse(true);
      }, 1800);
      return () => clearTimeout(timeout);
    }

    if (subIndex === 0 && reverse) {
      setReverse(false);
      setIndex((prev) => (prev + 1) % words.length);
      return;
    }

    const timeout = setTimeout(() => {
      setSubIndex((prev) => prev + (reverse ? -1 : 1));
    }, reverse ? 40 : 70);

    return () => clearTimeout(timeout);
  }, [subIndex, index, reverse, words]);

  return (
    <div className="inline-flex items-center min-h-[2.5rem] text-gray-300 text-lg md:text-2xl font-medium tracking-wide">
      <span>{words[index].substring(0, subIndex)}</span>
      <span className={`text-brand-emerald font-semibold ml-1 text-xl md:text-2xl ${blink ? 'opacity-100' : 'opacity-0'} transition-opacity duration-100`}>
        |
      </span>
    </div>
  );
};

const Hero = () => {
  const containerRef = useRef(null);
  const titleRef = useRef(null);
  const subtitleRef = useRef(null);
  const ctaRef = useRef(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      const tl = gsap.timeline({ defaults: { ease: 'power4.out' } });

      tl.from('.hero-title-word', {
        y: 80,
        opacity: 0,
        rotateX: -45,
        stagger: 0.15,
        duration: 1.0
      })
        .from('.hero-designation', {
          y: -20,
          opacity: 0,
          duration: 0.8
        }, '-=0.5')
        .from(subtitleRef.current, {
          y: 20,
          opacity: 0,
          duration: 0.8
        }, '-=0.5')
        .from(ctaRef.current, {
          y: 30,
          opacity: 0,
          duration: 0.8
        }, '-=0.5');
    }, containerRef);

    return () => ctx.revert();
  }, []);

  const titles = [
    '4th-Year CSE Student at UIU',
    'Full Stack Developer',
    'UI/UX Designer',
    'Event & Operations Lead'
  ];

  return (
    <header
      ref={containerRef}
      className="relative min-h-screen flex flex-col items-center justify-center text-center px-6 pt-20 pb-12 overflow-hidden"
    >
      <div className="max-w-5xl mx-auto flex flex-col items-center justify-center relative z-10 w-full">

        {/* Name Title */}
        <h1 ref={titleRef} className="text-[clamp(3.2rem,8vw,6.5rem)] font-black leading-[0.95] tracking-tighter mb-4 perspective-1000">
          <span className="hero-title-word inline-block mr-4">KAZI</span>
          <span className="hero-title-word inline-block text-brand-emerald">KOMOL</span>
        </h1>

        {/* Designation Badge */}
        <h2 className="hero-designation text-brand-emerald font-bold tracking-[0.3em] uppercase text-xs md:text-sm mb-6 flex items-center gap-3">
          <span className="w-6 h-[1px] bg-brand-emerald/50"></span>
          FULL STACK DEVELOPER & UI/UX DESIGNER
          <span className="w-6 h-[1px] bg-brand-emerald/50"></span>
        </h2>


        {/* Animated background words */}
        <div aria-hidden="true" className="pointer-events-none select-none absolute left-1/2 top-[46%] -translate-x-1/2 -translate-y-1/2 w-[130vw] z-0 overflow-hidden">
          <motion.div
            initial={{ x: '4%' }}
            animate={{ x: ['4%', '-4%', '4%'] }}
            transition={{ duration: 18, repeat: Infinity, ease: 'easeInOut' }}
            className="flex justify-center whitespace-nowrap text-[clamp(5rem,16vw,15rem)] font-black leading-none tracking-tighter text-transparent"
            style={{ WebkitTextStroke: '2px rgba(16,185,129,0.28)' }}
          >
            {'PORTFOLIO'.split('').map((letter, i) => (
              <motion.span
                key={i}
                initial={{ y: 120, opacity: 0 }}
                animate={{ y: 0, opacity: 1 }}
                transition={{ delay: 0.7 + i * 0.08, duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
                className="inline-block"
              >
                {letter}
              </motion.span>
            ))}
          </motion.div>
          <motion.div
            initial={{ x: '-3%' }}
            animate={{ x: ['-3%', '3%', '-3%'] }}
            transition={{ duration: 22, repeat: Infinity, ease: 'easeInOut' }}
            className="flex justify-center whitespace-nowrap text-[clamp(2.5rem,7vw,6rem)] font-black leading-none tracking-tight text-brand-emerald/10"
          >
            {'DEVELOPER · DESIGNER · DEVELOPER · DESIGNER'.split('').map((letter, i) => (
              <motion.span
                key={i}
                initial={{ y: 60, opacity: 0 }}
                animate={{ y: 0, opacity: 1 }}
                transition={{ delay: 1.1 + i * 0.03, duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
                className="inline-block"
              >
                {letter === ' ' ? '\u00A0' : letter}
              </motion.span>
            ))}
          </motion.div>
        </div>

        {/* Portfolio cover image — arrives after name and background words */}
        <motion.div
          initial={{ opacity: 0, y: 90, scale: 0.94, clipPath: 'inset(18% 8% 18% 8% round 24px)' }}
          animate={{ opacity: 1, y: 0, scale: 1, clipPath: 'inset(0% 0% 0% 0% round 24px)' }}
          transition={{ delay: 1.5, duration: 1.1, ease: [0.22, 1, 0.36, 1] }}
          className="relative z-10 w-full max-w-3xl mb-10"
        >
          <motion.img
            src={portfolioCover}
            alt="Kazi Komol — Full-Stack Developer & UI/UX Designer portfolio cover"
            className="w-full rounded-3xl border border-brand-emerald/40 shadow-[0_0_60px_rgba(16,185,129,0.35)]"
            animate={{ y: [0, -8, 0] }}
            transition={{ duration: 6, repeat: Infinity, ease: 'easeInOut', delay: 2.8 }}
          />
        </motion.div>

        {/* Dynamic Typewriter Animation */}
        <div ref={subtitleRef} className="mb-10 min-h-[3.5rem] flex items-center justify-center">
          <Typewriter words={titles} />
        </div>
        <p ref={subtitleRef} className="text-gray-400 text-lg md:text-xl max-w-lg mb-12 leading-relaxed">
          I build full-stack web applications and design user-friendly interfaces.
          Currently seeking my <span className="text-white italic">first internship</span> in Dhaka or remote.
        </p>

        {/* CTA Buttons */}
        <div ref={ctaRef} className="flex flex-wrap items-center justify-center gap-5">
          <motion.a
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            href="#contact"
            className="interactive group relative px-8 py-4 bg-brand-emerald text-brand-dark rounded-full font-bold text-sm uppercase tracking-widest overflow-hidden shadow-[0_0_20px_rgba(16,185,129,0.2)] hover:shadow-[0_0_30px_rgba(16,185,129,0.5)] transition-all duration-300"
          >
            <span className="relative z-10 flex items-center gap-2">
              Contact Me
              <svg className="w-4 h-4 transform group-hover:translate-x-1 transition-transform" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M14 5l7 7m0 0l-7 7m7-7H3" />
              </svg>
            </span>
          </motion.a>

          <motion.div whileHover={{ scale: 1.05 }} whileTap={{ scale: 0.95 }}>
            <Link
              to="/resume"
              className="interactive group relative px-8 py-4 border border-white/20 hover:border-brand-emerald/60 text-white rounded-full font-bold text-sm uppercase tracking-widest overflow-hidden transition-all duration-300 hover:bg-brand-emerald/10 block"
            >
              <span className="relative z-10 flex items-center gap-2">
                Resume
                <svg className="w-4 h-4 transform group-hover:translate-y-[-2px] transition-transform" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M12 10v6m0 0l-3-3m3 3l3-3m2 8H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" />
                </svg>
              </span>
            </Link>
          </motion.div>
        </div>

      </div>

      {/* Floating particles background effect */}
      <div className="absolute inset-0 pointer-events-none z-0">
        {[...Array(15)].map((_, i) => (
          <motion.div
            key={i}
            className="absolute w-1 h-1 bg-brand-emerald/20 rounded-full"
            initial={{
              x: Math.random() * 100 + "%",
              y: Math.random() * 100 + "%"
            }}
            animate={{
              y: [null, "-100vh"],
              opacity: [0, 1, 0]
            }}
            transition={{
              duration: Math.random() * 20 + 10,
              repeat: Infinity,
              ease: "linear",
              delay: Math.random() * 5
            }}
          />
        ))}
      </div>
    </header>
  );
};

export default Hero;
