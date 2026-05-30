'use client';

import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { ChevronUp } from 'lucide-react';

export default function BackToTop() {
  const [visible, setVisible] = useState(false);
  useEffect(() => {
    const handleScroll = () => setVisible(window.scrollY > 600);
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <AnimatePresence>
      {visible && (
        <motion.button
          onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
          className="fixed bottom-8 right-8 z-50 w-10 h-10 flex items-center justify-center back-to-top"
          style={{
            background: 'linear-gradient(135deg, rgba(214,40,40,0.9), rgba(155,0,0,0.9))',
            border: '1px solid rgba(244,196,48,0.2)',
            boxShadow: '0 0 20px rgba(214,40,40,0.3), 0 4px 16px rgba(0,0,0,0.4)',
          }}
          initial={{ opacity: 0, y: 16, scale: 0.8 }}
          animate={{ opacity: 1, y: 0, scale: 1 }}
          exit={{ opacity: 0, y: 16, scale: 0.8 }}
          transition={{ duration: 0.3, type: 'spring', stiffness: 300, damping: 24 }}
          whileHover={{ scale: 1.12, boxShadow: '0 0 30px rgba(214,40,40,0.5)' }}
          whileTap={{ scale: 0.95 }}
          aria-label="Về đầu trang"
        >
          <ChevronUp size={18} color="#F8FAFC" />
        </motion.button>
      )}
    </AnimatePresence>
  );
}
