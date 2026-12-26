import React, { useState, useEffect } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { motion, useScroll, useMotionValueEvent, AnimatePresence } from 'framer-motion';
import signatureLogo from '../assets/signature-logo.png';
import Magnetic from './Magnetic';

const Navbar = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const { scrollY } = useScroll();
  const location = useLocation();
  const [activeHash, setActiveHash] = useState('');
  const [sigKey, setSigKey] = useState(0);

  useMotionValueEvent(scrollY, "change", (latest) => {
    setScrolled(latest > 50);
  });

  useEffect(() => {
    const handleScroll = () => {
      // Find which section is currently visible
      const sections = ['about', 'skills', 'experience', 'projects', 'contact'];
      let current = '';

      for (let section of sections) {
        const element = document.getElementById(section);
        if (element) {
          const rect = element.getBoundingClientRect();
          if (rect.top <= window.innerHeight / 2 && rect.bottom >= window.innerHeight / 2) {
            current = `#${section}`;
            break;
          }
        }
      }

      if (window.scrollY < 100) {
        current = '';
      }

      setActiveHash(current);
    };

    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const toggleMenu = () => {
    setIsOpen(!isOpen);
  };

  const closeMenu = () => {
    setIsOpen(false);
  };

  const isActive = (path, hash) => {
    if (hash) {
      return location.pathname === '/' && activeHash === hash;
    }
    if (path === '/') {
      return location.pathname === '/' && !activeHash;
    }
    return location.pathname === path;
  };

  const navItems = [
    { name: 'Portfolio', path: '/', hash: '' },
    { name: 'About', path: '/', hash: '#about' },
    { name: 'Skills', path: '/', hash: '#skills' },
    { name: 'Experience', path: '/', hash: '#experience' },
    { name: 'Projects', path: '/', hash: '#projects' },
    { name: 'Blog', path: '/blog', hash: '' },
    { name: 'Resume', path: '/resume', hash: '' },
  ];

  return (
    <motion.nav
      initial={{ y: -100, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ duration: 1, ease: [0.22, 1, 0.36, 1], delay: 0.5 }}
      className={`fixed top-0 w-full z-50 transition-all duration-500 ${scrolled
          ? 'bg-[#0B1118]/80 backdrop-blur-xl border-b border-white/10 py-4'
          : 'bg-transparent border-b border-transparent py-6'
        }`}
    >
      <div className="max-w-7xl mx-auto px-6 flex items-center justify-between">
        <Link
          to="/"
          onClick={closeMenu}
          onMouseEnter={() => setSigKey((k) => k + 1)}
          aria-label="Kazi Komol — home"
          className="flex items-center interactive"
        >
          <motion.img
            key={sigKey}
            alt="Kazi Komol signature logo"
            className="h-11 w-auto select-none"
            src={signatureLogo}
            draggable={false}
            initial={{ clipPath: 'inset(0 100% 0 0)', opacity: 0.4 }}
            animate={{ clipPath: 'inset(0 0% 0 0)', opacity: 1 }}
            transition={{ duration: 2.2, ease: [0.65, 0, 0.35, 1], delay: sigKey === 0 ? 0.9 : 0 }}
          />
        </Link>

        {/* Desktop Menu */}
        <div className="hidden md:flex items-center space-x-8 text-sm font-medium text-gray-200 relative">
          {navItems.map((item) => {
            const active = isActive(item.path, item.hash);
            const isHashLink = !!item.hash;

            return (
              <div key={item.name} className="relative">
                {isHashLink ? (
                  <a
                    className={`hover:text-white transition-colors relative group interactive px-2 py-1 ${active ? 'text-white' : ''}`}
                    href={`${item.path}${item.hash}`}
                  >
                    {item.name}
                    {active && (
                      <motion.span
                        layoutId="nav-indicator"
                        className="absolute -bottom-1 left-0 w-full h-0.5 bg-brand-emerald shadow-[0_0_10px_rgba(16,185,129,0.8)]"
                      />
                    )}
                  </a>
                ) : (
                  <Link
                    className={`hover:text-white transition-colors relative group interactive px-2 py-1 ${active ? 'text-white' : ''}`}
                    to={item.path}
                  >
                    {item.name}
                    {active && (
                      <motion.span
                        layoutId="nav-indicator"
                        className="absolute -bottom-1 left-0 w-full h-0.5 bg-brand-emerald shadow-[0_0_10px_rgba(16,185,129,0.8)]"
                      />
                    )}
                  </Link>
                )}
              </div>
            );
          })}

          <Magnetic>
            <a className="px-5 py-2 bg-white text-black rounded-full hover:bg-brand-emerald hover:text-white transition-all interactive shadow-[0_0_15px_rgba(255,255,255,0.2)] hover:shadow-[0_0_20px_rgba(16,185,129,0.5)]" href="/#contact">
              Let's Talk
            </a>
          </Magnetic>
        </div>

        {/* Mobile Hamburger Button */}
        <button
          className="md:hidden text-gray-200 hover:text-white focus:outline-none interactive"
          onClick={toggleMenu}
          aria-label="Toggle menu"
        >
          <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
            {isOpen ? (
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
            ) : (
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16M4 18h16" />
            )}
          </svg>
        </button>
      </div>

      {/* Mobile Menu Dropdown */}
      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            className="md:hidden bg-[#090E14]/95 backdrop-blur-xl border-b border-white/5 absolute w-full top-20 left-0 shadow-lg overflow-hidden"
          >
            <div className="flex flex-col px-6 py-6 space-y-4 text-center text-sm font-medium text-gray-200">
              {navItems.map((item) => (
                item.hash ? (
                  <a key={item.name} className={`hover:text-white transition-colors block py-2 ${isActive(item.path, item.hash) ? 'text-brand-emerald' : ''}`} onClick={closeMenu} href={`${item.path}${item.hash}`}>{item.name}</a>
                ) : (
                  <Link key={item.name} className={`hover:text-white transition-colors block py-2 ${isActive(item.path, item.hash) ? 'text-brand-emerald' : ''}`} onClick={closeMenu} to={item.path}>{item.name}</Link>
                )
              ))}
              <div className="pt-4 border-t border-white/10">
                <a className="inline-block px-8 py-3 bg-white text-black rounded-full hover:bg-brand-emerald hover:text-white transition-all shadow-[0_0_15px_rgba(255,255,255,0.2)] hover:shadow-[0_0_20px_rgba(16,185,129,0.5)]" onClick={closeMenu} href="/#contact">
                  Let's Talk
                </a>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.nav>
  );
};

export default Navbar;
