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
        <motion.h2
          className="section-title mb-6 flex flex-wrap gap-x-2"
          initial="hidden"
          animate={inView ? "visible" : "hidden"}
          variants={{
            hidden: { opacity: 0 },
            visible: {
              opacity: 1,
              transition: {
                staggerChildren: 0.05,
              }
            }
          }}
        >
          {Array.from("Crafting ").map((letter, i) => (
            <motion.span
              key={i}
              variants={{ hidden: { opacity: 0, scale: 0 }, visible: { opacity: 1, scale: 1 } }}
              className={letter === " " ? "w-2" : "inline-block"}
            >
              {letter}
            </motion.span>
          ))}
          <span className="gradient-text ml-2 flex">
            {Array.from("intelligent").map((letter, i) => (
              <motion.span
                key={i}
                variants={{ hidden: { opacity: 0, x: -20 }, visible: { opacity: 1, x: 0 } }}
                transition={{ type: "spring", bounce: 0.6 }}
                className="inline-block"
              >
                {letter}
              </motion.span>
            ))}
          </span>
          {Array.from(" solutions").map((letter, i) => (
            <motion.span
              key={i}
              variants={{ hidden: { opacity: 0, scale: 0 }, visible: { opacity: 1, scale: 1 } }}
              className={letter === " " ? "w-2" : "inline-block"}
            >
              {letter}
            </motion.span>
          ))}
        </motion.h2>
        <p className="section-subtitle mb-12">
          I'm a Project Manager and AI & Full Stack Engineer who drives the end-to-end delivery of complex, production-ready applications. By bridging the gap between business objectives and technical execution, I lead cross-functional teams to build powerful SaaS platforms, seamlessly integrating the latest advancements in GenAI and the MERN stack.
        </p>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
          {highlights.map((item, i) => (
            <motion.div
              key={item.label}
              initial={{ opacity: 0, y: 70, scale: 0.9, rotateX: 20 }}
              whileInView={{ opacity: 1, y: 0, scale: 1, rotateX: 0 }}
              viewport={{ once: true, margin: "-50px" }}
              transition={{ duration: 0.5, delay: 0.1 * i, type: 'spring', bounce: 0.4 }}
              whileHover={{ scale: 1.05, rotateY: 10, rotateX: -5, z: 20, y: -5, boxShadow: "0px 10px 30px rgba(0,255,136,0.15)" }}
              className="glass-card p-6 group cursor-default relative overflow-hidden transition-all duration-300 border-white/5 hover:border-primary/40"
              style={{ transformStyle: 'preserve-3d' }}
            >
              {/* Animated corner accent on hover */}
              <div className="absolute -top-10 -right-10 w-20 h-20 bg-primary/20 rounded-full blur-xl opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
              <motion.div animate={{ y: [0, -5, 0] }} transition={{ duration: 4, repeat: Infinity, ease: 'easeInOut', delay: i * 0.5 }}>
                <item.icon className="text-primary mb-3 group-hover:drop-shadow-[0_0_12px_hsl(187,100%,45%)] transition-all group-hover:scale-110" size={32} />
              </motion.div>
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
