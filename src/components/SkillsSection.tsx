import { motion, useInView } from 'framer-motion';
import { useRef } from 'react';

const skillCategories = [
  {
    title: 'Frontend',
    skills: ['React.js', 'JavaScript', 'HTML5', 'CSS3', 'Bootstrap', 'Tailwind CSS'],
  },
  {
    title: 'Backend',
    skills: ['Node.js', 'Express.js', 'REST APIs', 'JWT', 'RBAC'],
  },
  {
    title: 'Database',
    skills: ['MongoDB', 'MySQL', 'Mongoose'],
  },
  {
    title: 'AI / ML',
    skills: ['OpenAI API', 'LLM Integration', 'GenAI Automation', 'Python'],
  },
  {
    title: 'Tools & Cloud',
    skills: ['Git', 'GitHub', 'Postman', 'AWS (Basic)', 'VS Code'],
  },
];

const SkillsSection = () => {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: '-100px' });

  return (
    <section id="skills" className="section-container" aria-label="Skills" style={{ perspective: "1000px" }}>
      <motion.div
        ref={ref}
        initial={{ opacity: 0, y: 100, rotateX: -20, scale: 0.9 }}
        animate={inView ? { opacity: 1, y: 0, rotateX: 0, scale: 1 } : {}}
        transition={{ duration: 0.8, type: 'spring', bounce: 0.3 }}
      >
        <p className="font-mono text-sm text-primary mb-2 tracking-widest uppercase">04 / Skills</p>
        <h2 className="section-title mb-12">
          My <span className="gradient-text">toolkit</span>
        </h2>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {skillCategories.map((cat, i) => (
            <motion.div
              key={cat.title}
              initial={{ opacity: 0, y: 40, rotateY: -15, scale: 0.9 }}
              animate={inView ? { opacity: 1, y: 0, rotateY: 0, scale: 1 } : {}}
              transition={{ duration: 0.6, delay: 0.1 * i, type: 'spring', bounce: 0.4 }}
              whileHover={{ scale: 1.05, rotateY: 5, rotateX: -5, z: 20 }}
              className="glass-card p-6 cursor-default"
              style={{ transformStyle: 'preserve-3d' }}
            >
              <h3 className="font-semibold text-foreground mb-4 text-lg">{cat.title}</h3>
              <div className="flex flex-wrap gap-2">
                {cat.skills.map((skill) => (
                  <span key={skill} className="skill-badge">{skill}</span>
                ))}
              </div>
            </motion.div>
          ))}
        </div>
      </motion.div>
    </section>
  );
};

export default SkillsSection;
