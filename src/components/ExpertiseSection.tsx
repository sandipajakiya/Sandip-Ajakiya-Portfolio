import { motion, useInView } from 'framer-motion';
import { useRef } from 'react';
import { Terminal, Database, Shield, Bot, LayoutTemplate, Network } from 'lucide-react';

const technicalExpertise = [
    {
        title: 'Architecture Design',
        icon: Network,
        desc: 'Designing highly cohesive, loosely coupled monolithic and microservices architectures tailored for scalable data pipelines.',
    },
    {
        title: 'Database Modeling',
        icon: Database,
        desc: 'Structuring normalized models in SQL and optimized documents in MongoDB for heavy-read and heavy-write enterprise workloads.',
    },
    {
        title: 'API Security & RBAC',
        icon: Shield,
        desc: 'Implementing rigorous Role-Based Access Controls, JWT stateless authentication, and robust rate-limiting constraints.',
    },
    {
        title: 'GenAI Orchestration',
        icon: Bot,
        desc: 'Building autonomous agents using LLMs. Integrating prompt template strategies, tool usage chains, and semantic search models.',
    },
    {
        title: 'Agile Leadership',
        icon: Terminal,
        desc: 'Translating business objectives into technical roadmaps, tracking sprints using Jira, and managing seamless feature delivery.',
    },
    {
        title: 'System Optimization',
        icon: LayoutTemplate,
        desc: 'Refactoring legacy UI for speed (caching, lazy loading) and rewriting heavy database queries reducing processing lifecycles.',
    },
];

const ExpertiseSection = () => {
    const ref = useRef(null);
    const inView = useInView(ref, { once: true, margin: '-100px' });

    return (
        <section id="expertise" className="section-container" aria-label="Expertise">
            <motion.div
                ref={ref}
                initial={{ opacity: 0, y: 100 }}
                animate={inView ? { opacity: 1, y: 0 } : {}}
                transition={{ duration: 0.8, type: 'spring', bounce: 0.3 }}
            >
                <p className="font-mono text-sm text-primary mb-2 tracking-widest uppercase">02.5 / Core Competencies</p>
                <motion.h2
                    className="section-title mb-12 flex flex-wrap gap-x-2"
                    initial="hidden"
                    animate={inView ? "visible" : "hidden"}
                    variants={{
                        hidden: { opacity: 0 },
                        visible: { opacity: 1, transition: { staggerChildren: 0.1 } }
                    }}
                >
                    {Array.from("Technical").map((letter, i) => (
                        <motion.span
                            key={i}
                            variants={{ hidden: { opacity: 0, y: 20 }, visible: { opacity: 1, y: 0 } }}
                            className="inline-block"
                        >
                            {letter}
                        </motion.span>
                    ))}
                    <span className="gradient-text ml-2 flex">
                        {Array.from("Expertise").map((letter, i) => (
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

                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                    {technicalExpertise.map((item, i) => (
                        <motion.div
                            key={item.title}
                            initial={{ opacity: 0, scale: 0.9, y: 50 }}
                            whileInView={{ opacity: 1, scale: 1, y: 0 }}
                            viewport={{ once: true, margin: "-50px" }}
                            transition={{ duration: 0.5, delay: 0.1 * i }}
                            whileHover={{ y: -5, boxShadow: "0px 10px 30px rgba(0,255,136,0.1)" }}
                            className="glass-card p-6 flex flex-col group border-white/5 hover:border-primary/40 transition-colors relative overflow-hidden"
                        >
                            <div className="absolute inset-x-0 bottom-0 h-1 bg-gradient-to-r from-transparent via-primary/50 to-transparent scale-x-0 group-hover:scale-x-100 transition-transform duration-500 origin-left" />

                            <div className="mb-4">
                                <item.icon className="text-primary opacity-60 group-hover:opacity-100 group-hover:scale-110 transition-all origin-left" size={32} />
                            </div>
                            <h3 className="font-semibold text-lg text-foreground mb-2 group-hover:text-primary transition-colors">{item.title}</h3>
                            <p className="text-sm text-muted-foreground leading-relaxed">{item.desc}</p>
                        </motion.div>
                    ))}
                </div>
            </motion.div>
        </section>
    );
};

export default ExpertiseSection;
