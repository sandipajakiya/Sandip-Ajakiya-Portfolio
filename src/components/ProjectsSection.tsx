import { motion, useInView } from 'framer-motion';
import { useRef, useState } from 'react';
import { ExternalLink, Bot, Newspaper, ShoppingCart, MessageSquare, ListTodo, BarChart3, ScanFace, Building2, Github, Layout } from 'lucide-react';
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogTitle,
} from "@/components/ui/dialog";

const projects = [
  {
    title: 'AI Chat Automation Dashboard',
    desc: 'LLM-powered workflow assistant with multi-model support and conversation management',
    icon: Bot,
    tags: ['React', 'Node.js', 'OpenAI', 'WebSocket'],
    fullDesc: "A comprehensive AI-powered dashboard that allows users to manage automated chat workflows. It integrates with multiple LLM providers (OpenAI, Anthropic, local models) and supports real-time WebSocket communication for seamless conversational experiences. Features include conversation history, prompt template management, and analytics on AI usage.",
    github: "https://github.com/",
    live: "https://example.com/"
  },
  {
    title: 'Blogify',
    desc: 'Full-featured MERN blogging platform with auth, comments, and image uploads',
    icon: MessageSquare,
    tags: ['React', 'MongoDB', 'Express', 'JWT'],
    fullDesc: "A complete blogging platform built on the MERN stack. Designed with a clean, modern UI featuring rich text editing, secure JWT authentication, and image upload capabilities via Cloudinary. Includes an interactive comment section, like functionality, and user profiles.",
    github: "https://github.com/",
    live: "https://example.com/"
  },
  {
    title: 'Real-Time Analytics Dashboard',
    desc: 'Live data visualization with WebSocket streaming and interactive charts',
    icon: BarChart3,
    tags: ['React', 'WebSocket', 'Recharts', 'Node.js'],
    fullDesc: "An advanced real-time data visualization dashboard designed for monitoring high-throughput systems. Utilizes WebSockets for live data streaming and Recharts for highly interactive and responsive chart rendering. Includes customizable widgets and layout persistence.",
    github: "https://github.com/",
    live: "https://example.com/"
  },
  {
    title: 'SaaS Task Manager with RBAC',
    desc: 'Multi-role task management system with team collaboration features',
    icon: ListTodo,
    tags: ['MERN', 'RBAC', 'JWT', 'REST API'],
    fullDesc: "A robust SaaS task management application incorporating strict Role-Based Access Control (RBAC). Enables team collaboration through shared boards, real-time activity feeds, and granular permissions. The backend API is highly structured with comprehensive error handling and logging.",
    github: "https://github.com/",
    live: "https://example.com/"
  },
  {
    title: 'QuickNews',
    desc: 'React-powered news aggregator with category filtering and API integration',
    icon: Newspaper,
    tags: ['React', 'News API', 'Responsive'],
    fullDesc: "A blazing-fast news aggregator built with React that interfaces with external News APIs to curate the latest global headlines. It features dynamic category filtering, infinite scrolling, and a responsive design that feels native on both mobile and desktop browsers.",
    github: "https://github.com/",
    live: "https://example.com/"
  },
  {
    title: 'AI Face Detection Classifier',
    desc: 'ML-based facial recognition and classification system',
    icon: ScanFace,
    tags: ['Python', 'ML', 'OpenCV', 'React'],
    fullDesc: "A machine learning project that detects and classifies human faces in real-time or via uploaded images. The backend is built in Python using OpenCV for image processing and a custom-trained CNN, while the frontend provides a sleek React interface for model interaction.",
    github: "https://github.com/",
    live: "https://example.com/"
  },
  {
    title: 'E-Commerce Admin Panel',
    desc: 'Comprehensive admin dashboard with full CRUD operations and analytics',
    icon: ShoppingCart,
    tags: ['PHP', 'MySQL', 'Bootstrap'],
    fullDesc: "A classic yet powerful E-Commerce administrative backend tailored for small businesses. Built with PHP and MySQL, it features comprehensive CRUD operations for inventory management, order tracking, and sales analytics, all wrapped in a responsive Bootstrap UI.",
    github: "https://github.com/",
    live: "https://example.com/"
  },
  {
    title: 'Multi-Tenant SaaS Starter',
    desc: 'Template for building multi-tenant applications with isolated data',
    icon: Building2,
    tags: ['MERN', 'Multi-tenant', 'Architecture'],
    fullDesc: "A foundational architecture template designed for rapid development of B2B SaaS products. It handles complex multi-tenant data isolation at the database level, secure subdomain routing, and unified tenant administration. A significant time-saver for scaling enterprise applications.",
    github: "https://github.com/",
    live: "https://example.com/"
  },
];

type Project = typeof projects[0];

const ProjectsSection = () => {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: '-100px' });
  const [selectedProject, setSelectedProject] = useState<Project | null>(null);

  return (
    <section id="projects" className="section-container" aria-label="Projects" style={{ perspective: "1000px" }}>
      <motion.div
        ref={ref}
        initial={{ opacity: 0, y: 100, rotateX: -20, scale: 0.9 }}
        animate={inView ? { opacity: 1, y: 0, rotateX: 0, scale: 1 } : {}}
        transition={{ duration: 0.8, type: 'spring', bounce: 0.3 }}
      >
        <p className="font-mono text-sm text-primary mb-2 tracking-widest uppercase">03 / Projects</p>
        <motion.h2
          className="section-title mb-12 flex flex-wrap gap-x-2"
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
          {Array.from("Things I've").map((letter, i) => (
            <motion.span
              key={i}
              variants={{ hidden: { opacity: 0, y: 50 }, visible: { opacity: 1, y: 0 } }}
              className={letter === " " ? "w-2" : "inline-block"}
            >
              {letter}
            </motion.span>
          ))}
          <span className="gradient-text ml-2 flex">
            {Array.from("built").map((letter, i) => (
              <motion.span
                key={i}
                variants={{ hidden: { opacity: 0, y: 50, rotateX: 90 }, visible: { opacity: 1, y: 0, rotateX: 0 } }}
                transition={{ type: "spring", bounce: 0.5 }}
                className="inline-block"
              >
                {letter}
              </motion.span>
            ))}
          </span>
        </motion.h2>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {projects.map((project, i) => (
            <motion.div
              key={project.title}
              initial={{ opacity: 0, y: 60, rotateX: 30, scale: 0.8 }}
              whileInView={{ opacity: 1, y: 0, rotateX: 0, scale: 1 }}
              viewport={{ once: true, margin: "-50px" }}
              transition={{ duration: 0.7, delay: 0.1 * (i % 2), type: 'spring', bounce: 0.3 }}
              whileHover={{ scale: 1.03, y: -10, rotateY: 5, rotateX: -2, z: 30, boxShadow: "0px 20px 40px rgba(0,255,136,0.1)" }}
              className="glass-card p-6 group flex flex-col cursor-pointer transition-colors border-white/5 hover:border-primary/40 relative overflow-hidden"
              style={{ transformStyle: 'preserve-3d' }}
              onClick={() => setSelectedProject(project)}
            >
              {/* Animated Background Gradient on Hover */}
              <div className="absolute inset-0 bg-gradient-to-br from-primary/10 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500" />

              <div className="flex items-start justify-between mb-3">
                <div className="p-3 bg-primary/10 rounded-lg group-hover:bg-primary/20 transition-colors">
                  <project.icon className="text-primary shrink-0" size={24} />
                </div>
                <div className="flex gap-2 relative z-20">
                  <a href={project.github} target="_blank" rel="noreferrer" onClick={(e) => e.stopPropagation()} className="text-muted-foreground hover:text-primary transition-colors p-2 z-10 glass-card rounded-full border-none bg-white/5 line-height-none flex items-center justify-center w-9 h-9">
                    <Github size={18} />
                  </a>
                  <a href={project.live} target="_blank" rel="noreferrer" onClick={(e) => e.stopPropagation()} className="text-muted-foreground hover:text-primary transition-colors p-2 z-10 glass-card rounded-full border-none bg-white/5 line-height-none flex items-center justify-center w-9 h-9">
                    <ExternalLink size={18} />
                  </a>
                </div>
              </div>
              <h3 className="text-foreground font-semibold text-xl mb-2 group-hover:text-primary transition-colors">{project.title}</h3>
              <p className="text-muted-foreground text-sm mb-6 flex-1">{project.desc}</p>
              <div className="flex flex-wrap gap-2 mt-auto">
                {project.tags.map((tag) => (
                  <span key={tag} className="font-mono text-xs font-semibold text-primary/90 bg-primary/10 px-2.5 py-1 rounded-md border border-primary/20">
                    {tag}
                  </span>
                ))}
              </div>
            </motion.div>
          ))}
        </div>
      </motion.div>

      <Dialog open={!!selectedProject} onOpenChange={(open) => !open && setSelectedProject(null)}>
        <DialogContent className="max-w-3xl glass-card border-white/10 bg-[#0a0f16]/95 backdrop-blur-3xl p-0 overflow-hidden sm:rounded-2xl flex flex-col max-h-[90vh]">
          {selectedProject && (
            <>
              {/* Header Visual Area */}
              <div className="h-32 sm:h-40 w-full bg-gradient-to-br from-primary/20 via-background to-background relative overflow-hidden flex items-end px-6 sm:px-8 pb-6 sm:pb-8 border-b border-white/5">
                <div className="absolute top-[-50%] right-[-10%] w-64 sm:w-96 h-64 sm:h-96 bg-primary/20 rounded-full blur-[80px] pointer-events-none" />
                <div className="flex items-center gap-4 sm:gap-6 relative z-10">
                  <div className="p-3 sm:p-4 bg-background/50 backdrop-blur-md rounded-xl border border-white/10 shadow-xl">
                    <selectedProject.icon className="text-primary" size={32} />
                  </div>
                  <div>
                    <DialogTitle className="text-xl sm:text-2xl md:text-3xl font-bold tracking-tight text-foreground pr-8">
                      {selectedProject.title}
                    </DialogTitle>
                  </div>
                </div>
              </div>

              {/* Scrollable Content Area */}
              <div className="p-6 sm:p-8 overflow-y-auto space-y-8 custom-scrollbar">

                {/* Tech Stack */}
                <div>
                  <h4 className="text-xs sm:text-sm font-mono tracking-widest text-primary uppercase mb-3 flex items-center gap-2">
                    <Layout size={14} /> Technologies Used
                  </h4>
                  <div className="flex flex-wrap gap-2">
                    {selectedProject.tags.map((tag) => (
                      <span key={tag} className="px-3 py-1.5 font-mono text-xs sm:text-sm font-semibold text-primary/90 bg-primary/10 border border-primary/20 rounded-lg shadow-sm">
                        {tag}
                      </span>
                    ))}
                  </div>
                </div>

                {/* Description */}
                <div>
                  <h4 className="text-xs sm:text-sm font-mono tracking-widest text-muted-foreground uppercase mb-3">Project Overview</h4>
                  <DialogDescription className="text-sm sm:text-base text-foreground/80 leading-relaxed max-w-3xl whitespace-pre-line">
                    {selectedProject.fullDesc}
                  </DialogDescription>
                </div>

                {/* Actions */}
                <div className="flex flex-wrap gap-4 pt-4 border-t border-white/5">
                  <a
                    href={selectedProject.live}
                    target="_blank"
                    rel="noreferrer"
                    className="flex flex-1 sm:flex-none justify-center items-center gap-2 px-6 py-3 rounded-xl font-semibold bg-primary text-primary-foreground hover:bg-primary/90 transition-all shadow-[0_0_15px_hsl(187,100%,45%/0.2)] hover:shadow-[0_0_25px_hsl(187,100%,45%/0.4)]"
                  >
                    <ExternalLink size={18} />
                    Live Demo
                  </a>
                  <a
                    href={selectedProject.github}
                    target="_blank"
                    rel="noreferrer"
                    className="flex flex-1 sm:flex-none justify-center items-center gap-2 px-6 py-3 rounded-xl font-semibold border border-white/10 bg-white/5 hover:bg-white/10 text-foreground transition-all"
                  >
                    <Github size={18} />
                    Source Code
                  </a>
                </div>

              </div>
            </>
          )}
        </DialogContent>
      </Dialog>
    </section>
  );
};

export default ProjectsSection;
