'use client';

import { useRef, useEffect, useState } from 'react';
import { motion, useScroll, useTransform } from 'framer-motion';
import { useScrollReveal } from './useScrollReveal';
import { AlertTriangle, ArrowDown, RefreshCw, TrendingDown, CheckCircle2 } from 'lucide-react';

const stages = [
  {
    step: '01',
    label: 'Khởi Nguồn',
    title: 'Tham Nhũng Phát Sinh',
    desc: 'Từ sự tha hóa đạo đức, lối sống hưởng lạc và quan liêu của một bộ phận cán bộ, tham nhũng len lỏi vào bộ máy nhà nước như "giặc ở trong lòng".',
    Icon: AlertTriangle,
    accentColor: '#D62828',
    glowColor: 'rgba(214,40,40,',
  },
  {
    step: '02',
    label: 'Hậu Quả',
    title: 'Thất Thoát Nguồn Lực',
    desc: 'Hàng nghìn tỷ đồng bị thất thoát, lãng phí. Nguồn lực quốc gia bị bòn rút nghiêm trọng, kéo lùi sự phát triển kinh tế và khoét sâu khoảng cách giàu nghèo.',
    Icon: ArrowDown,
    accentColor: '#E84545',
    glowColor: 'rgba(232,69,69,',
  },
  {
    step: '03',
    label: 'Tác Động',
    title: 'Ảnh Hưởng Kinh Tế – Xã Hội',
    desc: 'Môi trường kinh doanh méo mó, chi phí tiêu cực tăng cao, y tế và giáo dục bị xâm phạm, an sinh xã hội suy yếu, ảnh hưởng trực tiếp đến đời sống nhân dân.',
    Icon: RefreshCw,
    accentColor: '#F4C430',
    glowColor: 'rgba(244,196,48,',
  },
  {
    step: '04',
    label: 'Hệ Lụy',
    title: 'Suy Giảm Niềm Tin',
    desc: 'Người dân nảy sinh tâm lý bất lực, hoang mang, không dám đấu tranh. Niềm tin vào Đảng, Nhà nước và pháp luật bị bào mòn nghiêm trọng.',
    Icon: TrendingDown,
    accentColor: '#3B82F6',
    glowColor: 'rgba(59,130,246,',
  },
  {
    step: '05',
    label: 'Giải Pháp',
    title: 'Phòng Và Chống Quyết Liệt',
    desc: 'Kết hợp chặt chẽ phòng ngừa và đấu tranh kiên quyết, không khoan nhượng. Toàn xã hội cùng tham gia để loại bỏ tham nhũng, xây dựng đất nước minh bạch, bền vững.',
    Icon: CheckCircle2,
    accentColor: '#F4C430',
    glowColor: 'rgba(244,196,48,',
  },
];

function StageCard({ stage }: { stage: typeof stages[0] }) {
  const { Icon, accentColor, glowColor, label, title, desc } = stage;
  return (
    <motion.div
      className="p-6 relative overflow-hidden glass-card"
      style={{ borderColor: `${glowColor}0.12)` }}
      whileHover={{
        y: -4,
        boxShadow: `0 0 0 1px ${glowColor}0.25), 0 16px 40px ${glowColor}0.12)`,
        borderColor: `${glowColor}0.3)`,
      }}
      transition={{ duration: 0.25 }}
    >
      <div className="absolute top-0 left-0 right-0 h-0.5"
        style={{ background: `linear-gradient(90deg, ${accentColor}, transparent)` }} />
      <div className="absolute top-0 right-0 w-8 h-8 pointer-events-none" style={{
        borderTop: `1px solid ${glowColor}0.25)`,
        borderRight: `1px solid ${glowColor}0.25)`,
      }} />
      <div className="flex items-start gap-4">
        <div className="w-10 h-10 flex items-center justify-center flex-shrink-0"
          style={{ background: `${glowColor}0.1)`, border: `1px solid ${glowColor}0.2)` }}>
          <Icon size={18} style={{ color: accentColor }} />
        </div>
        <div>
          <span className="text-[11px] font-semibold tracking-[0.18em] uppercase mb-1 block"
            style={{ color: accentColor }}>
            {label}
          </span>
          <h3 className="font-sans font-bold text-lg mb-2 leading-snug"
            style={{ color: 'var(--text-primary)', letterSpacing: '-0.01em' }}>
            {title}
          </h3>
          <p className="text-sm leading-relaxed" style={{ color: 'var(--text-secondary)' }}>
            {desc}
          </p>
        </div>
      </div>
    </motion.div>
  );
}

export default function StorytellingSection() {
  const sectionRef = useRef<HTMLDivElement>(null);
  const timelineRef = useRef<HTMLDivElement>(null);
  // Ref attached to the first node element to measure its real X position
  const firstNodeRef = useRef<HTMLDivElement>(null);
  const [lineLeft, setLineLeft] = useState<number | null>(null);

  const { ref, isVisible } = useScrollReveal(0.05);

  // Scroll progress tied to the timeline block — starts when top enters 80% viewport, ends when bottom at 20%
  const { scrollYProgress } = useScroll({
    target: timelineRef,
    offset: ['start 80%', 'end 20%'],
  });

  const { scrollYProgress: bgProgress } = useScroll({
    target: sectionRef,
    offset: ['start end', 'end start'],
  });
  const bgY = useTransform(bgProgress, [0, 1], ['0%', '20%']);
  const lineScaleY = useTransform(scrollYProgress, [0, 1], [0, 1]);

  // After mount, measure where the first node sits relative to the timeline container
  useEffect(() => {
    function measure() {
      if (!firstNodeRef.current || !timelineRef.current) return;
      const nodeRect = firstNodeRef.current.getBoundingClientRect();
      const containerRect = timelineRef.current.getBoundingClientRect();
      // Center of the node relative to the container left edge
      const centerX = nodeRect.left + nodeRect.width / 2 - containerRect.left;
      setLineLeft(centerX);
    }
    measure();
    window.addEventListener('resize', measure);
    return () => window.removeEventListener('resize', measure);
  }, []);

  return (
    <section
      id="boi-canh"
      ref={(el: HTMLDivElement | null) => {
        (ref as React.MutableRefObject<HTMLDivElement | null>).current = el;
        (sectionRef as React.MutableRefObject<HTMLDivElement | null>).current = el;
      }}
      className="relative py-24 md:py-36 overflow-hidden"
      style={{ background: 'var(--bg-primary)' }}
    >
      <style>{`
        .tl-row {
          display: flex;
          flex-direction: column;
          gap: 1rem;
        }
        .tl-node-col { display: none; }
        .tl-empty-col { display: none; }

        @media (min-width: 768px) {
          .tl-row {
            display: grid;
            grid-template-columns: 1fr 3.5rem 1fr;
            align-items: center;
            gap: 1.5rem;
          }
          .tl-node-col {
            display: flex;
            align-items: center;
            justify-content: center;
          }
          .tl-empty-col { display: block; }
        }
      `}</style>

      <motion.div className="absolute inset-0 tech-grid opacity-20" style={{ y: bgY }} />
      <div className="absolute inset-0 pointer-events-none">
        <div className="absolute left-0 top-1/2 -translate-y-1/2 w-80 h-80 rounded-full"
          style={{ background: 'radial-gradient(circle, rgba(214,40,40,0.15), transparent)', filter: 'blur(60px)' }} />
        <div className="absolute right-0 top-1/2 -translate-y-1/2 w-80 h-80 rounded-full"
          style={{ background: 'radial-gradient(circle, rgba(59,130,246,0.12), transparent)', filter: 'blur(60px)' }} />
      </div>

      <div className="relative z-10 max-w-5xl mx-auto px-6">
        {/* Header */}
        <div className="text-center mb-20">
          <motion.div className="flex items-center justify-center gap-3 mb-5"
            initial={{ opacity: 0 }} animate={isVisible ? { opacity: 1 } : {}} transition={{ duration: 0.7 }}>
            <div className="h-px w-10" style={{ background: 'linear-gradient(90deg, transparent, rgba(244,196,48,0.5))' }} />
            <span className="tech-badge">Bối Cảnh & Nhận Thức</span>
            <div className="h-px w-10" style={{ background: 'linear-gradient(90deg, rgba(244,196,48,0.5), transparent)' }} />
          </motion.div>
          <motion.h2 className="font-sans font-bold leading-tight"
            style={{ fontSize: 'clamp(28px,3.5vw,48px)', color: 'var(--text-primary)', letterSpacing: '-0.01em' }}
            initial={{ opacity: 0, y: 24 }} animate={isVisible ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.85, delay: 0.1 }}>
            Vì Sao Phải{' '}
            <span style={{
              background: 'linear-gradient(135deg, #F4C430, #D62828)',
              WebkitBackgroundClip: 'text',
              WebkitTextFillColor: 'transparent',
            }}>
              Đấu Tranh Không Khoan Nhượng?
            </span>
          </motion.h2>
        </div>

        {/* Timeline block */}
        <div ref={timelineRef} style={{ position: 'relative' }}>

          {/* Vertical line — only on desktop, positioned exactly behind the nodes using measured left value */}
          {lineLeft !== null && (
            <div
              className="hidden md:block"
              style={{
                position: 'absolute',
                top: 0,
                bottom: 0,
                left: lineLeft,
                width: '1px',
                transform: 'translateX(-50%)',
                background: 'rgba(248,250,252,0.07)',
                zIndex: 0,
                pointerEvents: 'none',
              }}
            >
              <motion.div
                style={{
                  position: 'absolute',
                  top: 0,
                  left: 0,
                  right: 0,
                  height: '100%',
                  originY: 0,
                  scaleY: lineScaleY,
                  background: 'linear-gradient(180deg, #D62828 0%, #F4C430 50%, #3B82F6 100%)',
                }}
              />
            </div>
          )}

          {/* Rows */}
          <div style={{ display: 'flex', flexDirection: 'column', gap: '2rem' }}>
            {stages.map((stage, index) => {
              const isLeft = index % 2 === 0;
              const isFirst = index === 0;
              return (
                <motion.div
                  key={stage.step}
                  className="tl-row"
                  initial={{ opacity: 0, x: isLeft ? -40 : 40 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true, margin: '-60px' }}
                  transition={{ duration: 0.75, ease: [0.16, 1, 0.3, 1] }}
                >
                  {/* LEFT col */}
                  <div style={{ minWidth: 0 }}>
                    {isLeft
                      ? <StageCard stage={stage} />
                      : <div className="tl-empty-col" />}
                  </div>

                  {/* CENTER col — node */}
                  <div className="tl-node-col" style={{ position: 'relative', zIndex: 2 }}>
                    <motion.div
                      ref={isFirst ? firstNodeRef : undefined}
                      style={{
                        width: '2.75rem',
                        height: '2.75rem',
                        display: 'flex',
                        alignItems: 'center',
                        justifyContent: 'center',
                        fontWeight: 900,
                        fontSize: '0.75rem',
                        flexShrink: 0,
                        background: `linear-gradient(135deg, ${stage.accentColor}, ${stage.accentColor}99)`,
                        boxShadow: `0 0 0 3px rgba(11,18,32,1), 0 0 0 5px ${stage.glowColor}0.5), 0 0 24px ${stage.glowColor}0.35)`,
                        color: '#F8FAFC',
                      }}
                      whileInView={{ scale: [0, 1.2, 1] }}
                      viewport={{ once: true }}
                      transition={{ duration: 0.5, delay: 0.25 }}
                    >
                      {stage.step}
                    </motion.div>
                  </div>

                  {/* RIGHT col */}
                  <div style={{ minWidth: 0 }}>
                    {!isLeft
                      ? <StageCard stage={stage} />
                      : <div className="tl-empty-col" />}
                  </div>
                </motion.div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
