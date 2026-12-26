import React from 'react';
import { motion } from 'framer-motion';

const Footer = () => {
  return (
    <footer className="py-20 px-6 border-t border-white/5 bg-brand-dark relative overflow-hidden">
      <div className="max-w-7xl mx-auto flex flex-col md:flex-row justify-between items-center gap-8">
        <motion.div
          initial={{ opacity: 0, x: -20 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true }}
          className="text-2xl font-black tracking-tighter"
        >
          KAZI<span className="text-brand-emerald">.</span>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ delay: 0.2 }}
          className="text-center"
        >
          <p className="text-[10px] text-gray-300 uppercase tracking-[0.4em] font-black mb-2">Developed by</p>
          <p className="text-sm text-gray-200">© 2026 Kazi Komol. All rights reserved.</p>
        </motion.div>

        <div className="flex gap-6">
          {[
            { label: 'LI', href: 'https://www.linkedin.com/in/kazi-komol/' },
            { label: 'GH', href: 'https://github.com/kazikomol' },
          ].map((social) => (
            <motion.a
              key={social.label}
              whileHover={{ y: -5, color: '#10B981' }}
              href={social.href}
              target="_blank"
              rel="noopener noreferrer"
              className="text-[10px] font-black text-gray-300 tracking-widest interactive"
            >
              {social.label}
            </motion.a>
          ))}
        </div>
      </div>

      {/* Decorative line */}
      <div className="absolute bottom-0 left-0 w-full h-[1px] bg-gradient-to-r from-transparent via-brand-emerald/20 to-transparent"></div>
    </footer>
  );
};

export default Footer;
