'use client';

import { motion } from 'framer-motion';
import { ArrowRight } from 'lucide-react';
import { useScrollReveal } from './useScrollReveal';

export default function CTASection() {
  const { ref, isVisible } = useScrollReveal(0.15);

  return (
    <section ref={ref} className="relative py-28 md:py-44 overflow-hidden"
      style={{ background: 'var(--bg-primary)' }}>

      {/* Background layers */}
      <div className="absolute inset-0 tech-grid opacity-20" />
      <div className="absolute inset-0 pointer-events-none">
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[800px] h-[400px] opacity-10"
          style={{ background: 'radial-gradient(ellipse, rgba(214,40,40,0.7), transparent 65%)', filter: 'blur(80px)' }} />
        <div className="absolute top-1/3 right-1/4 w-72 h-72 opacity-[0.07]"
          style={{ background: 'radial-gradient(circle, rgba(59,130,246,0.8), transparent)', filter: 'blur(60px)' }} />
        <div className="absolute bottom-1/3 left-1/4 w-72 h-72 opacity-[0.07]"
          style={{ background: 'radial-gradient(circle, rgba(244,196,48,0.6), transparent)', filter: 'blur(60px)' }} />
      </div>

      {/* Horizontal lines */}
      {[0.25, 0.5, 0.75].map((pos, i) => (
        <div key={i} className="absolute left-0 right-0 h-px pointer-events-none"
          style={{
            top: `${pos * 100}%`,
            background: `linear-gradient(90deg, transparent, rgba(244,196,48,${0.06 - i * 0.015}), transparent)`,
          }} />
      ))}

      {/* Content */}
      <div className="relative z-10 max-w-4xl mx-auto px-6 text-center">

        {/* Top ornament */}
        <motion.div className="flex items-center justify-center gap-4 mb-10"
          initial={{ opacity: 0 }} animate={isVisible ? { opacity: 1 } : {}} transition={{ duration: 0.7, delay: 0.2 }}>
          <div className="h-px w-16" style={{ background: 'linear-gradient(90deg, transparent, rgba(244,196,48,0.4))' }} />
          <div className="w-2 h-2 rotate-45" style={{ background: 'var(--accent-yellow)', boxShadow: '0 0 10px rgba(244,196,48,0.5)' }} />
          <div className="h-px w-16" style={{ background: 'linear-gradient(90deg, rgba(244,196,48,0.4), transparent)' }} />
        </motion.div>

        {/* Headline */}
        <motion.h2 className="font-sans font-extrabold leading-tight mb-6"
          style={{ fontSize: 'clamp(32px,5vw,64px)', letterSpacing: '-0.02em', color: 'var(--text-primary)' }}
          initial={{ opacity: 0, y: 36 }}
          animate={isVisible ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.95, delay: 0.3, ease: [0.16, 1, 0.3, 1] }}>
          Minh Bạch Hôm Nay
          <span className="block mt-2" style={{
            background: 'linear-gradient(135deg, #F4C430 0%, #E8A020 50%, #D62828 100%)',
            WebkitBackgroundClip: 'text',
            WebkitTextFillColor: 'transparent',
          }}>
            Phát Triển Bền Vững Ngày Mai
          </span>
        </motion.h2>

        <motion.p className="text-base md:text-lg max-w-2xl mx-auto mb-12 leading-relaxed"
          style={{ color: 'var(--text-muted)' }}
          initial={{ opacity: 0, y: 16 }}
          animate={isVisible ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8, delay: 0.5 }}>
          Phòng, chống tham nhũng không chỉ là trách nhiệm của Nhà nước
          mà cần sự tham gia tích cực, chủ động của toàn xã hội.
          Mỗi công dân là một nhân tố quan trọng trong cuộc chiến bảo vệ sự minh bạch và công bằng.
        </motion.p>

        {/* CTA */}
        <motion.div initial={{ opacity: 0, y: 16 }}
          animate={isVisible ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.7, delay: 0.7 }}>
          <motion.button
            onClick={() => document.getElementById('trach-nhiem')?.scrollIntoView({ behavior: 'smooth' })}
            className="group inline-flex items-center gap-3 px-10 py-4 font-bold text-sm tracking-widest uppercase relative overflow-hidden"
            style={{
              background: 'linear-gradient(135deg, #D62828, #9B0000)',
              border: '1px solid rgba(214,40,40,0.5)',
              color: '#F8FAFC',
              boxShadow: '0 0 30px rgba(214,40,40,0.25)',
            }}
            whileHover={{ scale: 1.04, boxShadow: '0 0 50px rgba(214,40,40,0.45)' }}
            whileTap={{ scale: 0.97 }}
          >
            <span className="relative z-10">Khám Phá Trách Nhiệm Công Dân</span>
            <motion.div className="relative z-10"
              animate={{ x: [0, 4, 0] }} transition={{ duration: 1.5, repeat: Infinity }}>
              <ArrowRight size={16} />
            </motion.div>
            <div className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-300"
              style={{ background: 'linear-gradient(135deg, #E84545, #B01010)' }} />
          </motion.button>
        </motion.div>

        {/* Stats */}
        <motion.div className="mt-20 grid grid-cols-3 gap-6 max-w-lg mx-auto"
          initial={{ opacity: 0 }}
          animate={isVisible ? { opacity: 1 } : {}}
          transition={{ duration: 0.8, delay: 1.0 }}>
          {[
            { num: '4', label: 'Ý nghĩa cốt lõi' },
            { num: '6', label: 'Trách nhiệm công dân' },
            { num: '2', label: 'Phương châm hành động' },
          ].map((stat, i) => (
            <div key={i} className="text-center">
              <div className="font-sans font-black mb-1"
                style={{
                  fontSize: 'clamp(36px,4vw,52px)',
                  background: 'linear-gradient(135deg, #F4C430, #D62828)',
                  WebkitBackgroundClip: 'text',
                  WebkitTextFillColor: 'transparent',
                  letterSpacing: '-0.02em',
                }}>
                {stat.num}
              </div>
              <div className="text-[11px] font-semibold tracking-widest uppercase"
                style={{ color: 'var(--text-muted)' }}>
                {stat.label}
              </div>
            </div>
          ))}
        </motion.div>
      </div>

      {/* Top fade */}
      <div className="absolute top-0 left-0 right-0 h-20 pointer-events-none"
        style={{ background: 'linear-gradient(to top, transparent, var(--bg-secondary))' }} />
    </section>
  );
}
