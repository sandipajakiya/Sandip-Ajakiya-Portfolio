import { motion, useInView } from 'framer-motion';
import { useRef, useState, useEffect } from 'react';
import { ExternalLink, Download, X, ArrowUpRight } from 'lucide-react';

const workItems = [
  {
    industry: 'Real Estate',
    image: '/work images/real-estate.png',
    desc: 'A modern real estate platform showcasing property listings, virtual tours, and agent profiles. Built with a clean, conversion-focused UI to drive enquiries and property discovery.',
    focus: ['WordPress', 'Property Listings', 'SEO', 'Responsive Design', 'CMS'],
    link: 'https://my-real-estate-e72u.vercel.app/',
    pdf: null,
  },
  {
    industry: 'Salon',
    image: '/work images/salon.png',
    desc: 'An elegant salon website featuring service menus, booking integration, team showcases, and gallery sections — designed to attract and convert local clients effortlessly.',
    focus: ['WordPress', 'Elementor', 'Booking Integration', 'Gallery', 'SEO'],
    link: 'https://thalita-curl-pro-hub.vercel.app/',
    pdf: null,
  },
  {
    industry: 'Clinic',
    image: '/work images/clinic.png',
    desc: 'A professional clinic website with appointment booking, doctor profiles, service listings, and patient-friendly navigation — built to establish trust and improve patient acquisition.',
    focus: ['WordPress', 'Appointment Booking', 'CMS', 'SEO', 'Responsive Design'],
    link: 'https://my-clinic-d2ae.vercel.app/',
    pdf: null,
  },
  {
    industry: 'Hospital',
    image: '/work images/hospital.png',
    desc: 'A comprehensive hospital web presence featuring department listings, doctor directories, emergency contacts, and patient resources — designed for clarity and accessibility.',
    focus: ['WordPress', 'Department Pages', 'SEO', 'Accessibility', 'CMS'],
    link: 'https://hospital-five-cyan.vercel.app/',
    pdf: null,
  },
  {
    industry: 'Education',
    image: '/work images/education.png',
    desc: 'An education and training institute website with course listings, faculty profiles, admission forms, and student resources — crafted to boost enrolments and digital visibility.',
    focus: ['WordPress', 'Course Listings', 'Lead Forms', 'SEO', 'LMS Integration'],
    link: 'https://exposys-digital-presence.vercel.app/',
    pdf: null,
  },
  {
    industry: 'Furniture',
    image: '/work images/furniture.png',
    desc: 'A premium furniture showcase website with product catalogues, category filters, and an elegant store UI — designed to present craftsmanship and drive sales both online and offline.',
    focus: ['WooCommerce', 'Product Catalogue', 'Shopify', 'SEO', 'UI Design'],
    link: 'https://wood-znur.vercel.app/',
    pdf: null,
  },
  {
    industry: 'Home Services',
    image: '/work images/home services.png',
    desc: 'A home services platform covering cleaning, repairs, and maintenance — featuring service packages, booking flow, and a trust-building layout to convert local visitors into customers.',
    focus: ['WordPress', 'Service Packages', 'Booking', 'Local SEO', 'CMS'],
    link: null,
    pdf: '/work images/portfolio pdf/home services.pdf',
  },
  {
    industry: 'Restaurant',
    image: '/work images/restro.png',
    desc: 'A vibrant restaurant website with menu showcasing, online reservations, chef highlights, and location info — crafted to bring the dining experience to life online.',
    focus: ['WordPress', 'Menu Design', 'Reservation System', 'SEO', 'Responsive'],
    link: 'https://restaurant-cyan-one.vercel.app/',
    pdf: null,
  },
  {
    industry: 'Café',
    image: '/work images/cafe.png',
    desc: 'A warm and inviting café website featuring a digital menu, ambience gallery, opening hours, and social integration — perfect for building a loyal local community online.',
    focus: ['WordPress', 'Digital Menu', 'Gallery', 'Local SEO', 'Branding'],
    link: null,
    pdf: '/work images/portfolio pdf/cafe.pdf',
  },
  {
    industry: '3D Website',
    image: '/work images/3D website.png',
    desc: 'An immersive 3D interactive website built with cutting-edge web technologies — delivering a visually stunning, memorable digital experience that sets brands apart from the competition.',
    focus: ['Three.js', 'React', 'GSAP', '3D Animation', 'WebGL'],
    link: 'https://exposysdata.vercel.app/',
    pdf: null,
  },
  {
    industry: 'E-Commerce Store',
    image: '/work images/e-commerce.png',
    desc: 'A fully-featured e-commerce shopping store with product catalogues, cart & checkout, payment gateway integration, and inventory management — built to scale and convert.',
    focus: ['Shopify', 'WooCommerce', 'Payment Gateway', 'Product Management', 'SEO'],
    link: null,
    pdf: '/work images/portfolio pdf/e-commerce.pdf',
  },
];

const WorkSection = () => {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: '-100px' });
  const [activeIdx, setActiveIdx] = useState(0);
  const [paused, setPaused] = useState(false);

  // Auto-cycle every 3s, pause on hover
  useEffect(() => {
    if (paused) return;
    const timer = setInterval(() => {
      setActiveIdx((prev) => (prev + 1) % workItems.length);
    }, 3000);
    return () => clearInterval(timer);
  }, [paused, activeIdx]);

  const handleTabClick = (i: number) => {
    setActiveIdx(i);
    setPaused(true);
    // Resume auto-play after 6s of inactivity
    setTimeout(() => setPaused(false), 6000);
  };

  const active = workItems[activeIdx];

  return (
    <section id="work" className="section-container" aria-label="Work Experience" style={{ perspective: '1000px' }}>
      <motion.div
        ref={ref}
        initial={{ opacity: 0, y: 100, rotateX: -20, scale: 0.9 }}
        animate={inView ? { opacity: 1, y: 0, rotateX: 0, scale: 1 } : {}}
        transition={{ duration: 0.8, type: 'spring', bounce: 0.3 }}
      >
        {/* Header */}
        <div className="mb-14">
          <p className="font-mono text-sm text-primary mb-2 tracking-widest uppercase">02 / Work Experience</p>
          <motion.h2
            className="section-title mb-4 flex flex-wrap gap-x-2"
            initial="hidden"
            animate={inView ? 'visible' : 'hidden'}
            variants={{
              hidden: { opacity: 0 },
              visible: { opacity: 1, transition: { staggerChildren: 0.07 } },
            }}
          >
            {Array.from('Industries ').map((letter, i) => (
              <motion.span
                key={i}
                variants={{ hidden: { opacity: 0, y: 20 }, visible: { opacity: 1, y: 0 } }}
                className={letter === ' ' ? 'w-2' : 'inline-block'}
              >
                {letter}
              </motion.span>
            ))}
            <span className="gradient-text ml-1 flex">
              {Array.from("I've Served").map((letter, i) => (
                <motion.span
                  key={i}
                  variants={{ hidden: { opacity: 0, y: -20 }, visible: { opacity: 1, y: 0 } }}
                  transition={{ type: 'spring', bounce: 0.6 }}
                  className={letter === ' ' ? 'w-2 inline-block' : 'inline-block'}
                >
                  {letter}
                </motion.span>
              ))}
            </span>
          </motion.h2>
          <p className="section-subtitle max-w-2xl">
            Freelance digital solutions delivered across 10+ industries — from e-commerce and healthcare to hospitality and 3D web experiences.
          </p>
        </div>

        {/* Main layout: sidebar tabs + preview */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 max-w-7xl mx-auto">

          {/* Industry Tab List */}
          <div className="lg:col-span-3 flex flex-col gap-2">
            {workItems.map((item, i) => (
              <motion.button
                key={item.industry}
                onClick={() => handleTabClick(i)}
                onMouseEnter={() => setPaused(true)}
                onMouseLeave={() => setPaused(false)}              
                initial={{ opacity: 0, x: -30 }}
                animate={inView ? { opacity: 1, x: 0 } : {}}
                transition={{ delay: 0.05 * i, duration: 0.4 }}
                className={`relative text-left px-4 py-3 rounded-xl font-medium text-sm transition-all duration-300 group border ${
                  activeIdx === i
                    ? 'bg-primary/15 border-primary/50 text-primary shadow-[0_0_20px_hsl(187,100%,45%/0.15)]'
                    : 'border-white/5 bg-white/3 text-muted-foreground hover:bg-white/8 hover:border-white/15 hover:text-foreground'
                }`}
              >
                {activeIdx === i && (
                  <motion.div
                    layoutId="work-active-bg"
                    className="absolute inset-0 rounded-xl bg-primary/10 border border-primary/30"
                    transition={{ type: 'spring', bounce: 0.3 }}
                  />
                )}
                <span className="relative z-10 flex items-center justify-between">
                  {item.industry}
                  {activeIdx === i && <ArrowUpRight size={14} className="text-primary" />}
                </span>
                {/* Progress bar */}
                {activeIdx === i && !paused && (
                  <motion.div
                    key={activeIdx}
                    className="absolute bottom-0 left-0 h-0.5 bg-primary rounded-full"
                    initial={{ width: '0%' }}
                    animate={{ width: '100%' }}
                    transition={{ duration: 3, ease: 'linear' }}
                  />
                )}
              </motion.button>
            ))}
          </div>

          {/* Preview Panel */}
          <div className="lg:col-span-9">
            <motion.div
              key={activeIdx}
              initial={{ opacity: 0, y: 20, scale: 0.97 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              transition={{ duration: 0.4, type: 'spring', bounce: 0.3 }}
              className="glass-card rounded-2xl overflow-hidden border-white/10 hover:border-primary/30 transition-colors"
            >
              {/* Screenshot */}
              <div className="relative w-full overflow-hidden" style={{ aspectRatio: '16/8' }}>
                <img
                  src={active.image}
                  alt={`${active.industry} project screenshot`}
                  className="w-full h-full object-cover object-top transition-transform duration-700 hover:scale-105"
                />
                {/* Gradient overlay at bottom */}
                <div className="absolute inset-0 bg-gradient-to-t from-background/80 via-transparent to-transparent pointer-events-none" />
                {/* Industry badge */}
                <div className="absolute top-4 left-4">
                  <span className="px-3 py-1.5 rounded-full text-xs font-mono font-bold bg-primary/20 border border-primary/40 text-primary backdrop-blur-sm">
                    {active.industry}
                  </span>
                </div>
              </div>

              {/* Info */}
              <div className="p-6 sm:p-8">
                <p className="text-foreground/85 text-base leading-relaxed mb-5">
                  {active.desc}
                </p>

                {/* Focus tags */}
                <div className="flex flex-wrap items-center gap-2 mb-6">
                  <span className="text-xs font-mono text-muted-foreground uppercase tracking-widest mr-1">Focus</span>
                  {active.focus.map((tag) => (
                    <span
                      key={tag}
                      className="px-2.5 py-1 text-xs font-mono font-semibold rounded-md bg-primary/10 border border-primary/20 text-primary/90"
                    >
                      {tag}
                    </span>
                  ))}
                </div>

                {/* Action button */}
                <div className="flex gap-3">
                  {active.link ? (
                    <motion.a
                      href={active.link}
                      target="_blank"
                      rel="noopener noreferrer"
                      whileHover={{ scale: 1.04 }}
                      whileTap={{ scale: 0.97 }}
                      className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl font-semibold text-sm bg-primary text-primary-foreground hover:bg-primary/90 transition-all shadow-[0_0_20px_hsl(187,100%,45%/0.25)] hover:shadow-[0_0_30px_hsl(187,100%,45%/0.45)]"
                    >
                      <ExternalLink size={15} />
                      View Live Site
                    </motion.a>
                  ) : active.pdf ? (
                    <motion.a
                      href={active.pdf}
                      download
                      whileHover={{ scale: 1.04 }}
                      whileTap={{ scale: 0.97 }}
                      className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl font-semibold text-sm bg-primary text-primary-foreground hover:bg-primary/90 transition-all shadow-[0_0_20px_hsl(187,100%,45%/0.25)] hover:shadow-[0_0_30px_hsl(187,100%,45%/0.45)]"
                    >
                      <Download size={15} />
                      Download Portfolio PDF
                    </motion.a>
                  ) : null}
                </div>
              </div>
            </motion.div>
          </div>
        </div>
      </motion.div>
    </section>
  );
};

export default WorkSection;
