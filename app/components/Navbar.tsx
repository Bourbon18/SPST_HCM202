'use client';

import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Menu, X } from 'lucide-react';

const navItems = [
  { label: 'Ý Nghĩa', href: '#y-nghia' },
  { label: 'Bối Cảnh', href: '#boi-canh' },
  { label: 'Trách Nhiệm', href: '#trach-nhiem' },
  { label: 'Phương Châm', href: '#phuong-cham' },
];

/* SVG Shield Logo — minh bạch · liêm chính · pháp quyền */
function PCTNLogo({ size = 32, light = false }: { size?: number; light?: boolean }) {
  return (
    <svg width={size} height={size} viewBox="0 0 40 44" fill="none" xmlns="http://www.w3.org/2000/svg">
      {/* Shield outer */}
      <path
        d="M20 2L4 8V22C4 31 12 38.5 20 42C28 38.5 36 31 36 22V8L20 2Z"
        stroke="#F4C430"
        strokeWidth="1.5"
        fill="rgba(244,196,48,0.05)"
      />
      {/* Inner shield */}
      <path
        d="M20 7L8 12V22C8 28.8 13.5 34.5 20 37.5C26.5 34.5 32 28.8 32 22V12L20 7Z"
        fill="rgba(214,40,40,0.15)"
        stroke="rgba(214,40,40,0.5)"
        strokeWidth="0.75"
      />
      {/* Scale of justice — bar */}
      <line x1="20" y1="14" x2="20" y2="28" stroke="#F8FAFC" strokeWidth="1" strokeLinecap="round" />
      <line x1="13" y1="17" x2="27" y2="17" stroke="#F4C430" strokeWidth="1.2" strokeLinecap="round" />
      {/* Left pan */}
      <line x1="13" y1="17" x2="13" y2="21" stroke="#F8FAFC" strokeWidth="0.8" />
      <ellipse cx="13" cy="22" rx="3.5" ry="1.2" stroke="#F8FAFC" strokeWidth="0.8" fill="none" />
      {/* Right pan */}
      <line x1="27" y1="17" x2="27" y2="21" stroke="#F8FAFC" strokeWidth="0.8" />
      <ellipse cx="27" cy="22" rx="3.5" ry="1.2" stroke="#F8FAFC" strokeWidth="0.8" fill="none" />
      {/* Star at top center */}
      <circle cx="20" cy="11.5" r="1.5" fill="#F4C430" />
      {/* Base line */}
      <line x1="16" y1="28" x2="24" y2="28" stroke="#F4C430" strokeWidth="1" strokeLinecap="round" opacity="0.6" />
    </svg>
  );
}

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [scrollProgress, setScrollProgress] = useState(0);
  const [activeSection, setActiveSection] = useState('');
  const [menuOpen, setMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      const scrollY = window.scrollY;
      const docHeight = document.documentElement.scrollHeight - window.innerHeight;
      setScrolled(scrollY > 60);
      setScrollProgress((scrollY / docHeight) * 100);

      const sections = ['y-nghia', 'boi-canh', 'trach-nhiem', 'phuong-cham'];
      for (let i = sections.length - 1; i >= 0; i--) {
        const el = document.getElementById(sections[i]);
        if (el && el.getBoundingClientRect().top <= 120) {
          setActiveSection(sections[i]);
          break;
        }
      }
    };
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const handleNavClick = (href: string) => {
    setMenuOpen(false);
    const el = document.getElementById(href.replace('#', ''));
    if (el) el.scrollIntoView({ behavior: 'smooth', block: 'start' });
  };

  return (
    <>
      {/* Scroll Progress Bar */}
      <div className="scroll-progress" style={{ width: `${scrollProgress}%` }} />

      <motion.header
        className={`fixed top-0 left-0 right-0 z-50 transition-all duration-400 ${
          scrolled ? 'navbar-glass py-3' : 'bg-transparent py-5'
        }`}
        initial={{ y: -80 }}
        animate={{ y: 0 }}
        transition={{ duration: 0.7, ease: [0.16, 1, 0.3, 1] }}
      >
        <div className="max-w-7xl mx-auto px-6 flex items-center justify-between">
          {/* Logo */}
          <motion.a
            href="#"
            onClick={(e) => { e.preventDefault(); window.scrollTo({ top: 0, behavior: 'smooth' }); }}
            className="flex items-center gap-3 group"
            whileHover={{ scale: 1.02 }}
          >
            <div className="relative">
              <PCTNLogo size={36} />
              {/* Glow behind logo */}
              <div className="absolute inset-0 blur-md opacity-0 group-hover:opacity-60 transition-opacity duration-300"
                style={{ background: 'radial-gradient(circle, rgba(244,196,48,0.4), transparent 70%)' }} />
            </div>
            <div className="flex flex-col leading-none">
              <span className="text-sm font-bold tracking-[0.12em] uppercase text-white">
                PCTN
              </span>
              <span className="text-[10px] font-medium tracking-[0.2em] uppercase"
                style={{ color: 'var(--accent-yellow)' }}>
                Việt Nam
              </span>
            </div>
          </motion.a>

          {/* Desktop Nav */}
          <nav className="hidden md:flex items-center gap-1">
            {navItems.map((item) => {
              const sectionId = item.href.replace('#', '');
              const isActive = activeSection === sectionId;
              return (
                <motion.button
                  key={item.href}
                  onClick={() => handleNavClick(item.href)}
                  className={`relative px-4 py-2 text-[13px] font-semibold tracking-wider uppercase transition-all duration-300 underline-reveal ${
                    isActive
                      ? 'text-accent-yellow'
                      : 'text-white/60 hover:text-white/90'
                  }`}
                  style={isActive ? { color: 'var(--accent-yellow)' } : {}}
                  whileHover={{ y: -1 }}
                >
                  {item.label}
                  {isActive && (
                    <motion.div
                      className="absolute bottom-0 left-3 right-3 h-px"
                      style={{ background: 'var(--accent-yellow)', boxShadow: '0 0 6px rgba(244,196,48,0.6)' }}
                      layoutId="activeNav"
                      transition={{ type: 'spring', stiffness: 380, damping: 30 }}
                    />
                  )}
                </motion.button>
              );
            })}
          </nav>

          {/* Mobile Toggle */}
          <motion.button
            className="md:hidden p-2 text-white/70"
            onClick={() => setMenuOpen(!menuOpen)}
            whileTap={{ scale: 0.95 }}
          >
            {menuOpen ? <X size={22} /> : <Menu size={22} />}
          </motion.button>
        </div>
      </motion.header>

      {/* Mobile Menu */}
      <AnimatePresence>
        {menuOpen && (
          <motion.div
            className="fixed inset-0 z-40 flex flex-col items-center justify-center gap-8"
            style={{ background: 'rgba(11,18,32,0.97)', backdropFilter: 'blur(20px)' }}
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.25 }}
          >
            {/* Close button */}
            <button className="absolute top-6 right-6 text-white/50 hover:text-white" onClick={() => setMenuOpen(false)}>
              <X size={24} />
            </button>
            <div className="mb-6"><PCTNLogo size={48} /></div>
            {navItems.map((item, i) => (
              <motion.button
                key={item.href}
                onClick={() => handleNavClick(item.href)}
                className="text-2xl font-bold tracking-widest uppercase text-white/70 hover:text-white transition-colors"
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: i * 0.08 + 0.1 }}
              >
                {item.label}
              </motion.button>
            ))}
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
