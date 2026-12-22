import React, { useEffect, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import signatureLogo from '../assets/signature-logo.png';

const PageReveal = () => {
  const [isVisible, setIsVisible] = useState(true);

  useEffect(() => {
    const timer = setTimeout(() => {
      setIsVisible(false);
    }, 2000);
    return () => clearTimeout(timer);
  }, []);

  return (
    <AnimatePresence>
      {isVisible && (
        <motion.div
          initial={{ y: 0 }}
          exit={{ y: "-100%" }}
          transition={{ duration: 0.8, ease: [0.76, 0, 0.24, 1] }}
          className="fixed inset-0 z-[999] bg-[#0B1118] flex items-center justify-center"
        >
          <div className="relative overflow-hidden">
            <motion.img
              src={signatureLogo}
              alt="Kazi Komol"
              initial={{ clipPath: 'inset(0 100% 0 0)', opacity: 0 }}
              animate={{ clipPath: 'inset(0 0% 0 0)', opacity: 1 }}
              transition={{ duration: 1.4, ease: 'easeInOut' }}
              className="w-[min(78vw,380px)] h-auto"
            />
            <motion.div
              initial={{ x: "-100%" }}
              animate={{ x: "100%" }}
              transition={{ duration: 1.5, ease: "easeInOut", repeat: 0 }}
              className="absolute bottom-0 left-0 w-full h-[2px] bg-brand-emerald"
            />
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
};

export default PageReveal;
