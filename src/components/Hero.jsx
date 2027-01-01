import React, { useState, useEffect, useRef } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Link } from 'react-router-dom';
import gsap from 'gsap';
import heroCutout from '../assets/hero-cutout.png';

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


let introPlayedOnce = false;
const IntroOverlay = () => {
  const [show, setShow] = useState(() => {
    if (introPlayedOnce) return false;
    try { if (window.location.hash) return false; } catch (e) {}
    introPlayedOnce = true;
    return true;
  });
  useEffect(() => {
    if (!show && window.location.hash) {
      const el = document.querySelector(window.location.hash);
      if (el) setTimeout(() => el.scrollIntoView({ behavior: 'smooth' }), 350);
    }
    if (!show) return;
    const t = setTimeout(() => setShow(false), 4200);
    return () => clearTimeout(t);
  }, [show]);
  return (
    <AnimatePresence>
      {show && (
        <motion.div className="fixed inset-0 z-[100] overflow-hidden bg-[#060c0e]"
          exit={{ y: '-100%' }} transition={{ duration: 0.85, ease: [0.76, 0, 0.24, 1] }}>
          <motion.div aria-hidden="true" initial={{ x: '45%' }} animate={{ x: 0 }} transition={{ duration: 0.9, ease: [0.22,1,0.36,1] }}
            className="absolute inset-y-0 right-0 w-[62%] sm:w-[52%] bg-[#085034]"
            style={{ clipPath: 'polygon(28% 0, 100% 0, 100% 100%, 0 100%)' }} />
          <motion.div aria-hidden="true" initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 0.35, duration: 0.6 }}
            className="absolute inset-y-0 right-0 w-[62%] sm:w-[52%]"
            style={{ clipPath: 'polygon(26.2% 0, 28% 0, 1.8% 100%, 0 100%)', background: '#14dcA0' }} />
          <div className="absolute left-[6%] top-[12%] sm:top-[14%] z-20">
            <motion.h1 initial={{ opacity: 0, x: -70 }} animate={{ opacity: 1, x: 0 }} transition={{ delay: 0.25, duration: 0.8, ease: [0.22,1,0.36,1] }}
              className="text-white leading-[0.88] text-[22vw] sm:text-[clamp(6rem,15vw,15rem)]" style={{ fontFamily: "'Anton', sans-serif" }}>PORT</motion.h1>
            <motion.h1 initial={{ opacity: 0, x: -70 }} animate={{ opacity: 1, x: 0 }} transition={{ delay: 0.45, duration: 0.8, ease: [0.22,1,0.36,1] }}
              className="text-[#10b981] leading-[0.88] text-[22vw] sm:text-[clamp(6rem,15vw,15rem)]" style={{ fontFamily: "'Anton', sans-serif" }}>FOLIO</motion.h1>
            <motion.p initial={{ opacity: 0, y: 24 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.85, duration: 0.7 }}
              className="mt-6 text-white/95 uppercase tracking-wide text-sm sm:text-2xl" style={{ fontFamily: "'Oswald', sans-serif" }}>
              Kazi Komol • Developer &amp; Designer
            </motion.p>
            <motion.p initial={{ opacity: 0, y: 24 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 1.0, duration: 0.7 }}
              className="mt-2 text-gray-300 text-sm sm:text-xl" style={{ fontFamily: "'Oswald', sans-serif" }}>
              Dhaka, Bangladesh • 2027
            </motion.p>
          </div>
          <motion.img src={heroCutout} alt="Kazi Komol"
            initial={{ opacity: 0, x: 110 }} animate={{ opacity: 1, x: 0 }} transition={{ delay: 0.55, duration: 1.0, ease: [0.22,1,0.36,1] }}
            className="absolute bottom-0 right-0 z-10 h-[62vh] sm:h-[90vh] w-auto max-w-[78vw] sm:max-w-[58vw] object-contain" />
        </motion.div>
      )}
    </AnimatePresence>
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
    <>
    <IntroOverlay />
    <header
      ref={containerRef}
      className="relative min-h-screen flex flex-col items-center justify-center text-center px-4 sm:px-6 pt-24 sm:pt-20 pb-12 overflow-hidden"
    >
      <div className="max-w-4xl mx-auto flex flex-col items-center justify-center relative z-10 w-full">

        {/* Name Title */}
        <h1 ref={titleRef} className="text-[clamp(2.4rem,11vw,6.5rem)] font-black leading-[0.95] tracking-tighter mb-4 perspective-1000">
          <span className="hero-title-word inline-block mr-4">KAZI</span>
          <span className="hero-title-word inline-block text-brand-emerald">KOMOL</span>
        </h1>

        {/* Designation Badge */}
        <h2 className="hero-designation text-brand-emerald font-bold tracking-[0.3em] uppercase text-xs md:text-sm mb-6 flex items-center gap-3">
          <span className="w-6 h-[1px] bg-brand-emerald/50"></span>
          FULL STACK DEVELOPER & UI/UX DESIGNER
          <span className="w-6 h-[1px] bg-brand-emerald/50"></span>
        </h2>


        {/* Dynamic Typewriter Animation */}
        <div ref={subtitleRef} className="mb-10 min-h-[3.5rem] flex items-center justify-center">
          <Typewriter words={titles} />
        </div>
        <p ref={subtitleRef} className="text-gray-200 text-lg md:text-xl max-w-lg mb-12 leading-relaxed">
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
    </>
  );
};

export default Hero;

// intro portrait update
