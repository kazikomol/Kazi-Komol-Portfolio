import React, { useState, useEffect, useRef } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Link } from 'react-router-dom';
import gsap from 'gsap';
import portfolioCover from '../assets/portfolio-cover.jpg';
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


const IntroOverlay = () => {
  const [show, setShow] = useState(true);
  useEffect(() => {
    const t = setTimeout(() => setShow(false), 5200);
    return () => clearTimeout(t);
  }, []);
  return (
    <AnimatePresence>
      {show && (
        <motion.div
          className="fixed inset-0 z-[100] overflow-hidden"
          style={{ background: 'radial-gradient(ellipse at 50% 85%, rgba(16,185,129,0.35), transparent 55%), radial-gradient(ellipse at center, #06231a 0%, #030a07 70%)' }}
          exit={{ y: '-100%' }}
          transition={{ duration: 0.9, ease: [0.76, 0, 0.24, 1] }}
        >
          {/* Designation on top */}
          <motion.p
            initial={{ opacity: 0, y: -30, letterSpacing: '0.6em' }}
            animate={{ opacity: 1, y: 0, letterSpacing: '0.18em' }}
            transition={{ delay: 0.2, duration: 0.9, ease: [0.22, 1, 0.36, 1] }}
            className="absolute top-[17%] left-0 right-0 text-center text-white font-bold uppercase text-[clamp(0.8rem,2.6vw,1.9rem)] z-20 px-4"
          >
            Full-Stack Developer &amp; UI/UX Designer
          </motion.p>

          {/* Giant PORTFOLIO behind */}
          <div aria-hidden="true" className="absolute inset-x-0 top-[27%] flex justify-center whitespace-nowrap z-10 select-none">
            {'PORTFOLIO'.split('').map((l, i) => (
              <motion.span
                key={i}
                initial={{ y: 160, opacity: 0, rotateX: -60 }}
                animate={{ y: 0, opacity: 1, rotateX: 0 }}
                transition={{ delay: 0.8 + i * 0.09, duration: 0.75, ease: [0.22, 1, 0.36, 1] }}
                className="inline-block font-black leading-none tracking-tighter text-[#10b981] text-[clamp(4.5rem,15.5vw,15rem)]"
                style={{ textShadow: '0 0 45px rgba(16,185,129,0.45)' }}
              >
                {l}
              </motion.span>
            ))}
          </div>

          {/* Hi I'm script */}
          <motion.p
            initial={{ opacity: 0, x: 40, rotate: -8 }}
            animate={{ opacity: 1, x: 0, rotate: -6 }}
            transition={{ delay: 2.6, duration: 0.7, ease: 'easeOut' }}
            className="absolute top-[24%] right-[10%] z-30 text-white italic font-serif text-[clamp(1rem,2.4vw,1.8rem)] hidden sm:block"
          >
            Hi, I&apos;m Kazi Komol
          </motion.p>

          {/* Animated back-glow so body is visible */}
          <motion.div
            aria-hidden="true"
            initial={{ opacity: 0, scale: 0.7 }}
            animate={{ opacity: [0, 1, 0.75, 1], scale: [0.7, 1.05, 0.98, 1.05] }}
            transition={{ delay: 1.7, duration: 3.2, repeat: Infinity, repeatType: 'mirror', ease: 'easeInOut' }}
            className="absolute bottom-[2%] left-0 right-0 mx-auto z-[15] h-[68vh] w-[68vh] max-w-[92vw] rounded-full"
            style={{ background: 'radial-gradient(circle, rgba(16,185,129,0.55) 0%, rgba(16,185,129,0.28) 42%, rgba(16,185,129,0.08) 62%, transparent 72%)', filter: 'blur(6px)' }}
          />
          <motion.div
            aria-hidden="true"
            initial={{ opacity: 0, rotate: 0 }}
            animate={{ opacity: 0.8, rotate: 360 }}
            transition={{ opacity: { delay: 1.9, duration: 0.8 }, rotate: { duration: 14, repeat: Infinity, ease: 'linear' } }}
            className="absolute bottom-[6%] left-0 right-0 mx-auto z-[16] h-[60vh] w-[60vh] max-w-[88vw] rounded-full"
            style={{ background: 'conic-gradient(from 0deg, transparent 0deg, rgba(52,255,190,0.35) 55deg, transparent 120deg, rgba(16,185,129,0.25) 210deg, transparent 300deg)', WebkitMaskImage: 'radial-gradient(circle, transparent 58%, black 60%, black 72%, transparent 76%)', maskImage: 'radial-gradient(circle, transparent 58%, black 60%, black 72%, transparent 76%)' }}
          />
          <motion.div
            aria-hidden="true"
            animate={{ opacity: [0.45, 0.9, 0.45], scaleX: [0.9, 1.08, 0.9] }}
            transition={{ duration: 2.6, repeat: Infinity, ease: 'easeInOut' }}
            className="absolute bottom-[1%] left-0 right-0 mx-auto z-[17] h-[9vh] w-[62vh] max-w-[90vw] rounded-[100%]"
            style={{ background: 'radial-gradient(ellipse, rgba(52,255,190,0.55), rgba(16,185,129,0.18) 55%, transparent 72%)', filter: 'blur(10px)' }}
          />

          {/* Cutout portrait in front */}
          <motion.img
            src={heroCutout}
            alt="Kazi Komol"
            initial={{ opacity: 0, y: 180, scale: 0.96 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            transition={{ delay: 1.9, duration: 1.1, ease: [0.22, 1, 0.36, 1] }}
            className="absolute bottom-0 left-0 right-0 mx-auto z-20 h-[72vh] w-auto max-w-[92vw] object-contain drop-shadow-[0_0_28px_rgba(16,185,129,0.55)]"
          />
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
      className="relative min-h-screen flex flex-col items-center justify-center text-center px-6 pt-20 pb-12 overflow-hidden"
    >
      <div className="max-w-4xl mx-auto flex flex-col items-center justify-center relative z-10 w-full">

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
    </>
  );
};

export default Hero;
