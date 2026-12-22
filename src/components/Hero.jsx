import React, { useState, useEffect, useRef } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Link } from 'react-router-dom';
import gsap from 'gsap';
import portfolioCover from '../assets/portfolio-cover.jpg';
import heroCutout from '../assets/hero-cutout.png';
import signatureLogo from '../assets/signature-logo.png';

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
    try {
      if (window.location.hash) return false;
    } catch (e) {}
    introPlayedOnce = true;
    return true;
  });
  useEffect(() => {
    if (!show && window.location.hash) {
      const el = document.querySelector(window.location.hash);
      if (el) setTimeout(() => el.scrollIntoView({ behavior: 'smooth' }), 350);
    }
    if (!show) return;
    const t = setTimeout(() => setShow(false), 5200);
    const ctx = gsap.context(() => {
      gsap.fromTo('.intro-letter',
        { y: 220, opacity: 0, rotateX: -90, filter: 'blur(14px)', transformPerspective: 900 },
        { y: 0, opacity: 1, rotateX: 0, filter: 'blur(0px)', duration: 1.15, delay: 0.7, stagger: 0.09, ease: 'expo.out' });
      gsap.to('.intro-word', { scaleY: 1.52, duration: 2.4, delay: 1.9, ease: 'sine.inOut', yoyo: true, repeat: -1, transformOrigin: 'top center' });
      gsap.fromTo('.intro-sweep', { x: '-130%', opacity: 0 }, { x: '130%', opacity: 1, duration: 1.8, delay: 2.0, ease: 'power3.inOut' });
      gsap.utils.toArray('.intro-particle').forEach((el, i) => {
        gsap.to(el, { y: -90 - (i % 5) * 22, x: (i % 2 ? 26 : -26), opacity: 0, duration: 3.4 + (i % 4) * 0.7, delay: 0.6 + i * 0.16, repeat: -1, ease: 'sine.out' });
      });
      gsap.fromTo('.intro-letter',
        { textShadow: '0 0 0px rgba(20,185,130,0)' },
        { textShadow: '0 0 42px rgba(20,185,130,0.55)', duration: 1.6, delay: 1.8, stagger: 0.08, ease: 'sine.inOut', yoyo: true, repeat: -1 });
    });
    return () => { clearTimeout(t); ctx.revert(); };
  }, [show]);
  return (
    <AnimatePresence>
      {show && (
        <motion.div
          className="fixed inset-0 z-[100] overflow-hidden"
          style={{ background: 'radial-gradient(ellipse at 50% 68%, #17613c 0%, #0a3d27 30%, #052417 52%, #020a06 78%, #010302 100%)' }}
          exit={{ y: '-100%' }}
          transition={{ duration: 0.9, ease: [0.76, 0, 0.24, 1] }}
        >
          <motion.p
            initial={{ opacity: 0, y: -30, letterSpacing: '0.6em' }}
            animate={{ opacity: 1, y: 0, letterSpacing: '0.38em' }}
            transition={{ delay: 0.2, duration: 0.9, ease: [0.22, 1, 0.36, 1] }}
            className="absolute top-[11%] left-0 right-0 text-center text-white/95 font-medium uppercase text-[clamp(0.8rem,1.7vw,1.45rem)] z-[18] px-4" style={{ fontFamily: "'Oswald', sans-serif" }}
          >
            Full-Stack Developer &amp; UI/UX Designer
          </motion.p>
          <div aria-hidden="true" className="intro-word absolute inset-x-0 top-[23%] flex justify-center whitespace-nowrap z-10 select-none origin-top scale-y-[1.45]">
            {'PORTFOLIO'.split('').map((l, i) => (
              <span key={i}
                className="intro-letter inline-block leading-none tracking-normal text-[#14b982] text-[clamp(5.5rem,21vw,21rem)]" style={{ fontFamily: "'Anton', sans-serif", opacity: 0 }}
              >{l}</span>
            ))}
          </div>
          <motion.p
            initial={{ opacity: 0, x: 40, rotate: -8 }}
            animate={{ opacity: 1, x: 0, rotate: -6 }}
            transition={{ delay: 2.6, duration: 0.7, ease: 'easeOut' }}
            className="absolute top-[24%] right-[10%] z-30 text-white italic font-serif text-[clamp(1rem,2.4vw,1.8rem)] hidden sm:block"
          >
            Hi, I&apos;m Kazi Komol
          </motion.p>
          <motion.div aria-hidden="true"
            initial={{ opacity: 0, scale: 0.7 }}
            animate={{ opacity: [0, 1, 0.75, 1], scale: [0.7, 1.05, 0.98, 1.05] }}
            transition={{ delay: 1.7, duration: 3.2, repeat: Infinity, repeatType: 'mirror', ease: 'easeInOut' }}
            className="absolute bottom-[2%] left-0 right-0 mx-auto z-[15] h-[68vh] w-[68vh] max-w-[92vw] rounded-full"
            style={{ background: 'radial-gradient(circle, rgba(16,185,129,0.55) 0%, rgba(16,185,129,0.28) 42%, rgba(16,185,129,0.08) 62%, transparent 72%)', filter: 'blur(6px)' }}
          />
          <motion.img
            src={heroCutout}
            alt="Kazi Komol"
            initial={{ opacity: 0, y: 180, scale: 0.96 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            transition={{ delay: 1.9, duration: 1.1, ease: [0.22, 1, 0.36, 1] }}
            className="absolute bottom-0 left-0 right-0 mx-auto z-20 h-[82vh] w-auto max-w-[92vw] object-contain drop-shadow-[0_0_28px_rgba(16,185,129,0.55)]"
          />
          <div aria-hidden="true" className="absolute inset-x-0 bottom-0 h-[42%] z-[25] pointer-events-none" style={{ background: 'linear-gradient(to top, rgba(0,0,0,0.88) 0%, rgba(0,0,0,0.55) 38%, rgba(0,0,0,0.18) 68%, transparent 100%)' }} />
          <div aria-hidden="true" className="intro-sweep absolute top-0 bottom-0 left-0 w-[45%] z-[26] pointer-events-none" style={{ background: 'linear-gradient(105deg, transparent 0%, rgba(255,255,255,0.10) 45%, rgba(20,185,130,0.16) 55%, transparent 100%)', transform: 'translateX(-130%)' }} />
          {Array.from({ length: 22 }).map((_, i) => (
            <span key={i} aria-hidden="true" className="intro-particle absolute z-[24] rounded-full pointer-events-none" style={{ left: `${6 + (i * 41) % 88}%`, bottom: `${8 + (i * 17) % 42}%`, width: i % 3 === 0 ? 5 : 3, height: i % 3 === 0 ? 5 : 3, background: 'rgba(52,255,190,0.85)', boxShadow: '0 0 12px rgba(20,185,130,0.9)', opacity: 0.85 }} />
          ))}
          <div aria-hidden="true" className="absolute inset-0 z-[27] pointer-events-none opacity-[0.05]" style={{ backgroundImage: 'radial-gradient(rgba(255,255,255,0.9) 0.6px, transparent 0.6px)', backgroundSize: '4px 4px' }} />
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
