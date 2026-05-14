import React from 'react';
import { motion } from 'framer-motion';
import Hero from './Hero';

import About from './About';
import Skills from './Skills';
import Experience from './Experience';
import Projects from './Projects';
import Contact from './Contact';

const Home = () => {
  return (
    <motion.main
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
    >
      <Hero />

      <About />
      <Skills />
      <Experience />
      <Projects />
      <Contact />
    </motion.main>
  );
};

export default Home;
