import React, { useRef, useEffect } from 'react';
import { motion, useScroll, useTransform, useMotionValue, useSpring } from 'framer-motion';
import gsap from 'gsap';
import profileImg from '../assets/komol2.png';

const Hero = () => {
  const containerRef = useRef(null);
  const imageRef = useRef(null);
  const titleRef = useRef(null);
  const subtitleRef = useRef(null);
  const ctaRef = useRef(null);
  
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start start", "end start"]
  });

  const y = useTransform(scrollYProgress, [0, 1], ["0%", "30%"]);
  const opacity = useTransform(scrollYProgress, [0, 1], [1, 0]);
  const scale = useTransform(scrollYProgress, [0, 1], [1, 1.1]);

  // Mouse tilt effect
  const mouseX = useMotionValue(0.5);
  const mouseY = useMotionValue(0.5);
  const rotateX = useSpring(useTransform(mouseY, [0, 1], [5, -5]), { damping: 25, stiffness: 300 });
  const rotateY = useSpring(useTransform(mouseX, [0, 1], [-5, 5]), { damping: 25, stiffness: 300 });

  useEffect(() => {
    const ctx = gsap.context(() => {
      const tl = gsap.timeline({ defaults: { ease: "power4.out" } });

      // Split text animation for title
      const titleWords = titleRef.current.querySelectorAll('.word');
      
      tl.from(titleWords, {
        y: 100,
        opacity: 0,
        rotateX: -45,
        stagger: 0.1,
        duration: 1.2,
        delay: 0.8
      })
      .from(subtitleRef.current, {
        y: 30,
        opacity: 0,
        filter: "blur(10px)",
        duration: 1
      }, "-=0.8")
      .from(ctaRef.current, {
        scaleX: 0,
        transformOrigin: "left",
        duration: 0.8
      }, "-=0.6")
      .from(".cta-text", {
        opacity: 0,
        x: -20,
        duration: 0.5
      }, "-=0.3")
      .from(".hero-image-container", {
        scale: 0.9,
        opacity: 0,
        duration: 1.5,
        ease: "expo.out"
      }, "-=1.2");
    });

    return () => ctx.revert();
  }, []);

  const handleMouseMove = (e) => {
    if (!imageRef.current) return;
    const rect = imageRef.current.getBoundingClientRect();
    mouseX.set((e.clientX - rect.left) / rect.width);
    mouseY.set((e.clientY - rect.top) / rect.height);
  };

  const handleMouseLeave = () => {
    mouseX.set(0.5);
    mouseY.set(0.5);
  };

  return (
    <header ref={containerRef} className="relative min-h-screen flex items-center pt-20 px-6 overflow-hidden">
      <motion.div style={{ y, opacity, scale }} className="max-w-7xl mx-auto grid lg:grid-cols-2 gap-16 items-center w-full relative z-10">
        <div className="flex flex-col">
          <motion.p 
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.6, duration: 0.8 }}
            className="text-brand-emerald font-bold tracking-[0.2em] uppercase text-[10px] mb-6 flex items-center gap-3"
          >
            <span className="w-8 h-[1px] bg-brand-emerald/50"></span>
            Open For New Projects
          </motion.p>
          
          <h1 ref={titleRef} className="text-[clamp(3.5rem,8vw,6rem)] font-black leading-[0.9] tracking-tighter mb-8 perspective-1000">
            <div className="overflow-hidden inline-block mr-4">
              <span className="word inline-block">KAZI</span>
            </div>
            <div className="overflow-hidden inline-block text-brand-emerald">
              <span className="word inline-block">KOMOL</span>
            </div>
          </h1>

          <p ref={subtitleRef} className="text-gray-400 text-lg md:text-xl max-w-lg mb-12 leading-relaxed">
            Crafting immersive digital experiences through <span className="text-white italic">motion</span>, 
            high-performance code, and <span className="text-white italic">purposeful</span> design.
          </p>

          <div className="flex items-center space-x-8 group interactive cursor-pointer w-fit">
            <div className="relative">
              <div ref={ctaRef} className="w-16 h-[2px] bg-brand-emerald group-hover:w-24 transition-all duration-500 ease-expo"></div>
            </div>
            <span className="cta-text text-sm uppercase tracking-[0.3em] font-bold group-hover:text-brand-emerald transition-colors duration-300">
              Explore Portfolio
            </span>
          </div>
        </div>

        <div className="hero-image-container relative">
          <motion.div 
            ref={imageRef}
            onMouseMove={handleMouseMove}
            onMouseLeave={handleMouseLeave}
            style={{ rotateX, rotateY, perspective: 1000 }}
            className="aspect-[4/5] bg-brand-card rounded-2xl overflow-hidden relative group border border-white/10 hover:border-brand-emerald/30 shadow-2xl transition-colors duration-500"
          >
            {/* Spotlight Overlay */}
            <motion.div 
              className="absolute inset-0 z-20 pointer-events-none transition-opacity duration-300 opacity-0 group-hover:opacity-100"
              style={{
                background: `radial-gradient(circle at calc(var(--mouse-x, 0.5) * 100%) calc(var(--mouse-y, 0.5) * 100%), rgba(16, 185, 129, 0.15), transparent 40%)`
              }}
            />
            
            <motion.img
              style={{ translateZ: 50 }}
              alt="Kazi Komol"
              className="w-full h-full object-cover scale-110 group-hover:scale-105 transition-transform duration-1000 ease-out grayscale group-hover:grayscale-0"
              src={profileImg}
            />
            
            {/* Glassy overlay */}
            <div className="absolute inset-0 bg-gradient-to-t from-brand-dark via-transparent to-transparent opacity-80 pointer-events-none z-10"></div>
          </motion.div>

          {/* Decorative floating elements */}
          <div className="absolute -top-10 -right-10 w-40 h-40 bg-brand-emerald/10 rounded-full blur-[80px] -z-10 animate-pulse"></div>
          <div className="absolute -bottom-10 -left-10 w-40 h-40 bg-blue-500/10 rounded-full blur-[80px] -z-10 animate-pulse" style={{ animationDelay: '2s' }}></div>
        </div>
      </motion.div>

      {/* Floating particles */}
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
