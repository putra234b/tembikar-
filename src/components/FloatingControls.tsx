import { useEffect, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { ArrowUp, MessageCircle } from 'lucide-react';
import { buildWhatsAppUrl, RESTAURANT_CONFIG } from '../config/restaurant';

interface FloatingControlsProps {
  hidden?: boolean;
}

export function FloatingControls({ hidden = false }: FloatingControlsProps) {
  const [showTop, setShowTop] = useState(false);

  useEffect(() => {
    const onScroll = () => setShowTop(window.scrollY > 480);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  if (hidden) return null;

  const waUrl = buildWhatsAppUrl(
    `Halo ${RESTAURANT_CONFIG.name}, saya ingin bertanya mengenai menu atau pemesanan.`
  );

  return (
    <div className="fixed bottom-5 right-4 z-30 flex flex-col items-end gap-2.5 sm:bottom-6 sm:right-6">
      <AnimatePresence>
        {showTop && (
          <motion.button
            type="button"
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: 10 }}
            transition={{ duration: 0.2 }}
            onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
            aria-label="Kembali ke atas"
            className="inline-flex h-11 w-11 items-center justify-center rounded-full border border-[#2B1B12]/15 bg-[#FFFDF9] text-[#2B1B12] shadow-md transition-colors hover:bg-[#F5EDE0] cursor-pointer"
          >
            <ArrowUp className="h-4 w-4" aria-hidden="true" />
          </motion.button>
        )}
      </AnimatePresence>

      <a
        href={waUrl}
        target="_blank"
        rel="noopener noreferrer"
        aria-label="Chat WhatsApp Tembikar Resto & Coffee"
        className="inline-flex h-12 items-center gap-2 rounded-full bg-[#2B1B12] px-4 text-sm font-medium text-[#FFFDF9] shadow-lg transition-colors hover:bg-[#432B1E]"
      >
        <MessageCircle className="h-5 w-5 text-[#B8934A]" aria-hidden="true" />
        <span className="hidden sm:inline">WhatsApp</span>
      </a>
    </div>
  );
}
