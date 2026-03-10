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
    title: 'Tools & Cloud',
    skills: ['Git', 'GitHub', 'Postman', 'AWS (Basic)', 'VS Code'],
  },
  {
    title: 'Certifications',
    skills: ['Node.js (Infosys)', 'React.js (Infosys)', 'AWS Academy Cloud Foundations', 'SQL Programming (Infosys)'],
  },
  {
    title: 'Soft Skills',
    skills: ['Communication', 'Problem Solving', 'Teamwork', 'Time Management'],
  },
  {
    title: 'Activities & Languages',
    skills: ['MUFest 2024 Tech Support', 'Open-source Contributions', 'Tech Meetups', 'Gujarati (Native)', 'Hindi', 'English'],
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
          {Array.from("My ").map((letter, i) => (
            <motion.span
              key={i}
              variants={{ hidden: { opacity: 0, x: -10 }, visible: { opacity: 1, x: 0 } }}
              className={letter === " " ? "w-2" : "inline-block"}
            >
              {letter}
            </motion.span>
          ))}
          <span className="gradient-text ml-2 flex">
            {Array.from("toolkit").map((letter, i) => (
              <motion.span
                key={i}
                variants={{ hidden: { opacity: 0, y: 30, rotateZ: -10 }, visible: { opacity: 1, y: 0, rotateZ: 0 } }}
                transition={{ type: "spring", bounce: 0.6 }}
                className="inline-block"
              >
                {letter}
              </motion.span>
            ))}
          </span>
        </motion.h2>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {skillCategories.map((cat, i) => (
            <motion.div
              key={cat.title}
              initial={{ opacity: 0, scale: 0.8, x: i % 2 === 0 ? -30 : 30 }}
              whileInView={{ opacity: 1, scale: 1, x: 0 }}
              viewport={{ once: true, margin: "-50px" }}
              transition={{ duration: 0.6, delay: 0.1 * i, type: 'spring', bounce: 0.3 }}
              whileHover={{ scale: 1.05, rotateY: 5, rotateX: -5, z: 20, boxShadow: "0px 10px 30px rgba(0,255,136,0.1)" }}
              className="glass-card p-6 cursor-default border-white/5 hover:border-primary/30 transition-all duration-300 relative overflow-hidden group"
              style={{ transformStyle: 'preserve-3d' }}
            >
              {/* Animated Background Gradient on Hover */}
              <div className="absolute inset-0 bg-gradient-to-tr from-primary/5 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500" />

              <h3 className="font-semibold text-foreground mb-4 text-lg relative z-10">{cat.title}</h3>
              <div className="flex flex-wrap gap-2 relative z-10">
                {cat.skills.map((skill, skillIdx) => (
                  <motion.span
                    key={skill}
                    initial={{ opacity: 0, scale: 0 }}
                    whileInView={{ opacity: 1, scale: 1 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.3, delay: (0.1 * i) + (0.05 * skillIdx) }}
                    whileHover={{ scale: 1.15, rotate: [-2, 2, -2, 0], y: -3 }}
                    className="skill-badge hover:shadow-[0_0_15px_hsl(187,100%,45%)]"
                  >
                    {skill}
                  </motion.span>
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
