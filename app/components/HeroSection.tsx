'use client';

import { useEffect, useRef } from 'react';
import { motion } from 'framer-motion';
import { ChevronDown } from 'lucide-react';

export default function HeroSection() {
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    let animationId: number;
    let particles: Array<{
      x: number; y: number; vx: number; vy: number;
      size: number; opacity: number; color: string;
    }> = [];

    const resize = () => {
      canvas.width = window.innerWidth;
      canvas.height = window.innerHeight;
    };

    const colors = [
      'rgba(244,196,48,',
      'rgba(214,40,40,',
      'rgba(59,130,246,',
      'rgba(248,250,252,',
    ];

    const initParticles = () => {
      particles = [];
      const count = Math.floor((canvas.width * canvas.height) / 14000);
      for (let i = 0; i < count; i++) {
        particles.push({
          x: Math.random() * canvas.width,
          y: Math.random() * canvas.height,
          vx: (Math.random() - 0.5) * 0.25,
          vy: (Math.random() - 0.5) * 0.25,
          size: Math.random() * 1.8 + 0.3,
          opacity: Math.random() * 0.35 + 0.05,
          color: colors[Math.floor(Math.random() * colors.length)],
        });
      }
    };

    const draw = () => {
      ctx.clearRect(0, 0, canvas.width, canvas.height);
      particles.forEach((p) => {
        p.x += p.vx;
        p.y += p.vy;
        if (p.x < 0) p.x = canvas.width;
        if (p.x > canvas.width) p.x = 0;
        if (p.y < 0) p.y = canvas.height;
        if (p.y > canvas.height) p.y = 0;
        ctx.beginPath();
        ctx.arc(p.x, p.y, p.size, 0, Math.PI * 2);
        ctx.fillStyle = `${p.color}${p.opacity})`;
        ctx.fill();
      });
      // Connect nearby particles
      for (let i = 0; i < particles.length; i++) {
        for (let j = i + 1; j < particles.length; j++) {
          const dx = particles[i].x - particles[j].x;
          const dy = particles[i].y - particles[j].y;
          const dist = Math.sqrt(dx * dx + dy * dy);
          if (dist < 90) {
            ctx.beginPath();
            ctx.moveTo(particles[i].x, particles[i].y);
            ctx.lineTo(particles[j].x, particles[j].y);
            ctx.strokeStyle = `rgba(244,196,48,${0.07 * (1 - dist / 90)})`;
            ctx.lineWidth = 0.4;
            ctx.stroke();
          }
        }
      }
      animationId = requestAnimationFrame(draw);
    };

    resize();
    initParticles();
    draw();

    const onResize = () => { resize(); initParticles(); };
    window.addEventListener('resize', onResize);
    return () => {
      cancelAnimationFrame(animationId);
      window.removeEventListener('resize', onResize);
    };
  }, []);

  return (
    <section className="relative min-h-screen flex flex-col items-center justify-center overflow-hidden"
      style={{ background: 'var(--bg-primary)' }}>

      {/* Deep radial background */}
      <div className="absolute inset-0" style={{
        background: `
          radial-gradient(ellipse at 25% 30%, rgba(214,40,40,0.18) 0%, transparent 55%),
          radial-gradient(ellipse at 75% 70%, rgba(59,130,246,0.12) 0%, transparent 55%),
          radial-gradient(ellipse at 50% 50%, rgba(244,196,48,0.06) 0%, transparent 60%),
          #0B1220
        `,
      }} />

      {/* Tech grid overlay */}
      <div className="absolute inset-0 tech-grid opacity-40"
        style={{ maskImage: 'radial-gradient(ellipse at center, black 30%, transparent 75%)' }} />

      {/* Scan line */}
      <div className="scan-line" />

      {/* Canvas particles */}
      <canvas ref={canvasRef} className="absolute inset-0 pointer-events-none" style={{ opacity: 0.7 }} />

      {/* Vertical glow lines */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        {[28, 50, 72].map((pct, i) => (
          <div key={i} className="absolute top-0 bottom-0 w-px opacity-15"
            style={{
              left: `${pct}%`,
              background: 'linear-gradient(180deg, transparent 0%, rgba(244,196,48,0.4) 40%, rgba(214,40,40,0.3) 70%, transparent 100%)',
            }} />
        ))}
        {/* Horizontal accent */}
        <div className="absolute left-0 right-0 h-px opacity-20" style={{
          top: '35%',
          background: 'linear-gradient(90deg, transparent, rgba(59,130,246,0.4), rgba(244,196,48,0.3), transparent)',
        }} />
      </div>

      {/* Corner bracket decorations */}
      <div className="absolute top-24 left-10 w-16 h-16 hidden lg:block" style={{
        borderTop: '1px solid rgba(244,196,48,0.3)',
        borderLeft: '1px solid rgba(244,196,48,0.3)',
      }} />
      <div className="absolute top-24 right-10 w-16 h-16 hidden lg:block" style={{
        borderTop: '1px solid rgba(244,196,48,0.3)',
        borderRight: '1px solid rgba(244,196,48,0.3)',
      }} />
      <div className="absolute bottom-24 left-10 w-16 h-16 hidden lg:block" style={{
        borderBottom: '1px solid rgba(244,196,48,0.3)',
        borderLeft: '1px solid rgba(244,196,48,0.3)',
      }} />
      <div className="absolute bottom-24 right-10 w-16 h-16 hidden lg:block" style={{
        borderBottom: '1px solid rgba(244,196,48,0.3)',
        borderRight: '1px solid rgba(244,196,48,0.3)',
      }} />

      {/* Main content */}
      <div className="relative z-10 max-w-5xl mx-auto px-6 text-center">

        {/* Eyebrow badge */}
        <motion.div className="flex items-center justify-center gap-3 mb-8"
          initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, delay: 0.3 }}>
          <div className="h-px w-10" style={{ background: 'linear-gradient(90deg, transparent, rgba(244,196,48,0.6))' }} />
          <span className="tech-badge">Tuyên Truyền Pháp Luật</span>
          <div className="h-px w-10" style={{ background: 'linear-gradient(90deg, rgba(244,196,48,0.6), transparent)' }} />
        </motion.div>

        {/* Headline */}
        <div className="overflow-hidden mb-4">
          <motion.h1
            className="font-sans font-extrabold leading-[1.05] tracking-tight text-shadow-lg"
            style={{ fontSize: 'clamp(42px, 7vw, 80px)', color: 'var(--text-primary)' }}
            initial={{ y: 70, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            transition={{ duration: 1, delay: 0.5, ease: [0.16, 1, 0.3, 1] }}
          >
            Phòng, Chống
          </motion.h1>
        </div>
        <div className="overflow-hidden mb-8">
          <motion.h1
            className="font-sans font-extrabold leading-[1.05] tracking-tight"
            style={{
              fontSize: 'clamp(42px, 7vw, 80px)',
              background: 'linear-gradient(135deg, #F4C430 0%, #E8A020 40%, #D62828 100%)',
              WebkitBackgroundClip: 'text',
              WebkitTextFillColor: 'transparent',
              filter: 'drop-shadow(0 0 30px rgba(244,196,48,0.3))',
            }}
            initial={{ y: 70, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            transition={{ duration: 1, delay: 0.65, ease: [0.16, 1, 0.3, 1] }}
          >
            Tham Nhũng
          </motion.h1>
        </div>

        {/* Subtitle */}
        <motion.p
          className="font-sans font-medium text-xl md:text-2xl mb-4"
          style={{ color: 'rgba(248,250,252,0.55)', letterSpacing: '0.02em' }}
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.9 }}
        >
          Trách Nhiệm Của Toàn Xã Hội
        </motion.p>

        <motion.p
          className="font-sans text-base md:text-lg max-w-2xl mx-auto mb-12 leading-relaxed"
          style={{ color: 'var(--text-muted)' }}
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 1.1 }}
        >
          Bảo vệ sự minh bạch, công bằng và phát triển bền vững của đất nước.
          Mỗi công dân là một chiến sĩ trong cuộc chiến chống tham nhũng.
        </motion.p>

        {/* CTA Buttons */}
        <motion.div className="flex flex-col sm:flex-row items-center justify-center gap-4"
          initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, delay: 1.3 }}>

          <motion.button
            onClick={() => document.getElementById('y-nghia')?.scrollIntoView({ behavior: 'smooth' })}
            className="group relative px-8 py-4 font-bold text-sm tracking-widest uppercase overflow-hidden"
            style={{
              background: 'linear-gradient(135deg, #D62828, #9B0000)',
              border: '1px solid rgba(214,40,40,0.5)',
              color: '#F8FAFC',
              boxShadow: '0 0 24px rgba(214,40,40,0.3)',
            }}
            whileHover={{ scale: 1.03, boxShadow: '0 0 40px rgba(214,40,40,0.5)' }}
            whileTap={{ scale: 0.98 }}
          >
            <span className="relative z-10">Tìm Hiểu Ý Nghĩa</span>
            <div className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-300"
              style={{ background: 'linear-gradient(135deg, #E84545, #B01010)' }} />
          </motion.button>

          <motion.button
            onClick={() => document.getElementById('trach-nhiem')?.scrollIntoView({ behavior: 'smooth' })}
            className="group px-8 py-4 font-bold text-sm tracking-widest uppercase transition-all duration-300"
            style={{
              border: '1px solid rgba(244,196,48,0.3)',
              color: 'rgba(244,196,48,0.85)',
              background: 'rgba(244,196,48,0.05)',
            }}
            whileHover={{
              scale: 1.03,
              borderColor: 'rgba(244,196,48,0.6)',
              backgroundColor: 'rgba(244,196,48,0.08)',
              boxShadow: '0 0 24px rgba(244,196,48,0.2)',
            }}
            whileTap={{ scale: 0.98 }}
          >
            Vai Trò Công Dân
          </motion.button>
        </motion.div>
      </div>

      {/* Scroll Indicator */}
      <motion.button
        onClick={() => document.getElementById('y-nghia')?.scrollIntoView({ behavior: 'smooth' })}
        className="absolute bottom-10 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2 transition-opacity duration-300 hover:opacity-80"
        style={{ color: 'var(--text-muted)' }}
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 2 }}
      >
        <span className="text-[11px] font-semibold tracking-[0.25em] uppercase">Kéo Xuống</span>
        <motion.div animate={{ y: [0, 6, 0] }} transition={{ duration: 2, repeat: Infinity, ease: 'easeInOut' }}>
          <ChevronDown size={18} />
        </motion.div>
      </motion.button>

      {/* Bottom fade */}
      <div className="absolute bottom-0 left-0 right-0 h-40 pointer-events-none"
        style={{ background: 'linear-gradient(to bottom, transparent, var(--bg-primary))' }} />
    </section>
  );
}
