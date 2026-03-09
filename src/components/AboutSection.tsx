import { motion } from 'framer-motion';
import { useInView } from 'framer-motion';
import { useRef } from 'react';
import { Code2, Brain, Server, Zap } from 'lucide-react';

const highlights = [
  { icon: Brain, label: 'AI & GenAI', desc: 'LLM integrations, automation, intelligent systems' },
  { icon: Code2, label: 'Full Stack', desc: 'React, Node.js, MongoDB, end-to-end delivery' },
  { icon: Server, label: 'Scalable Arch', desc: 'Production-ready, performant infrastructure' },
  { icon: Zap, label: 'Performance', desc: 'Optimized UIs, efficient APIs, fast delivery' },
];

const AboutSection = () => {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: '-100px' });

  return (
    <section id="about" className="section-container" aria-label="About" style={{ perspective: "1000px" }}>
      <motion.div
        ref={ref}
        initial={{ opacity: 0, y: 100, rotateX: -20, scale: 0.9 }}
        animate={inView ? { opacity: 1, y: 0, rotateX: 0, scale: 1 } : {}}
        transition={{ duration: 0.8, type: 'spring', bounce: 0.3 }}
      >
        <p className="font-mono text-sm text-primary mb-2 tracking-widest uppercase">01 / About</p>
        <h2 className="section-title">
          Crafting <span className="gradient-text">intelligent</span> solutions
        </h2>
        <p className="section-subtitle mb-12">
          I'm an AI & Full Stack Engineer who transforms complex problems into elegant,
          production-ready applications. With deep expertise across the MERN stack and modern
          AI/GenAI tooling, I build systems that are both powerful and delightful to use.
        </p>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
          {highlights.map((item, i) => (
            <motion.div
              key={item.label}
              initial={{ opacity: 0, y: 50, rotateY: 30, scale: 0.8 }}
              animate={inView ? { opacity: 1, y: 0, rotateY: 0, scale: 1 } : {}}
              transition={{ duration: 0.8, delay: 0.2 + 0.1 * i, type: 'spring', bounce: 0.4 }}
              whileHover={{ scale: 1.05, rotateY: 10, rotateX: -5, z: 20 }}
              className="glass-card p-6 group cursor-default"
              style={{ transformStyle: 'preserve-3d' }}
            >
              <item.icon className="text-primary mb-3 group-hover:drop-shadow-[0_0_8px_hsl(187,100%,45%)] transition-all" size={28} />
              <h3 className="font-semibold text-foreground mb-1">{item.label}</h3>
              <p className="text-muted-foreground text-sm">{item.desc}</p>
            </motion.div>
          ))}
        </div>
      </motion.div>
    </section>
  );
};

export default AboutSection;
