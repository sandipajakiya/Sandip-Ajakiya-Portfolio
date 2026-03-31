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
          <motion.a
            href="https://wa.me/919016402617?text=Hi%20Sandip,%20I'm%20interested%20in%20discussing%20a%20project."
            target="_blank"
            rel="noopener noreferrer"
            className="glass-card p-3 rounded-full transition-all hover:border-primary/30"
            aria-label="WhatsApp"
            whileHover={{ scale: 1.15, rotateZ: 5, rotateY: 15 }}
          >
            <svg
              width="20"
              height="20"
              viewBox="0 0 24 24"
              fill="currentColor"
              className="text-foreground"
            >
              <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413Z" />
            </svg>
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
