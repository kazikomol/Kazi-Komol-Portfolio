import React, { useState, useEffect, useRef } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import gsap from 'gsap';
import Magnetic from './Magnetic';

const Contact = () => {
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isSubmitted, setIsSubmitted] = useState(false);
  const headingRef = useRef(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.from(".contact-heading span", {
        y: 100,
        opacity: 0,
        stagger: 0.1,
        duration: 1,
        ease: "expo.out",
        scrollTrigger: {
          trigger: headingRef.current,
          start: "top 80%",
        }
      });
    }, headingRef);
    return () => ctx.revert();
  }, []);

  const handleSubmit = (e) => {
    e.preventDefault();
    setIsSubmitting(true);
    setTimeout(() => {
      setIsSubmitting(false);
      setIsSubmitted(true);
      setTimeout(() => {
        setIsSubmitted(false);
        e.target.reset();
      }, 4000);
    }, 1500);
  };

  const formVariants = {
    hidden: { opacity: 0, x: 20 },
    visible: {
      opacity: 1,
      x: 0,
      transition: {
        staggerChildren: 0.1,
        delayChildren: 0.4
      }
    }
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 10 },
    visible: { opacity: 1, y: 0 }
  };

  return (
    <section className="py-20 sm:py-32 px-4 sm:px-6 relative overflow-hidden" id="contact">
      <div className="max-w-7xl mx-auto grid lg:grid-cols-2 gap-24 items-start relative z-10">
        <div ref={headingRef} className="space-y-12">
          <div className="inline-flex items-center space-x-4">
            <span className="w-12 h-[1px] bg-brand-emerald"></span>
            <span className="text-brand-emerald uppercase tracking-[0.3em] text-[10px] font-bold">Get In Touch</span>
          </div>

          <h2 className="contact-heading text-4xl sm:text-6xl md:text-8xl font-black tracking-tighter leading-[0.9]">
            <span className="block overflow-hidden">
              <span className="block">LET'S BUILD</span>
            </span>

            {/* Hollow / Border-only text */}
            <span className="block overflow-hidden text-transparent [-webkit-text-stroke:1.5px_rgba(255,255,255,0.3)] italic">
              <span className="block">SOMETHING</span>
            </span>

            <span className="block overflow-hidden text-brand-emerald">
              <span className="block">GREAT.</span>
            </span>
          </h2>

          <div className="space-y-8 pt-8">
            <div className="group interactive cursor-pointer w-fit">
              <p className="text-[10px] text-gray-500 uppercase tracking-widest font-bold mb-2">Email Me</p>
              <h3 className="text-2xl md:text-3xl font-bold group-hover:text-brand-emerald transition-colors duration-300">kazikomol2@gmail.com</h3>
            </div>

            <div className="group interactive cursor-pointer w-fit">
              <p className="text-[10px] text-gray-500 uppercase tracking-widest font-bold mb-2">Call Me</p>
              <h3 className="text-2xl md:text-3xl font-bold group-hover:text-brand-emerald transition-colors duration-300">+8801952299873</h3>
            </div>
          </div>

          {/* Social Media Links Section with Section Title */}
          <div className="pt-12 border-t border-white/5 space-y-4">
            <p className="text-[10px] text-gray-500 uppercase tracking-widest font-bold">Social Profiles</p>
            <div className="flex gap-8">
              {[
                { label: 'LinkedIn', href: 'https://www.linkedin.com/in/kazi-komol/' },
                { label: 'GitHub', href: 'https://github.com/kazikomol' },
              ].map((social) => (
                <a key={social.label} href={social.href} target="_blank" rel="noopener noreferrer" className="text-xs font-black uppercase tracking-[0.2em] text-gray-500 hover:text-brand-emerald transition-colors interactive">
                  {social.label}
                </a>
              ))}
            </div>
          </div>
        </div>

        <motion.div
          variants={formVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
          className="glass-dark p-6 sm:p-12 rounded-[2.5rem] border border-white/5 shadow-2xl"
        >
          <form className="space-y-10" onSubmit={handleSubmit}>
            <motion.div variants={itemVariants} className="space-y-3 group">
              <label className="text-[10px] uppercase tracking-widest text-gray-500 font-black group-focus-within:text-brand-emerald transition-colors">Name</label>
              <input
                required
                className="w-full bg-transparent border-b border-white/5 focus:border-brand-emerald py-4 text-xl outline-none transition-all interactive"
                placeholder="What's your name?"
                type="text"
              />
            </motion.div>

            <motion.div variants={itemVariants} className="space-y-3 group">
              <label className="text-[10px] uppercase tracking-widest text-gray-500 font-black group-focus-within:text-brand-emerald transition-colors">Email</label>
              <input
                required
                className="w-full bg-transparent border-b border-white/5 focus:border-brand-emerald py-4 text-xl outline-none transition-all interactive"
                placeholder="Where can I reach you?"
                type="email"
              />
            </motion.div>

            <motion.div variants={itemVariants} className="space-y-3 group">
              <label className="text-[10px] uppercase tracking-widest text-gray-500 font-black group-focus-within:text-brand-emerald transition-colors">Message</label>
              <textarea
                required
                className="w-full bg-transparent border-b border-white/5 focus:border-brand-emerald py-4 text-xl outline-none transition-all interactive resize-none"
                placeholder="What are we building?"
                rows="4"
              ></textarea>
            </motion.div>

            <motion.div variants={itemVariants} className="pt-6">
              <Magnetic>
                <button
                  disabled={isSubmitting || isSubmitted}
                  className={`w-full py-6 rounded-full font-black tracking-[0.2em] uppercase text-xs transition-all duration-500 interactive
                    ${isSubmitted ? 'bg-brand-emerald text-white' : 'bg-white text-brand-dark hover:bg-brand-emerald hover:text-white'}
                  `}
                  type="submit"
                >
                  {isSubmitting ? 'Sending...' : isSubmitted ? 'Message Sent' : 'Send Inquiry'}
                </button>
              </Magnetic>
            </motion.div>
          </form>
        </motion.div>
      </div>

      {/* Dynamic Background Glow */}
      <motion.div
        animate={{
          x: [0, 100, 0],
          y: [0, -50, 0],
        }}
        transition={{ duration: 20, repeat: Infinity, ease: "linear" }}
        className="absolute -bottom-1/2 -right-1/4 w-full h-full bg-brand-emerald/5 rounded-full blur-[150px] -z-10"
      />
    </section>
  );
};

export default Contact;