'use client';

import { motion } from 'framer-motion';

interface SectionHeaderProps {
  eyebrow: string;
  title: string;
  titleHighlight?: string;
  subtitle?: string;
  isVisible: boolean;
  dark?: boolean;
}

export default function SectionHeader({
  eyebrow, title, titleHighlight, subtitle, isVisible, dark = true,
}: SectionHeaderProps) {
  return (
    <div className="text-center max-w-3xl mx-auto mb-16">
      <motion.div className="flex items-center justify-center gap-4 mb-5"
        initial={{ opacity: 0 }}
        animate={isVisible ? { opacity: 1 } : {}}
        transition={{ duration: 0.7 }}>
        <div className="h-px w-10" style={{ background: 'linear-gradient(90deg, transparent, rgba(244,196,48,0.5))' }} />
        <span className="tech-badge">{eyebrow}</span>
        <div className="h-px w-10" style={{ background: 'linear-gradient(90deg, rgba(244,196,48,0.5), transparent)' }} />
      </motion.div>

      <motion.h2
        className="font-sans font-bold leading-tight mb-6"
        style={{
          fontSize: 'clamp(28px,3.5vw,48px)',
          color: 'var(--text-primary)',
          letterSpacing: '-0.01em',
        }}
        initial={{ opacity: 0, y: 28 }}
        animate={isVisible ? { opacity: 1, y: 0 } : {}}
        transition={{ duration: 0.85, delay: 0.1, ease: [0.16, 1, 0.3, 1] }}
      >
        {title}
        {titleHighlight && (
          <span className="block mt-1" style={{
            background: 'linear-gradient(135deg, #F4C430 0%, #E8A020 50%, #D62828 100%)',
            WebkitBackgroundClip: 'text',
            WebkitTextFillColor: 'transparent',
          }}>
            {titleHighlight}
          </span>
        )}
      </motion.h2>

      {subtitle && (
        <motion.p className="text-base md:text-lg leading-relaxed"
          style={{ color: 'var(--text-secondary)' }}
          initial={{ opacity: 0, y: 16 }}
          animate={isVisible ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.75, delay: 0.2 }}>
          {subtitle}
        </motion.p>
      )}

      <motion.div className="glow-line-h mt-8 mx-auto max-w-xs"
        initial={{ scaleX: 0, opacity: 0 }}
        animate={isVisible ? { scaleX: 1, opacity: 1 } : {}}
        transition={{ duration: 1.1, delay: 0.35 }}
        style={{ transformOrigin: 'center' }} />
    </div>
  );
}
