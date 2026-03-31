import { motion, useInView } from 'framer-motion';
import { useRef, useState } from 'react';
import { GraduationCap, Award, BookOpen, Clock } from 'lucide-react';
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogTitle,
} from "@/components/ui/dialog";

const education = [
  {
    degree: 'B. Tech in Information Technology',
    institution: 'Marwadi University - Rajkot',
    period: 'Sep 2021 – May 2025',
    detail: 'CGPA: 7.64',
    fullDesc: "I successfully completed my Bachelor of Technology majoring in Information Technology at Marwadi University. During my tenure, I developed a strong foundational understanding of computer science principles including Data Structures, Object-Oriented Programming, Database Management Systems, and Software Engineering lifecycles.\n\nMy studies frequently intersected with modern web technologies, sparking my interest in full stack development. Throughout the degree, I was hands-on with numerous academic projects that simulated real-world product development—from building full-fledged APIs to deploying web applications.",
    achievements: ["Core team member of the University Technical Club", "Completed multiple capstone engineering projects", "7.64 Cumulative GPA"]
  },
  {
    degree: 'HSC (12th)',
    institution: 'Brahmanand Vidhya Mandir - Junagadh',
    period: 'June 2020 – May 2021',
    detail: 'Percentage: 74.61%',
    fullDesc: "Completed my Higher Secondary education under the Gujarat Secondary and Higher Secondary Education Board. During this time, my coursework heavily focused on Mathematics and Physics, providing me with strong analytical and problem-solving skills critical for an engineering career.",
    achievements: ["Focus on PCM (Physics, Chemistry, Math)", "Strong analytical foundation", "Achieved 74.61%"]
  },
  {
    degree: 'SSC (10th)',
    institution: 'Brahmanand Vidhya Mandir - Junagadh',
    period: 'June 2018 – Mar 2019',
    detail: 'Percentage: 85.17%',
    fullDesc: "Completed my Secondary School Certificate under the Gujarat Secondary Education Board. Built core foundational knowledge across a wide variety of subjects, setting the stage for focused scientific studies in Higher Secondary.",
    achievements: ["Active in extra-curricular science fairs", "Consistently high academic standing", "Achieved 85.17%"]
  },
];

type Education = typeof education[0];

const EducationSection = () => {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: '-100px' });
  const [selectedEdu, setSelectedEdu] = useState<Education | null>(null);

  return (
    <section id="education" className="section-container" aria-label="Education" style={{ perspective: "1000px" }}>
      <motion.div
        ref={ref}
        initial={{ opacity: 0, y: 100, rotateX: -20, scale: 0.9 }}
        animate={inView ? { opacity: 1, y: 0, rotateX: 0, scale: 1 } : {}}
        transition={{ duration: 0.8, type: 'spring', bounce: 0.3 }}
      >
        <p className="font-mono text-sm text-primary mb-2 tracking-widest uppercase">07 / Education</p>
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
          {Array.from("Academic ").map((letter, i) => (
            <motion.span
              key={i}
              variants={{ hidden: { opacity: 0, x: -10 }, visible: { opacity: 1, x: 0 } }}
              className={letter === " " ? "w-2" : "inline-block"}
            >
              {letter}
            </motion.span>
          ))}
          <span className="gradient-text ml-2 flex">
            {Array.from("background").map((letter, i) => (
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

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {education.map((edu, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, scale: 0.8, x: i % 2 === 0 ? -30 : 30 }}
              whileInView={{ opacity: 1, scale: 1, x: 0 }}
              viewport={{ once: true, margin: "-50px" }}
              transition={{ duration: 0.6, delay: 0.1 * i, type: 'spring', bounce: 0.3 }}
              whileHover={{ scale: 1.05, y: -10, rotateY: 5, rotateX: -2, z: 20, boxShadow: "0px 10px 30px rgba(0,255,136,0.15)" }}
              className="glass-card p-6 cursor-pointer group transition-all duration-300 border-white/5 hover:border-primary/40 relative overflow-hidden"
              style={{ transformStyle: 'preserve-3d' }}
              onClick={() => setSelectedEdu(edu)}
            >

              <div className="flex justify-between items-start mb-4">
                <div className="p-3 bg-primary/10 rounded-xl group-hover:bg-primary/20 transition-colors">
                  <GraduationCap className="text-primary" size={28} />
                </div>
                <div className="text-right">
                  <p className="text-muted-foreground text-xs font-mono flex items-center gap-1.5 justify-end bg-white/5 py-1 px-2 rounded-lg border border-white/5">
                    <Clock size={12} className="text-primary" />
                    {edu.period}
                  </p>
                </div>
              </div>

              <h3 className="font-semibold text-foreground text-lg mb-1 leading-tight group-hover:text-primary transition-colors pr-4">{edu.degree}</h3>
              <p className="text-muted-foreground text-sm font-medium">{edu.institution}</p>

              {edu.detail && (
                <div className="mt-6 pt-4 border-t border-white/5 flex items-center justify-between">
                  <span className="font-mono text-xs font-semibold text-primary/90 bg-primary/10 px-2.5 py-1 rounded-md border border-primary/20">
                    {edu.detail}
                  </span>
                  <Award size={16} className="text-muted-foreground/50 group-hover:text-primary transition-colors" />
                </div>
              )}
            </motion.div>
          ))}
        </div>
      </motion.div>

      <Dialog open={!!selectedEdu} onOpenChange={(open) => !open && setSelectedEdu(null)}>
        <DialogContent className="max-w-2xl glass-card border-white/10 bg-[#0a0f16]/95 backdrop-blur-3xl p-0 overflow-hidden sm:rounded-2xl flex flex-col max-h-[90vh]">
          {selectedEdu && (
            <>
              {/* Header Visual Area */}
              <div className="h-32 sm:h-40 w-full bg-gradient-to-br from-primary/20 via-background to-background relative overflow-hidden flex items-end px-6 sm:px-8 pb-6 sm:pb-8 border-b border-white/5">
                <div className="absolute top-[-50%] right-[-10%] w-64 sm:w-96 h-64 sm:h-96 bg-primary/20 rounded-full blur-[80px] pointer-events-none" />
                <div className="flex items-center gap-4 sm:gap-6 relative z-10">
                  <div className="p-3 sm:p-4 bg-background/50 backdrop-blur-md rounded-xl border border-white/10 shadow-xl">
                    <GraduationCap className="text-primary" size={32} />
                  </div>
                  <div>
                    <DialogTitle className="text-xl sm:text-2xl font-bold tracking-tight text-foreground pr-8">
                      {selectedEdu.degree}
                    </DialogTitle>
                    <p className="text-primary font-mono text-sm mt-1">{selectedEdu.institution}</p>
                  </div>
                </div>
              </div>

              {/* Scrollable Content Area */}
              <div className="p-6 sm:p-8 overflow-y-auto space-y-8 custom-scrollbar">

                {/* Meta details */}
                <div className="flex flex-wrap gap-4 pt-2">
                  <div className="flex items-center gap-2 text-sm text-muted-foreground bg-white/5 px-3 py-1.5 rounded-lg border border-white/5">
                    <Clock size={14} className="text-primary" />
                    <span className="font-mono font-medium">{selectedEdu.period}</span>
                  </div>
                  {selectedEdu.detail && (
                    <div className="flex items-center gap-2 text-sm text-primary/90 bg-primary/10 px-3 py-1.5 rounded-lg border border-primary/20">
                      <Award size={14} className="text-primary" />
                      <span className="font-mono font-bold tracking-wider">{selectedEdu.detail}</span>
                    </div>
                  )}
                </div>

                {/* Achievements List */}
                <div>
                  <h4 className="text-xs sm:text-sm font-mono tracking-widest text-primary uppercase mb-3 flex items-center gap-2">
                    <BookOpen size={14} /> Highlights
                  </h4>
                  <ul className="space-y-3 bg-white/5 p-4 sm:p-5 rounded-xl border border-white/5">
                    {selectedEdu.achievements.map((item, idx) => (
                      <li key={idx} className="flex gap-3 text-sm text-foreground/80">
                        <span className="text-primary mt-0.5 shrink-0 opacity-80">▹</span>
                        {item}
                      </li>
                    ))}
                  </ul>
                </div>

                {/* Description */}
                <div>
                  <h4 className="text-xs sm:text-sm font-mono tracking-widest text-muted-foreground uppercase mb-3">Academic Overview</h4>
                  <DialogDescription className="text-sm sm:text-base text-foreground/80 leading-relaxed max-w-3xl whitespace-pre-line">
                    {selectedEdu.fullDesc}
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

export default EducationSection;
