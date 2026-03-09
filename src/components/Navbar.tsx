import { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { Menu, X, Download } from 'lucide-react';

const navItems = [
  { label: 'About', href: '#about' },
  { label: 'Experience', href: '#experience' },
  { label: 'Projects', href: '#projects' },
  { label: 'Skills', href: '#skills' },
  { label: 'Education', href: '#education' },
  { label: 'Contact', href: '#contact' },
];

const Navbar = () => {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 50);
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  return (
    <motion.nav
      initial={{ y: -80 }}
      animate={{ y: 0 }}
      transition={{ duration: 0.6, ease: 'easeOut' }}
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${scrolled ? 'glass-card rounded-none border-x-0 border-t-0' : 'bg-transparent'
        }`}
      role="navigation"
      aria-label="Main navigation"
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8 flex items-center justify-between h-16">
        <div className="flex-1 flex items-center">
          <a href="#hero" className="relative group flex items-center gap-2" aria-label="Home">

            {/* Center Avatar Box */}
            <motion.div
              className="relative flex items-center justify-center bg-transparent z-10 w-12 h-12"
              transition={{ type: "spring", stiffness: 400, damping: 10 }}
            >
              <img
                src="/hacker_fast.gif"
                alt="Avatar"
                className="w-full h-full object-cover scale-[1.35] mt-3 drop-shadow-md"
              />
            </motion.div>



          </a>
        </div>

        {/* Desktop Links (Centered) */}
        <div className="hidden md:flex flex-1 justify-center">
          <ul className="flex items-center gap-8" role="menubar">
            {navItems.map((item) => (
              <li key={item.href} role="none">
                <a href={item.href} className="nav-link" role="menuitem">
                  {item.label}
                </a>
              </li>
            ))}
          </ul>
        </div>

        {/* Desktop Resume Button (Right) */}
        <div className="hidden md:flex flex-1 justify-end">
          <a
            href="/Resume_Sandip_Ajakiya.pdf"
            download="Resume_Sandip_Ajakiya.pdf"
            className="group flex items-center gap-2 px-4 py-2 rounded-full font-mono text-sm font-semibold border border-primary/40 text-primary bg-primary/10 hover:bg-primary/20 hover:border-primary transition-all duration-300 shadow-[0_0_15px_hsl(187,100%,45%/0.15)] hover:shadow-[0_0_20px_hsl(187,100%,45%/0.4)]"
          >
            RESUME
            <Download size={16} className="group-hover:translate-y-0.5 group-hover:duration-300 transition-transform" />
          </a>
        </div>

        {/* Mobile toggle */}
        <button
          className="md:hidden text-foreground flex-shrink-0"
          onClick={() => setMobileOpen(!mobileOpen)}
          aria-label={mobileOpen ? 'Close menu' : 'Open menu'}
          aria-expanded={mobileOpen}
        >
          {mobileOpen ? <X size={24} /> : <Menu size={24} />}
        </button>
      </div>

      {/* Mobile menu */}
      {mobileOpen && (
        <motion.div
          initial={{ opacity: 0, y: -10 }}
          animate={{ opacity: 1, y: 0 }}
          className="md:hidden glass-card mx-4 mb-4 rounded-xl p-4"
        >
          <ul className="flex flex-col gap-4">
            {navItems.map((item) => (
              <li key={item.href}>
                <a
                  href={item.href}
                  className="nav-link block py-2"
                  onClick={() => setMobileOpen(false)}
                >
                  {item.label}
                </a>
              </li>
            ))}
            <li>
              <a
                href="/Resume_Sandip_Ajakiya.pdf"
                download="Resume_Sandip_Ajakiya.pdf"
                className="mt-2 flex items-center justify-center gap-2 px-4 py-3 rounded-xl font-mono text-sm font-semibold border border-primary/40 text-primary bg-primary/10 transition-all hover:bg-primary/20"
                onClick={() => setMobileOpen(false)}
              >
                DOWNLOAD RESUME
                <Download size={16} className="animate-bounce" />
              </a>
            </li>
          </ul>
        </motion.div>
      )}
    </motion.nav>
  );
};

export default Navbar;
