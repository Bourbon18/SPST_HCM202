'use client';

import { useState } from 'react';
import { motion } from 'framer-motion';
import { Shield, TrendingUp, Heart, Users } from 'lucide-react';
import { useScrollReveal } from './useScrollReveal';
import SectionHeader from './SectionHeader';

const cards = [
  {
    icon: Shield,
    number: '01',
    title: 'Bảo Vệ Chế Độ',
    subtitle: 'Xây dựng Nhà nước pháp quyền',
    points: [
      'Làm sạch bộ máy nhà nước từ trung ương đến địa phương',
      'Bảo vệ thành quả cách mạng của nhân dân',
      'Chống suy thoái, tha hóa đạo đức cán bộ',
      'Củng cố Nhà nước của dân, do dân, vì dân',
    ],
    accentColor: '#D62828',
    glowColor: 'rgba(214,40,40,',
    borderHover: 'rgba(214,40,40,0.35)',
  },
  {
    icon: TrendingUp,
    number: '02',
    title: 'Tăng Trưởng Kinh Tế',
    subtitle: 'Nâng cao đời sống nhân dân',
    points: [
      'Ngăn chặn thất thoát, lãng phí nguồn lực quốc gia',
      'Tạo môi trường kinh doanh lành mạnh, minh bạch',
      'Giảm chi phí tiêu cực cho doanh nghiệp và người dân',
      'Bảo đảm an sinh xã hội: y tế, giáo dục, xóa đói giảm nghèo',
    ],
    accentColor: '#F4C430',
    glowColor: 'rgba(244,196,48,',
    borderHover: 'rgba(244,196,48,0.35)',
  },
  {
    icon: Heart,
    number: '03',
    title: 'Giá Trị Đạo Đức',
    subtitle: 'Làm lành mạnh quan hệ xã hội',
    points: [
      'Ngăn chặn suy thoái đạo đức, lối sống ích kỷ',
      'Hạn chế "văn hóa phong bì", "chạy chức", "chạy tội"',
      'Bảo vệ tính liêm chính trong y tế và giáo dục',
      'Làm trong sạch và lành mạnh hóa quan hệ xã hội',
    ],
    accentColor: '#3B82F6',
    glowColor: 'rgba(59,130,246,',
    borderHover: 'rgba(59,130,246,0.35)',
  },
  {
    icon: Users,
    number: '04',
    title: 'Niềm Tin Nhân Dân',
    subtitle: 'Củng cố lòng tin vào chế độ',
    points: [
      'Khôi phục niềm tin vào Đảng, Nhà nước và pháp luật',
      'Bảo vệ tính nghiêm minh và công bằng của pháp luật',
      'Thúc đẩy tính minh bạch, công khai trong quản lý',
      'Khắc phục tâm lý bất lực, hoang mang của người dân',
    ],
    accentColor: '#F4C430',
    glowColor: 'rgba(244,196,48,',
    borderHover: 'rgba(244,196,48,0.3)',
  },
];

function SignificanceCard({ card, index, isVisible }: {
  card: typeof cards[0]; index: number; isVisible: boolean;
}) {
  const [hovered, setHovered] = useState(false);
  const Icon = card.icon;

  return (
    <motion.div
      className="relative group cursor-default"
      initial={{ opacity: 0, y: 40 }}
      animate={isVisible ? { opacity: 1, y: 0 } : {}}
      transition={{ duration: 0.75, delay: index * 0.12 + 0.25, ease: [0.16, 1, 0.3, 1] }}
      onHoverStart={() => setHovered(true)}
      onHoverEnd={() => setHovered(false)}
      whileHover={{ y: -6 }}
    >
      <div className="relative h-full p-7 overflow-hidden transition-all duration-400 glass-card"
        style={{
          borderColor: hovered ? card.borderHover : 'rgba(248,250,252,0.06)',
          boxShadow: hovered
            ? `0 0 0 1px ${card.borderHover}, 0 20px 50px ${card.glowColor}0.15), 0 0 40px ${card.glowColor}0.08)`
            : '0 4px 24px rgba(0,0,0,0.3)',
        }}>

        {/* Number watermark */}
        <div className="absolute -top-3 -right-3 font-sans font-black opacity-[0.04] select-none pointer-events-none leading-none"
          style={{ fontSize: '7rem', color: card.accentColor }}>
          {card.number}
        </div>

        {/* Top accent bar */}
        <motion.div className="absolute top-0 left-0 right-0 h-0.5"
          style={{
            background: `linear-gradient(90deg, ${card.accentColor}, transparent)`,
            transformOrigin: 'left',
          }}
          animate={{ scaleX: hovered ? 1 : 0.25 }}
          transition={{ duration: 0.4 }} />

        {/* Icon box */}
        <motion.div
          className="relative w-12 h-12 mb-6 flex items-center justify-center"
          style={{ background: `${card.glowColor}0.1)`, border: `1px solid ${card.glowColor}0.2)` }}
          animate={hovered ? { scale: 1.08 } : { scale: 1 }}
          transition={{ type: 'spring', stiffness: 300, damping: 20 }}
        >
          <Icon size={22} style={{ color: card.accentColor }} />
          {hovered && (
            <div className="absolute inset-0 opacity-40"
              style={{ background: `radial-gradient(circle, ${card.glowColor}0.3), transparent 70%)`, filter: 'blur(6px)' }} />
          )}
        </motion.div>

        {/* Subtitle */}
        <div className="mb-1.5">
          <span className="text-[11px] font-semibold tracking-[0.2em] uppercase"
            style={{ color: card.accentColor }}>
            {card.subtitle}
          </span>
        </div>

        {/* Title */}
        <h3 className="font-sans font-bold text-xl mb-5 leading-snug"
          style={{ color: 'var(--text-primary)', letterSpacing: '-0.01em' }}>
          {card.title}
        </h3>

        {/* Divider */}
        <motion.div className="mb-5 h-px"
          style={{ background: `linear-gradient(90deg, ${card.accentColor}80, transparent)`, transformOrigin: 'left' }}
          animate={{ scaleX: hovered ? 1 : 0.3 }}
          transition={{ duration: 0.4 }} />

        {/* Points */}
        <ul className="space-y-2.5">
          {card.points.map((point, i) => (
            <motion.li key={i}
              className="flex items-start gap-2.5 text-sm leading-relaxed"
              style={{ color: 'var(--text-secondary)' }}
              initial={{ opacity: 0, x: -8 }}
              animate={isVisible ? { opacity: 1, x: 0 } : {}}
              transition={{ delay: index * 0.12 + i * 0.07 + 0.4 }}>
              <div className="mt-2 w-1.5 h-1.5 rounded-full flex-shrink-0"
                style={{ background: card.accentColor, boxShadow: `0 0 6px ${card.glowColor}0.6)` }} />
              {point}
            </motion.li>
          ))}
        </ul>
      </div>
    </motion.div>
  );
}

export default function YNghiaSection() {
  const { ref, isVisible } = useScrollReveal(0.08);

  return (
    <section id="y-nghia" className="py-24 md:py-32 relative overflow-hidden" ref={ref}
      style={{ background: 'var(--bg-secondary)' }}>

      {/* Tech grid */}
      <div className="absolute inset-0 tech-grid opacity-30" />

      {/* Glow accents */}
      <div className="absolute top-0 left-1/4 w-96 h-96 rounded-full opacity-5 pointer-events-none"
        style={{ background: 'radial-gradient(circle, #D62828, transparent)', filter: 'blur(80px)' }} />
      <div className="absolute bottom-0 right-1/4 w-96 h-96 rounded-full opacity-5 pointer-events-none"
        style={{ background: 'radial-gradient(circle, #3B82F6, transparent)', filter: 'blur(80px)' }} />

      <div className="relative z-10 max-w-7xl mx-auto px-6">
        <SectionHeader
          eyebrow="Tầm quan trọng"
          title="Ý Nghĩa Của Công Tác"
          titleHighlight="Phòng, Chống Tham Nhũng"
          subtitle="Đây không chỉ là xử lý vi phạm pháp luật mà là nhiệm vụ chính trị trọng yếu, có tính sống còn đối với sự tồn vong của chế độ và sự phát triển của đất nước."
          isVisible={isVisible}
        />
        <div className="grid md:grid-cols-2 xl:grid-cols-4 gap-5">
          {cards.map((card, index) => (
            <SignificanceCard key={card.number} card={card} index={index} isVisible={isVisible} />
          ))}
        </div>
      </div>
    </section>
  );
}
