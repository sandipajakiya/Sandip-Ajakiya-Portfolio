import { motion, useInView } from 'framer-motion';
import { useRef, useState } from 'react';
import { ExternalLink, Bot, MessageSquare, ListTodo, BarChart3, ScanFace, Building2, Github, Layout, Sparkles, Brain, Cpu, Database } from 'lucide-react';
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogTitle,
} from "@/components/ui/dialog";

const projects = [
  {
    title: 'Enterprise GenAI Data Analyzer',
    desc: 'Automated data intelligence pipeline using specialized LLM agents',
    icon: Sparkles,
    tags: ['React', 'Python', 'LangChain', 'OpenAI'],
    fullDesc: "An enterprise-grade document intelligence platform that allows businesses to upload massive corpuses of unstructured data. Using LangChain and highly specialized agentic LLMs, the system automatically tags, summarizes, and answers deep analytical queries regarding the dataset, drastically reducing manual review times.",
    github: "https://github.com/",
    live: "https://example.com/"
  },
  {
    title: 'Cognitive Sales Assistant (Conversational AI)',
    desc: 'Real-time contextual conversational agent for E-Commerce',
    icon: MessageSquare,
    tags: ['Node.js', 'React', 'MongoDB', 'WebSockets'],
    fullDesc: "A cognitive conversational AI widget built to integrate securely into E-commerce stores. The agent utilizes RAG (Retrieval-Augmented Generation) against live product databases to converse with users natively, negotiate parameters, and automatically add relevant products to carts via WebSockets.",
    github: "https://github.com/",
    live: "https://example.com/"
  },
  {
    title: 'AI Code Review Automation',
    desc: 'CI/CD integrated robotic code reviewer detecting logical flaws',
    icon: Cpu,
    tags: ['Node.js', 'Express', 'GitHub API', 'LLMs'],
    fullDesc: "Developed a comprehensive CI/CD pipeline automation tool that listens to GitHub Webhooks for new Pull Requests. The tool runs an integrated AI code reviewer that analyzes the diff, comments directly on the PR regarding architectural violations, security flaws, or potential bugs, and approves safe merges automatically.",
    github: "https://github.com/",
    live: "https://example.com/"
  },
  {
    title: 'Automated Task Orchestrator (SaaS)',
    desc: 'Multi-role AI task allocation and management platform',
    icon: ListTodo,
    tags: ['MERN', 'RBAC', 'GenAI', 'REST API'],
    fullDesc: "A robust SaaS task management app that handles complex Role-Based Access Control and team collaboration, enhanced heavily by AI orchestration. The system automatically categorizes incoming tickets, assigns them to specialized team members based on historical performance, and provides AI-generated resolutions.",
    github: "https://github.com/",
    live: "https://example.com/"
  },
  {
    title: 'Predictive Diagnostic Model',
    desc: 'ML-based predictive diagnostic system processing medical imagery',
    icon: Brain,
    tags: ['Python', 'TensorFlow', 'React', 'Flask'],
    fullDesc: "Built a diagnostic assistance tool that runs convolutional neural networks across uploaded medical scans (like X-Rays or MRIs). The backend processes the heavily specialized imagery via Python/Flask, and serves the results, heatmaps, and confidence scores to a high-performance React dashboard.",
    github: "https://github.com/",
    live: "https://example.com/"
  },
  {
    title: 'Real-Time Telemetry Dashboard',
    desc: 'Live streaming AI performance visualization processing high-throughput data',
    icon: BarChart3,
    tags: ['React', 'WebSocket', 'Recharts', 'Redis'],
    fullDesc: "An advanced real-time data visualization dashboard designed exclusively to monitor the throughput, health, token consumption, and latency of deployed AI models. Utilizes WebSockets pushed through a Redis pub/sub layer to visualize millions of events seamlessly via Recharts.",
    github: "https://github.com/",
    live: "https://example.com/"
  },
  {
    title: 'AI Face Detection & Identity Classifier',
    desc: 'Edge-based ML facial recognition access system',
    icon: ScanFace,
    tags: ['OpenCV', 'ML', 'React', 'WebRTC'],
    fullDesc: "A live identity classification project leveraging WebRTC to stream browser cameras directly into a machine learning classifier. Detects custom-trained faces on either the edge or the server in real-time. Built specifically to handle anti-spoofing logic for highly secure access scenarios.",
    github: "https://github.com/",
    live: "https://example.com/"
  },
  {
    title: 'Multi-Tenant Auth & Data Architecture',
    desc: 'Foundation backend pattern for highly scalable SaaS product lines',
    icon: Database,
    tags: ['Node.js', 'MongoDB', 'Docker', 'JWT'],
    fullDesc: "A battle-tested backend architectural template meant to rapidly spin up B2B applications. It natively supports hard data isolation via partitioned databases based on tenant IDs, extremely optimized caching, securely isolated subdomains, and extensible plug-and-play middleware required for production deployments.",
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
        <p className="font-mono text-sm text-primary mb-2 tracking-widest uppercase">05 / Projects</p>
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
                <motion.div
                  animate={{ y: [0, -5, 0] }}
                  transition={{ duration: 3, repeat: Infinity, ease: 'easeInOut', delay: i * 0.2 }}
                  className="p-3 bg-primary/10 rounded-lg group-hover:bg-primary/20 transition-colors"
                >
                  <project.icon className="text-primary shrink-0 group-hover:scale-110 transition-transform group-hover:drop-shadow-[0_0_8px_hsl(187,100%,45%)]" size={26} />
                </motion.div>
                <div className="flex gap-2 relative z-20">
                  <motion.a
                    whileHover={{ scale: 1.2, rotate: -10 }}
                    href={project.github} target="_blank" rel="noreferrer" onClick={(e) => e.stopPropagation()}
                    className="text-muted-foreground hover:text-primary transition-colors p-2 z-10 glass-card rounded-full border-none bg-white/5 line-height-none flex items-center justify-center w-9 h-9"
                  >
                    <Github size={18} />
                  </motion.a>
                  <motion.a
                    whileHover={{ scale: 1.2, rotate: 10 }}
                    href={project.live} target="_blank" rel="noreferrer" onClick={(e) => e.stopPropagation()}
                    className="text-muted-foreground hover:text-primary transition-colors p-2 z-10 glass-card rounded-full border-none bg-white/5 line-height-none flex items-center justify-center w-9 h-9"
                  >
                    <ExternalLink size={18} />
                  </motion.a>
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
