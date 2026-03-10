import { motion } from 'framer-motion';
import { ArrowDown, Github, Linkedin, Mail } from 'lucide-react';

const HeroSection = () => {
  return (
    <section
      id="hero"
      className="relative z-10 flex min-h-screen flex-col items-center justify-center px-4 text-center overflow-hidden"
      aria-label="Hero"
      style={{ perspective: "1000px" }}
    >
      {/* Background Floaters */}
      <motion.div
        animate={{
          y: [-20, 20, -20],
          x: [-20, 20, -20],
          rotate: [0, 360],
        }}
        transition={{ duration: 15, repeat: Infinity, ease: "linear" }}
        className="absolute top-[20%] left-[10%] w-64 h-64 bg-primary/10 rounded-full blur-[80px] -z-10"
      />
      <motion.div
        animate={{
          y: [20, -20, 20],
          x: [20, -20, 20],
          rotate: [360, 0],
        }}
        transition={{ duration: 20, repeat: Infinity, ease: "linear" }}
        className="absolute bottom-[20%] right-[10%] w-80 h-80 bg-blue-500/10 rounded-full blur-[100px] -z-10"
      />
      <motion.div
        initial={{ opacity: 0, y: 80, rotateX: -15, scale: 0.9 }}
        animate={{ opacity: 1, y: 0, rotateX: 0, scale: 1 }}
        transition={{ duration: 1.2, type: 'spring', bounce: 0.4 }}
        className="max-w-3xl"
        style={{ transformStyle: 'preserve-3d' }}
      >
        <motion.p
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.2 }}
          className="font-mono text-sm text-primary mb-4 tracking-widest uppercase"
        >
          AI & Full Stack Engineer
        </motion.p>

        <motion.h1
          className="text-5xl sm:text-6xl md:text-7xl lg:text-8xl font-black leading-[0.9] mb-6 flex flex-col gap-2"
          initial="hidden"
          animate="visible"
          variants={{
            hidden: { opacity: 0 },
            visible: {
              opacity: 1,
              transition: {
                staggerChildren: 0.1,
                delayChildren: 0.3
              }
            }
          }}
        >
          <div className="overflow-hidden">
            <motion.span
              variants={{ hidden: { y: "100%", rotateZ: 10, opacity: 0 }, visible: { y: 0, rotateZ: 0, opacity: 1 } }}
              transition={{ duration: 0.8, type: 'spring', bounce: 0.4 }}
              className="inline-block text-foreground"
            >
              Sandip
            </motion.span>
          </div>
          <div className="overflow-hidden">
            <motion.span
              variants={{ hidden: { y: "100%", rotateZ: -10, opacity: 0 }, visible: { y: 0, rotateZ: 0, opacity: 1 } }}
              transition={{ duration: 0.8, type: 'spring', bounce: 0.4 }}
              className="inline-block gradient-text"
            >
              Ajakiya
            </motion.span>
          </div>
        </motion.h1>

        <motion.p
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.4 }}
          className="text-muted-foreground text-lg md:text-xl max-w-xl mx-auto mb-8 leading-relaxed"
        >
          Building intelligent, scalable applications with React, Node.js, and AI/GenAI integrations.
        </motion.p>

        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.6 }}
          className="flex items-center justify-center gap-4"
        >
          <motion.a
            href="https://github.com/sandipajakiya"
            target="_blank"
            rel="noopener noreferrer"
            className="glass-card p-3 rounded-full transition-all hover:border-primary/30"
            aria-label="GitHub"
            whileHover={{ scale: 1.15, rotateZ: 5, rotateY: 15 }}
          >
            <Github size={20} className="text-foreground" />
          </motion.a>
          <motion.a
            href="https://www.linkedin.com/in/sandip-ajakiya-3685a6245/"
            target="_blank"
            rel="noopener noreferrer"
            className="glass-card p-3 rounded-full transition-all hover:border-primary/30"
            aria-label="LinkedIn"
            whileHover={{ scale: 1.15, rotateZ: -5, rotateY: -15 }}
          >
            <Linkedin size={20} className="text-foreground" />
          </motion.a>
          <motion.a
            href="https://mail.google.com/mail/?view=cm&fs=1&to=sandipajakiya333@gmail.com"
            target="_blank"
            rel="noopener noreferrer"
            className="glass-card p-3 rounded-full transition-all hover:border-primary/30"
            aria-label="Email"
            whileHover={{ scale: 1.15, rotateX: 15 }}
          >
            <Mail size={20} className="text-foreground" />
          </motion.a>
        </motion.div>
      </motion.div>

      <motion.a
        href="#about"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1 }}
        className="absolute bottom-10 text-muted-foreground hover:text-primary transition-colors animate-float"
        aria-label="Scroll to about section"
      >
        <ArrowDown size={24} />
      </motion.a>
    </section>
  );
};

export default HeroSection;
