import { motion, useInView } from 'framer-motion';
import { useRef, useState } from 'react';
import { Briefcase, MapPin, Calendar, Layout } from 'lucide-react';
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogTitle,
} from "@/components/ui/dialog";

const experiences = [
  {
    role: 'Project Manager',
    company: 'Nexvity Infotech',
    period: 'Mar 2026 – Present',
    location: 'Rajkot, IN',
    points: [
      'Managing end-to-end project lifecycles and cross-functional teams for AI & web development',
      'Implementing agile workflows to improve team productivity and project delivery speed',
      'Delivering high-quality modern SaaS platforms and scalable web applications',
    ],
    fullDesc: "Leading the planning, execution, and delivery of AI-driven and full-stack web development projects while coordinating cross-functional teams of developers, designers, and stakeholders.\n\nKey Responsibilities:\n• Managing end-to-end project lifecycle from requirement gathering to deployment\n• Coordinating development teams working with React, Node.js, and MongoDB to deliver scalable applications\n• Translating business requirements into technical roadmaps and actionable development tasks\n• Overseeing project timelines, deliverables, and quality assurance processes\n• Implementing agile workflows to improve team productivity and project delivery speed\n• Collaborating with clients and internal teams to align product goals with technical execution\n• Ensuring performance optimization, security standards, and scalable architecture for web applications\n\nKey Contributions:\n• Successfully managed development of modern SaaS platforms, dashboards, and web applications\n• Improved project coordination between design, frontend, and backend teams\n• Delivered high-quality digital products with a focus on performance, scalability, and user experience\n• Introduced better workflow management for faster and more organized product delivery",
    tags: ["Project Management", "Agile", "Team Leadership", "SaaS", "System Architecture"]
  },
  {
    role: 'AI & Full Stack Engineer',
    company: 'Nexvity Infotech',
    period: 'Jan 2025 – Feb 2026',
    location: 'Rajkot, IN',
    points: [
      'Designing and building AI & GenAI automation systems for production environments',
      'Architecting scalable MERN stack applications with robust, production-ready patterns',
      'Leading cross-functional collaboration to deliver end-to-end features on schedule',
    ],
    fullDesc: "My role involves spearheading the design and deployment of cutting-edge AI-driven workflows that generate tangible value across automated systems. I combine generative AI with highly scalable MERN stack foundations to serve business needs.\n\nWorking closely with stakeholders, I establish resilient architectural patterns—from secure authentication to high-throughput data processing endpoints—that allow our platforms to handle scaling efficiently. I also organize agile sprints and code reviews to guarantee code quality.",
    tags: ["React", "Node.js", "MongoDB", "AI/GenAI", "System Architecture"]
  },
  {
    role: 'Full Stack Developer',
    company: 'LogicNest Technology',
    period: 'Jan 2024 – Dec 2024',
    location: 'India',
    points: [
      'Developed end-to-end MERN stack features from UI to database integration',
      'Built RESTful APIs with JWT authentication and role-based access control',
      'Implemented performance optimizations reducing load times significantly',
    ],
    fullDesc: "As a Full Stack Developer, I fully owned feature sets from backend database design in MongoDB all the way to responsive frontend implementations using React.\n\nI enforced strict API security standards by creating robust authentication middlewares utilizing JWTs and strict Role-Based Access Control (RBAC). A major highlight was rewriting legacy data-fetching hooks into optimized cached queries, slashing wait times for end users by over a large percentage and significantly stabilizing the UI experience.",
    tags: ["React", "Tailwind CSS", "Express", "JWT", "Performance Tuning"]
  },
  {
    role: 'Full Stack Web Developer Intern',
    company: 'LogicNest Technology',
    period: 'Jul 2023 – Dec 2023',
    location: 'India',
    points: [
      'Built authentication systems and scalable RESTful APIs',
      'Created CRUD applications with clean architecture patterns',
      'Explored AI automation concepts and integration strategies',
    ],
    fullDesc: "During my internship, I rapidly upskilled by building full, production-like CRUD applications completely from scratch. I immersed myself in clean code principles, REST API best practices, and Git-based collaborative workflows.\n\nBeyond basic web development, I heavily researched and ran experiments with emergent AI automation tools, building proofs of concepts to demonstrate how AI models could automate routine tasks—paving the way for my transition into an AI & Full Stack role.",
    tags: ["JavaScript", "React", "Node.js", " REST APIs", "Git"]
  },
];

type Experience = typeof experiences[0];

const ExperienceSection = () => {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: '-100px' });
  const [selectedExp, setSelectedExp] = useState<Experience | null>(null);

  return (
    <section id="experience" className="section-container" aria-label="Experience" style={{ perspective: "1000px" }}>
      <motion.div
        ref={ref}
        initial={{ opacity: 0, y: 100, rotateX: -20, scale: 0.9 }}
        animate={inView ? { opacity: 1, y: 0, rotateX: 0, scale: 1 } : {}}
        transition={{ duration: 0.8, type: 'spring', bounce: 0.3 }}
      >
        <p className="font-mono text-sm text-primary mb-2 tracking-widest uppercase">04 / Experience</p>
        <motion.h2
          className="section-title mb-12 flex flex-wrap gap-x-2"
          initial="hidden"
          animate={inView ? "visible" : "hidden"}
          variants={{
            hidden: { opacity: 0 },
            visible: {
              opacity: 1,
              transition: {
                staggerChildren: 0.1,
              }
            }
          }}
        >
          {Array.from("Where I've").map((letter, i) => (
            <motion.span
              key={i}
              variants={{ hidden: { opacity: 0, scale: 0 }, visible: { opacity: 1, scale: 1 } }}
              className={letter === " " ? "w-2" : "inline-block"}
            >
              {letter}
            </motion.span>
          ))}
          <span className="gradient-text ml-2 flex">
            {Array.from("worked").map((letter, i) => (
              <motion.span
                key={i}
                variants={{ hidden: { opacity: 0, y: -20 }, visible: { opacity: 1, y: 0 } }}
                transition={{ type: "spring", bounce: 0.6 }}
                className="inline-block"
              >
                {letter}
              </motion.span>
            ))}
          </span>
        </motion.h2>

        <div className="relative">
          {/* Timeline line */}
          <div className="absolute left-4 md:left-8 top-0 bottom-0 w-px bg-border" aria-hidden="true" />

          <div className="space-y-8">
            {experiences.map((exp, i) => (
              <motion.div
                key={i}
                initial={{ opacity: 0, x: -50, rotateX: 20 }}
                whileInView={{ opacity: 1, x: 0, rotateX: 0 }}
                viewport={{ once: true, margin: "-100px" }}
                transition={{ duration: 0.7, delay: 0.2 * i, type: 'spring', bounce: 0.4 }}
                whileHover={{ scale: 1.02, x: 10, rotateY: 2, boxShadow: "0px 10px 40px rgba(0,255,136,0.1)" }}
                className="relative pl-12 md:pl-20 group cursor-pointer"
                style={{ transformStyle: 'preserve-3d' }}
                onClick={() => setSelectedExp(exp)}
              >
                {/* Timeline dot */}
                <motion.div
                  initial={{ scale: 0 }}
                  whileInView={{ scale: 1 }}
                  viewport={{ once: true }}
                  transition={{ delay: 0.4 + (0.2 * i), type: "spring" }}
                  className="absolute left-[calc(0.625rem-1px)] md:left-[calc(1.625rem-1px)] top-8 w-3.5 h-3.5 rounded-full bg-primary shadow-[0_0_15px_hsl(187,100%,45%/0.8)] border border-background z-10 group-hover:scale-[1.8] group-hover:bg-green-400 group-hover:shadow-[0_0_20px_rgba(0,255,136,0.8)] transition-all duration-300" aria-hidden="true"
                />

                <div className="glass-card p-6 transition-colors group-hover:border-primary/50 relative overflow-hidden">
                  <div className="flex flex-wrap items-start justify-between gap-2 mb-3">
                    <div>
                      <h3 className="text-lg font-semibold text-foreground group-hover:text-primary transition-colors">{exp.role}</h3>
                      <p className="text-primary font-medium flex items-center gap-1.5 mt-1">
                        <Briefcase size={14} />
                        {exp.company}
                      </p>
                    </div>
                    <div className="text-right text-sm text-muted-foreground space-y-1">
                      <p className="flex items-center gap-1.5 justify-end font-mono text-xs">
                        <Calendar size={13} /> {exp.period}
                      </p>
                      <p className="flex items-center gap-1.5 justify-end font-mono text-xs">
                        <MapPin size={13} /> {exp.location}
                      </p>
                    </div>
                  </div>
                  <ul className="space-y-2 mt-4 relative z-10">
                    {exp.points.map((point, j) => (
                      <li key={j} className="text-muted-foreground text-sm flex gap-2">
                        <span className="text-primary shrink-0 opacity-70">▹</span>
                        {point}
                      </li>
                    ))}
                  </ul>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </motion.div>

      <Dialog open={!!selectedExp} onOpenChange={(open) => !open && setSelectedExp(null)}>
        <DialogContent className="max-w-2xl glass-card border-white/10 bg-[#0a0f16]/95 backdrop-blur-3xl p-0 overflow-hidden sm:rounded-2xl flex flex-col max-h-[90vh]">
          {selectedExp && (
            <>
              {/* Header Visual Area */}
              <div className="h-32 sm:h-40 w-full bg-gradient-to-br from-primary/20 via-background to-background relative overflow-hidden flex items-end px-6 sm:px-8 pb-6 sm:pb-8 border-b border-white/5">
                <div className="absolute top-[-50%] right-[-10%] w-64 sm:w-96 h-64 sm:h-96 bg-primary/20 rounded-full blur-[80px] pointer-events-none" />
                <div className="flex items-center gap-4 sm:gap-6 relative z-10">
                  <div className="p-3 sm:p-4 bg-background/50 backdrop-blur-md rounded-xl border border-white/10 shadow-xl">
                    <Briefcase className="text-primary" size={32} />
                  </div>
                  <div>
                    <DialogTitle className="text-xl sm:text-2xl font-bold tracking-tight text-foreground">
                      {selectedExp.role}
                    </DialogTitle>
                    <p className="text-primary font-mono text-sm mt-1">{selectedExp.company}</p>
                  </div>
                </div>
              </div>

              {/* Scrollable Content Area */}
              <div className="p-6 sm:p-8 overflow-y-auto space-y-8 custom-scrollbar">

                {/* Meta details */}
                <div className="flex flex-wrap gap-4 pt-2">
                  <div className="flex items-center gap-2 text-sm text-muted-foreground bg-white/5 px-3 py-1.5 rounded-lg border border-white/5">
                    <Calendar size={14} className="text-primary" />
                    <span>{selectedExp.period}</span>
                  </div>
                  <div className="flex items-center gap-2 text-sm text-muted-foreground bg-white/5 px-3 py-1.5 rounded-lg border border-white/5">
                    <MapPin size={14} className="text-primary" />
                    <span>{selectedExp.location}</span>
                  </div>
                </div>

                {/* Key Skills */}
                <div>
                  <h4 className="text-xs sm:text-sm font-mono tracking-widest text-primary uppercase mb-3 flex items-center gap-2">
                    <Layout size={14} /> Skills & Tools
                  </h4>
                  <div className="flex flex-wrap gap-2">
                    {selectedExp.tags.map((tag) => (
                      <span key={tag} className="px-3 py-1.5 font-mono text-xs sm:text-sm font-semibold text-primary/90 bg-primary/10 border border-primary/20 rounded-lg shadow-sm">
                        {tag}
                      </span>
                    ))}
                  </div>
                </div>

                {/* Description */}
                <div>
                  <h4 className="text-xs sm:text-sm font-mono tracking-widest text-muted-foreground uppercase mb-3">Role Overview</h4>
                  <DialogDescription className="text-sm sm:text-base text-foreground/80 leading-relaxed max-w-3xl whitespace-pre-line">
                    {selectedExp.fullDesc}
                  </DialogDescription>
                </div>

              </div>
            </>
          )}
        </DialogContent>
      </Dialog>

    </section>
  );
};

export default ExperienceSection;
