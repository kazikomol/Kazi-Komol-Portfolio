import React from 'react';
import { motion } from 'framer-motion';

const Skills = () => {
  const skillCategories = [
    {
      title: 'Frontend & Frameworks',
      skills: ['JavaScript (ES6+)', 'React.js', 'Next.js', 'React Router', 'Tailwind CSS', 'DaisyUI', 'HeroUI', 'HTML5', 'CSS3', 'Responsive Design', 'Framer Motion']
    },
    {
      title: 'Backend & Database',
      skills: ['Node.js', 'Express.js', 'REST APIs', 'MongoDB', 'MySQL', 'JWT', 'Better Auth', 'Google OAuth']
    },
    {
      title: 'Languages',
      skills: ['JavaScript', 'C', 'C++', 'Java']
    },
    {
      title: 'UI/UX & Product',
      skills: ['Figma', 'UI/UX Design', 'User Flows', 'Wireframing', 'Prototyping', 'Requirement Analysis', 'SRS', 'SDLC', 'Jira']
    },
    {
      title: 'Tools & Platforms',
      skills: ['Git', 'GitHub', 'VS Code', 'Vercel', 'Canva', 'Meta Business Suite']
    }
  ];

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: { staggerChildren: 0.05 }
    }
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 20, scale: 0.9 },
    visible: {
      opacity: 1,
      y: 0,
      scale: 1,
      transition: { duration: 0.5, ease: [0.22, 1, 0.36, 1] }
    }
  };

  return (
    <section className="py-32 px-6 relative" id="skills">
      <div className="max-w-7xl mx-auto">
        <div className="flex flex-col items-center mb-24 text-center">
          <div className="inline-flex items-center space-x-4 mb-6">
            <span className="w-12 h-[1px] bg-brand-emerald"></span>
            <span className="text-brand-emerald uppercase tracking-[0.3em] text-[10px] font-bold">Capabilities</span>
            <span className="w-12 h-[1px] bg-brand-emerald"></span>
          </div>
          <h2 className="text-5xl md:text-6xl font-black tracking-tighter">TECHNICAL <span className="text-brand-emerald">ARSENAL</span></h2>
        </div>

        <div className="grid gap-12">
          {skillCategories.map((category, idx) => (
            <motion.div
              key={idx}
              variants={containerVariants}
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true, margin: "-50px" }}
              className="space-y-8"
            >
              <h3 className="text-xs text-brand-emerald uppercase tracking-[0.3em] font-black border-b border-white/5 pb-4">{category.title}</h3>
              <div className="flex flex-wrap gap-3">
                {category.skills.map((skill, sIdx) => (
                  <motion.span
                    key={sIdx}
                    variants={itemVariants}
                    whileHover={{
                      y: -5,
                      scale: 1.05,
                      backgroundColor: "rgba(16, 185, 129, 0.15)",
                      borderColor: "rgba(16, 185, 129, 0.5)",
                    }}
                    className="px-5 py-2.5 border border-white/5 bg-brand-card/50 backdrop-blur-sm rounded-xl text-sm text-white cursor-default transition-all duration-300 interactive"
                  >
                    {skill}
                  </motion.span>
                ))}
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Skills;
