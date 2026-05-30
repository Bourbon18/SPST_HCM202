'use client';

import { motion } from 'framer-motion';
import { useScrollReveal } from './useScrollReveal';

function PCTNLogoSmall() {
  return (
    <svg width="28" height="32" viewBox="0 0 40 44" fill="none" xmlns="http://www.w3.org/2000/svg">
      <path d="M20 2L4 8V22C4 31 12 38.5 20 42C28 38.5 36 31 36 22V8L20 2Z"
        stroke="#F4C430" strokeWidth="1.5" fill="rgba(244,196,48,0.05)" />
      <path d="M20 7L8 12V22C8 28.8 13.5 34.5 20 37.5C26.5 34.5 32 28.8 32 22V12L20 7Z"
        fill="rgba(214,40,40,0.12)" stroke="rgba(214,40,40,0.4)" strokeWidth="0.75" />
      <line x1="20" y1="14" x2="20" y2="28" stroke="#F8FAFC" strokeWidth="1" strokeLinecap="round" />
      <line x1="13" y1="17" x2="27" y2="17" stroke="#F4C430" strokeWidth="1.2" strokeLinecap="round" />
      <line x1="13" y1="17" x2="13" y2="21" stroke="#F8FAFC" strokeWidth="0.8" />
      <ellipse cx="13" cy="22" rx="3.5" ry="1.2" stroke="#F8FAFC" strokeWidth="0.8" fill="none" />
      <line x1="27" y1="17" x2="27" y2="21" stroke="#F8FAFC" strokeWidth="0.8" />
      <ellipse cx="27" cy="22" rx="3.5" ry="1.2" stroke="#F8FAFC" strokeWidth="0.8" fill="none" />
      <circle cx="20" cy="11.5" r="1.5" fill="#F4C430" />
      <line x1="16" y1="28" x2="24" y2="28" stroke="#F4C430" strokeWidth="1" strokeLinecap="round" opacity="0.6" />
    </svg>
  );
}

export default function Footer() {
  const { ref, isVisible } = useScrollReveal(0.3);

  return (
    <footer ref={ref} className="relative py-16 overflow-hidden"
      style={{ background: 'var(--bg-secondary)', borderTop: '1px solid rgba(248,250,252,0.05)' }}>

      <div className="absolute inset-0 tech-grid opacity-20" />
      <div className="absolute top-0 left-0 right-0 h-px"
        style={{ background: 'linear-gradient(90deg, transparent, rgba(244,196,48,0.25), rgba(214,40,40,0.2), transparent)' }} />

      <div className="relative z-10 max-w-4xl mx-auto px-6 text-center">
        {/* Logo */}
        <motion.div className="flex items-center justify-center gap-3 mb-8"
          initial={{ opacity: 0, scale: 0.8 }}
          animate={isVisible ? { opacity: 1, scale: 1 } : {}}
          transition={{ duration: 0.6 }}>
          <PCTNLogoSmall />
          <div className="text-left">
            <div className="font-sans font-bold text-sm tracking-[0.15em] uppercase" style={{ color: 'var(--text-primary)' }}>PCTN Việt Nam</div>
            <div className="font-sans text-[10px] font-semibold tracking-[0.22em] uppercase" style={{ color: 'var(--accent-yellow)' }}>
              Liêm Chính · Minh Bạch · Vững Bền
            </div>
          </div>
        </motion.div>

        {/* Quote */}
        <motion.p className="font-sans font-semibold text-lg md:text-xl leading-relaxed mb-4"
          style={{ color: 'var(--text-secondary)', letterSpacing: '-0.005em' }}
          initial={{ opacity: 0, y: 16 }}
          animate={isVisible ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8, delay: 0.2 }}>
          "Một xã hội minh bạch bắt đầu từ{' '}
          <em className="not-italic font-bold" style={{ color: 'var(--accent-yellow)' }}>
            trách nhiệm của mỗi công dân.
          </em>"
        </motion.p>

        {/* Glow divider */}
        <motion.div className="glow-line-h max-w-xs mx-auto my-7"
          initial={{ scaleX: 0 }}
          animate={isVisible ? { scaleX: 1 } : {}}
          transition={{ duration: 1, delay: 0.4 }}
          style={{ transformOrigin: 'center' }} />

        {/* Nav links */}
        <motion.div className="flex flex-wrap items-center justify-center gap-5 mb-8"
          initial={{ opacity: 0 }}
          animate={isVisible ? { opacity: 1 } : {}}
          transition={{ duration: 0.7, delay: 0.5 }}>
          {[
            { label: 'Ý Nghĩa', href: '#y-nghia' },
            { label: 'Bối Cảnh', href: '#boi-canh' },
            { label: 'Trách Nhiệm', href: '#trach-nhiem' },
            { label: 'Phương Châm', href: '#phuong-cham' },
          ].map((item) => (
            <button key={item.href}
              onClick={() => document.getElementById(item.href.replace('#', ''))?.scrollIntoView({ behavior: 'smooth' })}
              className="text-xs font-semibold tracking-widest uppercase transition-colors duration-300 underline-reveal"
              style={{ color: 'var(--text-muted)' }}
              onMouseEnter={(e) => { (e.target as HTMLElement).style.color = 'var(--accent-yellow)'; }}
              onMouseLeave={(e) => { (e.target as HTMLElement).style.color = 'var(--text-muted)'; }}>
              {item.label}
            </button>
          ))}
        </motion.div>

        {/* Legal note */}
        <motion.p className="text-xs leading-relaxed max-w-lg mx-auto mb-3"
          style={{ color: 'rgba(248,250,252,0.18)' }}
          initial={{ opacity: 0 }}
          animate={isVisible ? { opacity: 1 } : {}}
          transition={{ duration: 0.7, delay: 0.7 }}>
          Căn cứ: Luật Phòng, chống tham nhũng · Nghị định 47/2007/NĐ-CP
          · Nghị định 59/2013/NĐ-CP và các văn bản hướng dẫn thi hành.
        </motion.p>

        <motion.p className="text-[11px]" style={{ color: 'rgba(248,250,252,0.12)' }}
          initial={{ opacity: 0 }}
          animate={isVisible ? { opacity: 1 } : {}}
          transition={{ duration: 0.7, delay: 0.9 }}>
          Tài liệu tuyên truyền pháp luật · Việt Nam
        </motion.p>
      </div>
    </footer>
  );
}
