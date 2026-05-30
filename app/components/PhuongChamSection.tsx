'use client';

import { motion } from 'framer-motion';
import { ShieldCheck, Zap } from 'lucide-react';
import { useScrollReveal } from './useScrollReveal';

const phongItems = [
  'Minh bạch hóa hoạt động công quyền',
  'Giáo dục đạo đức, liêm chính cán bộ',
  'Phòng ngừa từ gốc rễ thể chế',
  'Kiểm soát quyền lực chặt chẽ',
];

const chongItems = [
  'Xử lý nghiêm minh, không có vùng cấm',
  'Không khoan nhượng, không nể nang',
  'Thu hồi triệt để tài sản tham nhũng',
  'Xử lý đúng và đủ theo quy định pháp luật',
];

export default function PhuongChamSection() {
  const { ref, isVisible } = useScrollReveal(0.08);

  return (
    <section id="phuong-cham" className="relative py-24 md:py-32 overflow-hidden" ref={ref}
      style={{ background: 'var(--bg-secondary)' }}>

      <div className="absolute inset-0 tech-grid opacity-30" />
      {/* Diagonal glow */}
      <div className="absolute top-0 left-0 w-1/2 h-full opacity-[0.06] pointer-events-none"
        style={{ background: 'linear-gradient(135deg, rgba(214,40,40,0.4), transparent)', filter: 'blur(60px)' }} />
      <div className="absolute top-0 right-0 w-1/2 h-full opacity-[0.06] pointer-events-none"
        style={{ background: 'linear-gradient(225deg, rgba(59,130,246,0.4), transparent)', filter: 'blur(60px)' }} />

      <div className="relative z-10 max-w-7xl mx-auto px-6">
        {/* Header */}
        <div className="text-center mb-14">
          <motion.div className="flex items-center justify-center gap-3 mb-5"
            initial={{ opacity: 0 }} animate={isVisible ? { opacity: 1 } : {}} transition={{ duration: 0.7 }}>
            <div className="h-px w-10" style={{ background: 'linear-gradient(90deg, transparent, rgba(244,196,48,0.5))' }} />
            <span className="tech-badge">Chiến Lược Hành Động</span>
            <div className="h-px w-10" style={{ background: 'linear-gradient(90deg, rgba(244,196,48,0.5), transparent)' }} />
          </motion.div>
          <motion.h2 className="font-sans font-bold leading-tight"
            style={{ fontSize: 'clamp(28px,3.5vw,48px)', color: 'var(--text-primary)', letterSpacing: '-0.01em' }}
            initial={{ opacity: 0, y: 24 }} animate={isVisible ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.85, delay: 0.1 }}>
            Phương Châm{' '}
            <span style={{
              background: 'linear-gradient(135deg, #F4C430, #D62828)',
              WebkitBackgroundClip: 'text',
              WebkitTextFillColor: 'transparent',
            }}>
              Kết Hợp Phòng Và Chống
            </span>
          </motion.h2>
        </div>

        {/* Split layout */}
        <div className="grid md:grid-cols-2 gap-5 relative">

          {/* Connector line on desktop */}
          <div className="hidden md:block absolute left-1/2 top-0 bottom-0 w-px -translate-x-1/2"
            style={{ background: 'rgba(248,250,252,0.05)' }}>
            <motion.div className="absolute top-0 left-0 right-0"
              style={{
                height: isVisible ? '100%' : '0%',
                background: 'linear-gradient(180deg, rgba(244,196,48,0.4), rgba(59,130,246,0.3))',
                transition: 'height 1.2s ease 0.4s',
              }} />
            {/* Center node */}
            <motion.div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-8 h-8 flex items-center justify-center text-xs font-black z-10"
              style={{
                background: 'linear-gradient(135deg, #D62828, #3B82F6)',
                color: '#F8FAFC',
                boxShadow: '0 0 0 3px var(--bg-secondary), 0 0 20px rgba(244,196,48,0.3)',
              }}
              initial={{ scale: 0, rotate: -45 }}
              animate={isVisible ? { scale: 1, rotate: 0 } : {}}
              transition={{ duration: 0.7, delay: 0.5, type: 'spring', stiffness: 200 }}>
              +
            </motion.div>
          </div>

          {/* PHÒNG */}
          <motion.div
            className="relative p-8 glass-card overflow-hidden"
            style={{ borderColor: 'rgba(214,40,40,0.15)' }}
            initial={{ opacity: 0, x: -30 }}
            animate={isVisible ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.85, delay: 0.2, ease: [0.16, 1, 0.3, 1] }}
            whileHover={{ boxShadow: '0 0 0 1px rgba(214,40,40,0.25), 0 20px 50px rgba(214,40,40,0.1)' }}>

            <div className="absolute top-0 left-0 right-0 h-0.5"
              style={{ background: 'linear-gradient(90deg, #D62828, transparent)' }} />

            {/* Icon */}
            <motion.div className="w-13 h-13 flex items-center justify-center mb-5"
              style={{ width: 52, height: 52, background: 'rgba(214,40,40,0.1)', border: '1px solid rgba(214,40,40,0.2)' }}
              whileHover={{ scale: 1.05 }}>
              <ShieldCheck size={24} style={{ color: '#D62828' }} />
            </motion.div>

            <span className="text-[11px] font-bold tracking-[0.22em] uppercase mb-1 block"
              style={{ color: '#D62828' }}>Chủ Động</span>
            <h3 className="font-sans font-black mb-2 leading-none"
              style={{ fontSize: 'clamp(36px,4vw,54px)', color: '#D62828', letterSpacing: '-0.02em' }}>
              PHÒNG
            </h3>
            <p className="text-sm mb-7 leading-relaxed" style={{ color: 'var(--text-muted)' }}>
              Lấy phòng ngừa là chính — xây dựng cơ chế để tham nhũng không thể xảy ra.
            </p>

            <ul className="space-y-3">
              {phongItems.map((item, i) => (
                <motion.li key={i}
                  className="flex items-center gap-3 text-sm leading-relaxed"
                  style={{ color: 'var(--text-secondary)' }}
                  initial={{ opacity: 0, x: -16 }}
                  animate={isVisible ? { opacity: 1, x: 0 } : {}}
                  transition={{ delay: 0.4 + i * 0.09 }}>
                  <div className="w-1.5 h-1.5 rounded-full flex-shrink-0"
                    style={{ background: '#D62828', boxShadow: '0 0 6px rgba(214,40,40,0.5)' }} />
                  {item}
                </motion.li>
              ))}
            </ul>
          </motion.div>

          {/* CHỐNG */}
          <motion.div
            className="relative p-8 glass-card overflow-hidden"
            style={{ borderColor: 'rgba(59,130,246,0.15)' }}
            initial={{ opacity: 0, x: 30 }}
            animate={isVisible ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.85, delay: 0.3, ease: [0.16, 1, 0.3, 1] }}
            whileHover={{ boxShadow: '0 0 0 1px rgba(59,130,246,0.25), 0 20px 50px rgba(59,130,246,0.1)' }}>

            <div className="absolute top-0 left-0 right-0 h-0.5"
              style={{ background: 'linear-gradient(90deg, #3B82F6, transparent)' }} />

            <motion.div className="w-13 h-13 flex items-center justify-center mb-5"
              style={{ width: 52, height: 52, background: 'rgba(59,130,246,0.1)', border: '1px solid rgba(59,130,246,0.2)' }}
              whileHover={{ scale: 1.05 }}>
              <Zap size={24} style={{ color: '#3B82F6' }} />
            </motion.div>

            <span className="text-[11px] font-bold tracking-[0.22em] uppercase mb-1 block"
              style={{ color: '#3B82F6' }}>Kiên Quyết</span>
            <h3 className="font-sans font-black mb-2 leading-none"
              style={{ fontSize: 'clamp(36px,4vw,54px)', color: '#3B82F6', letterSpacing: '-0.02em' }}>
              CHỐNG
            </h3>
            <p className="text-sm mb-7 leading-relaxed" style={{ color: 'var(--text-muted)' }}>
              Đấu tranh không khoan nhượng — xử lý nghiêm mọi hành vi tham nhũng.
            </p>

            <ul className="space-y-3">
              {chongItems.map((item, i) => (
                <motion.li key={i}
                  className="flex items-center gap-3 text-sm leading-relaxed"
                  style={{ color: 'var(--text-secondary)' }}
                  initial={{ opacity: 0, x: 16 }}
                  animate={isVisible ? { opacity: 1, x: 0 } : {}}
                  transition={{ delay: 0.5 + i * 0.09 }}>
                  <div className="w-1.5 h-1.5 rounded-full flex-shrink-0"
                    style={{ background: '#3B82F6', boxShadow: '0 0 6px rgba(59,130,246,0.5)' }} />
                  {item}
                </motion.li>
              ))}
            </ul>
          </motion.div>
        </div>

        {/* Synthesis banner */}
        <motion.div className="mt-8 p-6 text-center"
          style={{ border: '1px solid rgba(244,196,48,0.12)', background: 'rgba(244,196,48,0.04)' }}
          initial={{ opacity: 0, y: 20 }}
          animate={isVisible ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.7, delay: 0.7 }}>
          <div className="glow-line-h max-w-xs mx-auto mb-5" />
          <p className="text-base leading-relaxed max-w-2xl mx-auto" style={{ color: 'var(--text-secondary)' }}>
            <span className="font-bold" style={{ color: 'var(--accent-yellow)' }}>
              Kết hợp chặt chẽ giữa "Phòng" và "Chống":
            </span>{' '}
            Hai hoạt động này có mối quan hệ tác động qua lại, hỗ trợ lẫn nhau.
            Trong đó lấy phòng ngừa là chính, nhưng đấu tranh chống tham nhũng
            phải kiên quyết, không khoan nhượng với sự tham gia của toàn xã hội.
          </p>
          <div className="glow-line-h max-w-xs mx-auto mt-5" />
        </motion.div>
      </div>
    </section>
  );
}
