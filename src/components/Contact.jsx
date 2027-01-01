import React from 'react';
import { motion } from 'framer-motion';

const links = [
  { label: 'Email Me', value: 'kazikomol2@gmail.com', href: 'mailto:kazikomol2@gmail.com', action: 'Send email →' },
  { label: 'Call / WhatsApp', value: '+880 1952-299873', href: 'tel:+8801952299873', action: 'Call now →' },
  { label: 'LinkedIn', value: 'linkedin.com/in/kazi-komol', href: 'https://www.linkedin.com/in/kazi-komol/', action: 'Open LinkedIn →', external: true },
  { label: 'GitHub', value: 'github.com/kazikomol', href: 'https://github.com/kazikomol', action: 'Open GitHub →', external: true },
];

const Contact = () => (
  <section className="py-20 sm:py-32 px-4 sm:px-6 relative overflow-hidden" id="contact">
    <div className="max-w-7xl mx-auto relative z-10">
      <div className="inline-flex items-center space-x-4 mb-8">
        <span className="w-12 h-[1px] bg-brand-emerald"></span>
        <span className="text-brand-emerald uppercase tracking-[0.3em] text-[10px] font-bold">Get In Touch</span>
      </div>
      <h2 className="text-4xl sm:text-6xl md:text-8xl font-black tracking-tighter leading-[0.9] mb-6">
        LET'S BUILD <span className="text-transparent [-webkit-text-stroke:1.5px_rgba(255,255,255,0.65)] italic">SOMETHING</span> <span className="text-brand-emerald">GREAT.</span>
      </h2>
      <p className="text-gray-200 text-lg max-w-2xl mb-14">Click any option below to contact me directly.</p>
      <div className="grid sm:grid-cols-2 gap-5">
        {links.map((link, i) => (
          <motion.a
            key={link.label}
            href={link.href}
            {...(link.external ? { target: '_blank', rel: 'noopener noreferrer' } : {})}
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: i * 0.08, duration: 0.5 }}
            className="group glass-dark p-7 sm:p-9 rounded-[1.5rem] border border-white/10 hover:border-brand-emerald/60 transition-colors interactive block"
          >
            <p className="text-[10px] text-gray-300 uppercase tracking-widest font-bold mb-3">{link.label}</p>
            <h3 className="text-xl sm:text-2xl font-bold break-all group-hover:text-brand-emerald transition-colors">{link.value}</h3>
            <p className="mt-5 text-xs font-black uppercase tracking-[0.2em] text-brand-emerald">{link.action}</p>
          </motion.a>
        ))}
      </div>
    </div>
    <div aria-hidden="true" className="absolute -bottom-1/2 -right-1/4 w-full h-full bg-brand-emerald/5 rounded-full blur-[150px] -z-10" />
  </section>
);

export default Contact;
