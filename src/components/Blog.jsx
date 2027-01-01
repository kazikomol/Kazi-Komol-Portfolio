import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import robiRoadshowImg from '../assets/blog/robi-roadshow.jpg';
import coHeadBadgeImg from '../assets/blog/co-head-badge.jpg';

const posts = [
  {
    slug: 'treasure-hunt-36-teams',
    category: 'Event Memory',
    role: 'Co-Head of Event & Operations, UIU APP Forum',
    title: 'Leading a Treasure Hunt with 36 Teams',
    excerpt: 'Planning and running a campus-wide competition taught me that a good event is mostly invisible work: clear rules, ready volunteers, and calm problem-solving when the plan meets reality.',
    body: [
      'One of my favourite memories as Co-Head of Event & Operations at the UIU APP Forum is our campus-wide Treasure Hunt, where 36 teams competed across the university. From the outside, a treasure hunt looks like pure fun. From the operations side, it is a logistics puzzle: clues have to be placed, routes have to make sense, volunteers have to know exactly where to stand, and every team has to feel the competition is fair.',
      'My job was to plan the event end to end with my team — forming the volunteer team, assigning responsibilities, and making sure everyone knew their part before the first team started. On the day, the real work was coordination: keeping communication flowing between checkpoints, answering questions quickly, and solving small problems before they became big ones.',
      'What I remember most is the energy. Thirty-six teams running around campus, solving clues, and competing seriously — that atmosphere is created by preparation nobody sees. This event taught me that leadership in operations is not about being the loudest person in the room. It is about building a team and a plan strong enough that, on the day, everything feels effortless.',
    ],
    lesson: 'A great event feels effortless to participants because the team did the hard work before it started.',
  },
  {
    slug: 'robi-bdapps-roadshow',
    image: robiRoadshowImg,
    imageAlt: 'UIU APP Forum team with Robi and bdapps guests at the National Android Development Bootcamp roadshow, Dhaka region',
    imageCaption: 'Our team with Robi and bdapps guests at the National Android Development Bootcamp roadshow, Dhaka region, at UIU.',
    category: 'Partner Event',
    role: 'Co-Head of Event & Operations, UIU APP Forum',
    title: 'Hosting the Robi & bdapps Roadshow at UIU',
    excerpt: 'Coordinating with Robi Axiata PLC and bdapps for the National Android Development Bootcamp roadshow showed me how university events connect students with the real tech industry.',
    body: [
      'When the National Android Development Bootcamp 2026 Dhaka Region Roadshow came to UIU, organized by Robi Axiata PLC and bdapps in collaboration with our university, I led the event team from the UIU APP Forum side. It was a different kind of responsibility from our internal events: now we were representing our university in front of a national telecom company and a platform that supports app developers across Bangladesh.',
      'Working with external partners means everything has to be clear and professional — schedules, venue readiness, guest reception, registration, and making sure students actually show up and benefit. I coordinated between our volunteer team, the university, and the partner side so the program ran smoothly from start to finish.',
      'For me, the memory is not just the event itself. It is watching students hear directly from industry people about building Android apps and publishing them through bdapps. Events like this close the gap between classroom learning and the real tech world, and being part of making that happen is exactly why I love operations work.',
    ],
    lesson: 'Professionalism is in the details: partners remember how organized your team was long after the event ends.',
  },
  {
    slug: 'design-thinking-applink',
    category: 'Partner Event',
    role: 'Co-Head of Event & Operations, UIU APP Forum',
    title: 'Design Thinking & Innovation with Applink',
    excerpt: 'Organizing a session with hSenid Mobile and Banglalink on design thinking, entrepreneurship, and venture development connected my event work with my interest in product and design.',
    body: [
      'The Design Thinking & Innovation session with Applink, organized with hSenid Mobile and Banglalink, is a special memory because it sat right where my interests meet: technology, design, and building products people actually want. The session focused on design thinking, entrepreneurship, and venture development — how ideas become real products and businesses.',
      'As part of the organizing team, my responsibility was making sure the event itself worked: coordination, logistics, and a smooth experience for guests and students. But I was also listening as a student. Hearing how industry teams think about users and innovation changed how I approach my own UI/UX design work — start from the problem and the user, not from the screen.',
      'That is the hidden value of volunteering in operations. You are not only running events; you are in the room, learning from people who build products for a living, and building relationships with companies and institutions along the way.',
    ],
    lesson: 'Start from the user and the problem. Good design — and good events — follow from that.',
  },
  {
    slug: 'junior-executive-to-co-head',
    image: coHeadBadgeImg,
    imageAlt: 'Kazi Komol Co-Head of Event and Operations badge and nameplate, UIU APP Forum executive committee',
    imageCaption: 'My Co-Head of Event & Operations badge and nameplate, UIU APP Forum executive committee.',
    category: 'My Journey',
    role: 'UIU APP Forum Volunteer',
    title: 'From Junior Executive to Co-Head: My APP Forum Journey',
    excerpt: 'I joined the UIU APP Forum as a Junior Executive in July 2024. A little over a year later, I became Co-Head of Event & Operations. This is what that journey taught me.',
    body: [
      'In July 2024, I joined the UIU APP Forum as a Junior Executive. At that stage, my work was support work: helping with event operations, communicating with guests and partners, and learning how a university forum actually runs behind the scenes. It was not glamorous, but it was the best possible training — I learned by being present, reliable, and willing to take responsibility.',
      'In October 2025, I became Co-Head of Event & Operations. The responsibility changed completely. Now I form teams, assign responsibilities, coordinate with external partners, and oversee execution from planning to the final moment of an event. When something goes wrong, the team looks to you — and you have to stay calm and solve it.',
      'This journey is volunteer work, and I am proud to say that clearly. Nobody paid me to learn leadership, stakeholder communication, logistics, and team management — I earned those skills by showing up, event after event. Whatever internship or job I do next, this experience of leading real teams and delivering real events will stay with me.',
    ],
    lesson: 'Reliability comes first. Leadership is given to the people who showed up and delivered, again and again.',
  },
  {
    slug: 'campus-ambassador-cse-fest',
    category: 'Event Memory',
    role: 'Campus Ambassador, UIU CSE FEST 2025',
    title: 'Being a Campus Ambassador at UIU CSE FEST 2025',
    excerpt: 'Promoting our CSE fest on campus and on social media taught me the other side of events: not just running them, but bringing people to them.',
    body: [
      'As a Campus Ambassador for UIU CSE FEST 2025, my role was different from operations. This time, the job was promotion: spreading the word on campus, creating excitement, and using social media to boost the fest\'s brand awareness and student engagement.',
      'It taught me that an event can be perfectly organized and still fail if people do not know about it or do not feel invited. Communication is part of the product. The way you announce, remind, and build energy before the day decides how many people walk through the door.',
      'I have also volunteered at UIU CSE Project Show events, supporting student teams presenting their work. Together, these experiences gave me the full picture of university events — promotion, operations, and supporting participants — and made me a more complete event person.',
    ],
    lesson: 'An event is only as good as its communication. Bringing people in is half the work.',
  },
];

const Blog = () => {
  const [selected, setSelected] = useState(null);

  useEffect(() => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }, [selected]);

  return (
    <div className="relative pt-32 pb-24 px-6 max-w-7xl mx-auto min-h-[80vh] overflow-hidden">
      <motion.div
        animate={{ scale: [1, 1.2, 1], opacity: [0.1, 0.25, 0.1] }}
        transition={{ duration: 8, repeat: 0, ease: 'easeInOut' }}
        className="absolute top-1/4 left-1/4 w-[400px] h-[400px] bg-brand-emerald/20 rounded-full blur-[100px] pointer-events-none mix-blend-screen z-0"
      />

      <div className="relative z-10">
        <AnimatePresence mode="wait">
          {!selected ? (
            <motion.div
              key="list"
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -20 }}
              transition={{ duration: 0.6, ease: 'easeOut' }}
            >
              <div className="text-center mb-20">
                <div className="inline-flex items-center space-x-4 mb-6">
                  <span className="w-12 h-[1px] bg-brand-emerald"></span>
                  <span className="text-brand-emerald uppercase tracking-[0.3em] text-[10px] font-bold">Event Experience & Memories</span>
                  <span className="w-12 h-[1px] bg-brand-emerald"></span>
                </div>
                <h1 className="text-6xl md:text-8xl font-extrabold tracking-tighter mb-6">
                  My <span className="text-brand-emerald italic">Blog</span>
                </h1>
                <p className="text-xl text-gray-200 max-w-2xl mx-auto leading-relaxed">
                  Stories from my volunteer journey in event & operations — the events I helped run, the partners I worked with, and what each experience taught me.
                </p>
              </div>

              <div className="grid md:grid-cols-2 gap-8">
                {posts.map((post, i) => (
                  <motion.article
                    key={post.slug}
                    initial={{ opacity: 0, y: 40 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true, margin: '-50px' }}
                    transition={{ delay: i * 0.1, duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
                    onClick={() => setSelected(post)}
                    className="group glass-dark rounded-[2rem] overflow-hidden border border-white/5 cursor-pointer transition-all duration-500 hover:border-brand-emerald/40 hover:shadow-[0_0_60px_rgba(16,185,129,0.1)] interactive"
                  >
                    {post.image && (
                      <div className="aspect-[16/9] overflow-hidden">
                        <img src={post.image} alt={post.imageAlt || post.title} className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700" loading="lazy" />
                      </div>
                    )}
                    <div className="p-8 sm:p-10">
                    <div className="flex flex-wrap items-center gap-3 mb-6">
                      <span className="text-[10px] font-black text-brand-emerald tracking-[0.3em] uppercase px-3 py-1 bg-brand-emerald/10 rounded-full">{post.category}</span>
                      <span className="text-[10px] font-bold text-gray-300 tracking-[0.2em] uppercase">{post.role}</span>
                    </div>
                    <h2 className="text-2xl md:text-3xl font-black tracking-tight leading-tight mb-4 group-hover:text-brand-emerald transition-colors duration-500">
                      {post.title}
                    </h2>
                    <p className="text-gray-200 leading-relaxed mb-8">{post.excerpt}</p>
                    <span className="inline-flex items-center gap-3 text-white font-black text-xs tracking-[0.3em] uppercase">
                      Read Story
                      <span className="w-9 h-9 rounded-full border border-white/10 flex items-center justify-center group-hover:border-brand-emerald group-hover:bg-brand-emerald group-hover:text-black transition-all duration-500">
                        <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path d="M14 5l7 7m0 0l-7 7m7-7H3" strokeLinecap="round" strokeLinejoin="round" strokeWidth="2"></path></svg>
                      </span>
                    </span>
                    </div>
                  </motion.article>
                ))}
              </div>
            </motion.div>
          ) : (
            <motion.article
              key={selected.slug}
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -20 }}
              transition={{ duration: 0.6, ease: 'easeOut' }}
              className="max-w-3xl mx-auto"
            >
              <button
                onClick={() => setSelected(null)}
                className="inline-flex items-center gap-3 text-gray-200 hover:text-brand-emerald font-black text-xs tracking-[0.3em] uppercase mb-12 transition-colors interactive"
              >
                <svg className="w-4 h-4 rotate-180" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path d="M14 5l7 7m0 0l-7 7m7-7H3" strokeLinecap="round" strokeLinejoin="round" strokeWidth="2"></path></svg>
                All Stories
              </button>

              <div className="flex flex-wrap items-center gap-3 mb-6">
                <span className="text-[10px] font-black text-brand-emerald tracking-[0.3em] uppercase px-3 py-1 bg-brand-emerald/10 rounded-full">{selected.category}</span>
                <span className="text-[10px] font-bold text-gray-300 tracking-[0.2em] uppercase">{selected.role}</span>
              </div>

              <h1 className="text-4xl md:text-6xl font-black tracking-tighter leading-none mb-10">
                {selected.title}
              </h1>

              {selected.image && (
                <figure className="mb-10">
                  <div className="rounded-3xl overflow-hidden border border-white/10">
                    <img loading="lazy" decoding="async" src={selected.image} alt={selected.imageAlt || selected.title} className="w-full max-h-[520px] object-cover" />
                  </div>
                  {selected.imageCaption && (
                    <figcaption className="text-gray-300 text-sm mt-3 text-center">{selected.imageCaption}</figcaption>
                  )}
                </figure>
              )}

              <div className="space-y-6">
                {selected.body.map((paragraph, i) => (
                  <p key={i} className="text-gray-300 text-lg leading-relaxed">
                    {paragraph}
                  </p>
                ))}
              </div>

              <div className="mt-12 p-8 rounded-3xl bg-brand-emerald/5 border border-brand-emerald/20">
                <p className="text-[10px] font-black text-brand-emerald tracking-[0.3em] uppercase mb-3">What I Learned</p>
                <p className="text-white text-xl font-medium leading-relaxed">{selected.lesson}</p>
              </div>

              <button
                onClick={() => setSelected(null)}
                className="mt-12 inline-flex items-center gap-3 px-6 py-3.5 bg-brand-emerald/10 hover:bg-brand-emerald text-brand-emerald hover:text-black font-black text-xs tracking-[0.25em] uppercase rounded-full border border-brand-emerald/30 transition-all duration-500 interactive"
              >
                Back to All Stories
              </button>
            </motion.article>
          )}
        </AnimatePresence>
      </div>
    </div>
  );
};

export default Blog;
