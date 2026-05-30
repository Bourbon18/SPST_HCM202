'use client';

import { motion, AnimatePresence } from 'framer-motion';
import { useEffect, useState } from 'react';

export default function LoadingScreen() {
  const [loading, setLoading] = useState(true);
  const [progress, setProgress] = useState(0);

  useEffect(() => {
    const interval = setInterval(() => {
      setProgress((p) => {
        if (p >= 100) { clearInterval(interval); return 100; }
        return p + Math.random() * 18 + 5;
      });
    }, 120);
    const timer = setTimeout(() => setLoading(false), 1800);
    return () => { clearTimeout(timer); clearInterval(interval); };
  }, []);

  return (
    <AnimatePresence>
      {loading && (
        <motion.div className="fixed inset-0 z-[9999] flex flex-col items-center justify-center"
          style={{ background: 'var(--bg-primary)' }}
          initial={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.55, ease: 'easeInOut' }}>

          {/* Tech grid */}
          <div className="absolute inset-0 tech-grid opacity-30" />

          {/* Glows */}
          <div className="absolute inset-0 pointer-events-none">
            <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-96 h-96 opacity-10"
              style={{ background: 'radial-gradient(circle, rgba(214,40,40,0.6), transparent)', filter: 'blur(80px)' }} />
          </div>

          {/* Logo SVG */}
          <motion.div className="relative mb-8"
            initial={{ scale: 0, rotate: -30 }}
            animate={{ scale: 1, rotate: 0 }}
            transition={{ duration: 0.7, type: 'spring', stiffness: 160, delay: 0.1 }}>
            <svg width="56" height="62" viewBox="0 0 40 44" fill="none" xmlns="http://www.w3.org/2000/svg">
              <path d="M20 2L4 8V22C4 31 12 38.5 20 42C28 38.5 36 31 36 22V8L20 2Z"
                stroke="#F4C430" strokeWidth="1.5" fill="rgba(244,196,48,0.05)" />
              <path d="M20 7L8 12V22C8 28.8 13.5 34.5 20 37.5C26.5 34.5 32 28.8 32 22V12L20 7Z"
                fill="rgba(214,40,40,0.15)" stroke="rgba(214,40,40,0.5)" strokeWidth="0.75" />
              <line x1="20" y1="14" x2="20" y2="28" stroke="#F8FAFC" strokeWidth="1" strokeLinecap="round" />
              <line x1="13" y1="17" x2="27" y2="17" stroke="#F4C430" strokeWidth="1.2" strokeLinecap="round" />
              <line x1="13" y1="17" x2="13" y2="21" stroke="#F8FAFC" strokeWidth="0.8" />
              <ellipse cx="13" cy="22" rx="3.5" ry="1.2" stroke="#F8FAFC" strokeWidth="0.8" fill="none" />
              <line x1="27" y1="17" x2="27" y2="21" stroke="#F8FAFC" strokeWidth="0.8" />
              <ellipse cx="27" cy="22" rx="3.5" ry="1.2" stroke="#F8FAFC" strokeWidth="0.8" fill="none" />
              <circle cx="20" cy="11.5" r="1.5" fill="#F4C430" />
              <line x1="16" y1="28" x2="24" y2="28" stroke="#F4C430" strokeWidth="1" strokeLinecap="round" opacity="0.6" />
            </svg>
            {/* Glow behind */}
            <div className="absolute inset-0 -z-10 blur-xl opacity-40"
              style={{ background: 'radial-gradient(circle, rgba(244,196,48,0.5), transparent 60%)' }} />
          </motion.div>

          {/* Title */}
          <motion.div className="text-center mb-10"
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.5, duration: 0.6 }}>
            <div className="font-sans font-black text-lg tracking-[0.2em] uppercase mb-1"
              style={{ color: 'var(--text-primary)' }}>
              PCTN Việt Nam
            </div>
            <div className="font-sans text-[11px] font-semibold tracking-[0.25em] uppercase"
              style={{ color: 'var(--accent-yellow)' }}>
              Phòng, Chống Tham Nhũng
            </div>
          </motion.div>

          {/* Progress bar */}
          <motion.div className="w-36 h-px overflow-hidden"
            style={{ background: 'rgba(248,250,252,0.08)' }}
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.4 }}>
            <motion.div className="h-full"
              style={{
                background: 'linear-gradient(90deg, #D62828, #F4C430, #3B82F6)',
                width: `${Math.min(progress, 100)}%`,
                transition: 'width 0.1s linear',
                boxShadow: '0 0 8px rgba(244,196,48,0.5)',
              }} />
          </motion.div>

          {/* Percentage */}
          <motion.div className="mt-3 font-sans text-xs font-semibold tracking-[0.15em]"
            style={{ color: 'var(--text-muted)' }}
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.5 }}>
            {Math.min(Math.round(progress), 100)}%
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
