'use client';

import { motion } from 'framer-motion';
import { Quote } from 'lucide-react';
import { useScrollReveal } from './useScrollReveal';

export default function QuoteSection() {
  const { ref, isVisible } = useScrollReveal(0.2);

  return (
    <section ref={ref} className="relative py-28 md:py-44 overflow-hidden"
      style={{ background: 'var(--bg-secondary)' }}>

      {/* Background elements */}
      <div className="absolute inset-0 tech-grid opacity-20" />

      {/* Large glow behind quote */}
      <div className="absolute inset-0 pointer-events-none">
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[300px] opacity-10"
          style={{ background: 'radial-gradient(ellipse, rgba(214,40,40,0.6), transparent 70%)', filter: 'blur(60px)' }} />
      </div>

      {/* Decorative circuit lines */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        {[20, 50, 80].map((pct, i) => (
          <div key={i} className="absolute top-0 bottom-0 w-px opacity-[0.05]"
            style={{ left: `${pct}%`, background: 'linear-gradient(180deg, transparent, rgba(244,196,48,1), transparent)' }} />
        ))}
        <div className="absolute top-1/3 left-0 right-0 h-px opacity-[0.08]"
          style={{ background: 'linear-gradient(90deg, transparent, rgba(214,40,40,0.8), transparent)' }} />
        <div className="absolute bottom-1/3 left-0 right-0 h-px opacity-[0.08]"
          style={{ background: 'linear-gradient(90deg, transparent, rgba(59,130,246,0.8), transparent)' }} />
      </div>

      {/* Rotating ring decorations */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        <motion.div className="absolute -left-32 top-1/2 -translate-y-1/2 w-64 h-64 rounded-full"
          style={{ border: '1px solid rgba(244,196,48,0.08)' }}
          animate={{ rotate: 360 }} transition={{ duration: 50, repeat: Infinity, ease: 'linear' }} />
        <motion.div className="absolute -right-40 top-1/2 -translate-y-1/2 w-80 h-80 rounded-full"
          style={{ border: '1px solid rgba(214,40,40,0.06)' }}
          animate={{ rotate: -360 }} transition={{ duration: 70, repeat: Infinity, ease: 'linear' }} />
      </div>

      {/* Content */}
      <div className="relative z-10 max-w-4xl mx-auto px-6 text-center">

        {/* Quote icon */}
        <motion.div className="flex justify-center mb-10"
          initial={{ opacity: 0, scale: 0.6 }}
          animate={isVisible ? { opacity: 1, scale: 1 } : {}}
          transition={{ duration: 0.7, type: 'spring', stiffness: 180 }}>
          <div className="w-14 h-14 flex items-center justify-center rotate-45"
            style={{
              border: '1px solid rgba(244,196,48,0.25)',
              background: 'rgba(244,196,48,0.06)',
              boxShadow: '0 0 20px rgba(244,196,48,0.1)',
            }}>
            <Quote size={18} style={{ color: '#F4C430', transform: 'rotate(-45deg)' }} />
          </div>
        </motion.div>

        {/* Quote text */}
        <div className="overflow-hidden mb-8">
          <motion.blockquote
            className="font-sans font-semibold leading-relaxed"
            style={{ fontSize: 'clamp(22px,3.5vw,42px)', color: 'var(--text-primary)', letterSpacing: '-0.01em' }}
            initial={{ y: 50, opacity: 0 }}
            animate={isVisible ? { y: 0, opacity: 1 } : {}}
            transition={{ duration: 1, delay: 0.2, ease: [0.16, 1, 0.3, 1] }}
          >
            "Tham ô, lãng phí, quan liêu là{' '}
            <motion.em className="not-italic" style={{
              background: 'linear-gradient(135deg, #F4C430, #D62828)',
              WebkitBackgroundClip: 'text',
              WebkitTextFillColor: 'transparent',
              filter: 'drop-shadow(0 0 12px rgba(244,196,48,0.3))',
            }}
              initial={{ opacity: 0 }}
              animate={isVisible ? { opacity: 1 } : {}}
              transition={{ delay: 1.0 }}>
              giặc ở trong lòng.
            </motion.em>"
          </motion.blockquote>
        </div>

        {/* Attribution */}
        <motion.div className="flex items-center justify-center gap-5"
          initial={{ opacity: 0, y: 16 }}
          animate={isVisible ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.7, delay: 0.8 }}>
          <div className="h-px w-16"
            style={{ background: 'linear-gradient(90deg, transparent, rgba(244,196,48,0.5))' }} />
          <div className="text-center">
            <div className="text-[11px] font-bold tracking-[0.25em] uppercase mb-0.5"
              style={{ color: 'var(--accent-yellow)' }}>
              Chủ Tịch
            </div>
            <div className="font-sans font-semibold text-xl" style={{ color: 'var(--text-primary)' }}>
              Hồ Chí Minh
            </div>
          </div>
          <div className="h-px w-16"
            style={{ background: 'linear-gradient(90deg, rgba(244,196,48,0.5), transparent)' }} />
        </motion.div>

        {/* Sub note */}
        <motion.p className="mt-10 text-sm leading-relaxed max-w-xl mx-auto"
          style={{ color: 'var(--text-muted)' }}
          initial={{ opacity: 0 }}
          animate={isVisible ? { opacity: 1 } : {}}
          transition={{ duration: 0.7, delay: 1.1 }}>
          Lời dạy bất hủ này khẳng định: tham nhũng không mang gươm, mang súng
          nhưng vẫn là kẻ thù nguy hiểm nhất — vì nó phá hoại từ bên trong.
        </motion.p>
      </div>

      {/* Bottom fade */}
      <div className="absolute bottom-0 left-0 right-0 h-20 pointer-events-none"
        style={{ background: 'linear-gradient(to bottom, transparent, var(--bg-primary))' }} />
    </section>
  );
}
