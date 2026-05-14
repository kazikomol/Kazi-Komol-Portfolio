import React from 'react';
import { motion } from 'framer-motion';

const Blog = () => {
  return (
    <div className="relative pt-32 pb-20 px-6 max-w-7xl mx-auto min-h-[80vh] flex flex-col items-center justify-center text-center overflow-hidden">
      {/* Decorative ambient background */}
      <motion.div 
        animate={{ 
          scale: [1, 1.2, 1],
          opacity: [0.1, 0.3, 0.1]
        }}
        transition={{ duration: 8, repeat: Infinity, ease: "easeInOut" }}
        className="absolute top-1/4 left-1/4 w-[400px] h-[400px] bg-brand-emerald/20 rounded-full blur-[100px] pointer-events-none mix-blend-screen z-0"
      ></motion.div>
      <motion.div 
        animate={{ 
          scale: [1, 1.5, 1],
          opacity: [0.1, 0.2, 0.1]
        }}
        transition={{ duration: 10, repeat: Infinity, ease: "easeInOut", delay: 2 }}
        className="absolute bottom-1/4 right-1/4 w-[500px] h-[500px] bg-blue-500/10 rounded-full blur-[120px] pointer-events-none mix-blend-screen z-0"
      ></motion.div>

      <div className="relative z-10 flex flex-col items-center">
        <motion.h1 
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, ease: "easeOut" }}
          className="text-6xl md:text-8xl font-extrabold tracking-tighter mb-6"
        >
          My <span className="text-brand-emerald italic text-stroke text-transparent">Blog</span>
        </motion.h1>
        
        <motion.p 
          initial={{ opacity: 0, filter: "blur(10px)" }}
          animate={{ opacity: 1, filter: "blur(0px)" }}
          transition={{ duration: 1, delay: 0.3 }}
          className="text-xl text-gray-400 max-w-2xl mx-auto mb-12 leading-relaxed"
        >
          I am currently working on sharing my thoughts, experiences, and tutorials. Stay tuned for exciting content!
        </motion.p>
        
        <motion.div 
          initial={{ opacity: 0, scale: 0.8 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.5, delay: 0.6, type: "spring", stiffness: 200 }}
          className="px-10 py-4 bg-brand-emerald/10 border border-brand-emerald/30 rounded-full text-brand-emerald font-bold tracking-widest uppercase shadow-[0_0_20px_rgba(16,185,129,0.2)]"
        >
          <motion.span
            animate={{ opacity: [1, 0.5, 1] }}
            transition={{ duration: 2, repeat: Infinity, ease: "easeInOut" }}
          >
            Coming Soon
          </motion.span>
        </motion.div>
      </div>
    </div>
  );
};

export default Blog;
