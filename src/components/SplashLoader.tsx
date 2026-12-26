import { useEffect, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { RESTAURANT_CONFIG } from '../config/restaurant';

export function SplashLoader() {
  const [visible, setVisible] = useState(true);

  useEffect(() => {
    const timer = window.setTimeout(() => setVisible(false), 750);
    return () => window.clearTimeout(timer);
  }, []);

  return (
    <AnimatePresence>
      {visible && (
        <motion.div
          initial={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.35, ease: [0.16, 1, 0.3, 1] }}
          className="fixed inset-0 z-[100] flex flex-col items-center justify-center bg-[#2B1B12]"
          aria-hidden="true"
        >
          <motion.img
            initial={{ opacity: 0, scale: 0.94 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.35, ease: [0.16, 1, 0.3, 1] }}
            src={RESTAURANT_CONFIG.logo.light}
            alt=""
            className="h-20 w-auto object-contain"
          />
          <motion.div
            initial={{ scaleX: 0 }}
            animate={{ scaleX: 1 }}
            transition={{ duration: 0.65, ease: 'easeInOut' }}
            className="mt-6 h-[1px] w-28 origin-left bg-[#B8934A]"
          />
        </motion.div>
      )}
    </AnimatePresence>
  );
}
