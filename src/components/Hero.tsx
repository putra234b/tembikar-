import { useRef } from 'react';
import { motion, useScroll, useTransform } from 'framer-motion';
import { ArrowDownRight } from 'lucide-react';
import { RESTAURANT_CONFIG } from '../config/restaurant';

interface HeroProps {
  totalItems: number;
  onOrderNow: () => void;
}

export function Hero({ totalItems, onOrderNow }: HeroProps) {
  const sectionRef = useRef<HTMLElement | null>(null);
  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ['start start', 'end start'],
  });
  const bgY = useTransform(scrollYProgress, [0, 1], ['0%', '14%']);
  const bgScale = useTransform(scrollYProgress, [0, 1], [1.02, 1.09]);

  return (
    <section
      id="top"
      ref={sectionRef}
      className="relative flex min-h-[92svh] w-full items-end overflow-hidden bg-[#2B1B12] pt-24 pb-16 sm:items-center sm:pb-20 lg:min-h-[96svh]"
    >
      {/* Background real Tembikar studio photo with subtle parallax */}
      <motion.div
        style={{ y: bgY, scale: bgScale }}
        className="pointer-events-none absolute inset-0"
        aria-hidden="true"
      >
        <img
          src="/images/gallery/hero-feast.webp"
          alt=""
          className="h-full w-full object-cover object-center"
          fetchPriority="high"
        />
      </motion.div>

      {/* Rich coffee dark scrim for strong legibility */}
      <div
        className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#2B1B12]/95 via-[#2B1B12]/65 to-[#2B1B12]/40 sm:bg-gradient-to-r sm:from-[#2B1B12]/92 sm:via-[#2B1B12]/68 sm:to-[#2B1B12]/25"
        aria-hidden="true"
      />

      <div className="relative z-10 mx-auto w-full max-w-6xl px-4 sm:px-6 lg:px-8">
        <div className="max-w-2xl">
          {/* Official logo lockup */}
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, ease: [0.16, 1, 0.3, 1] }}
            className="mb-6 flex items-center gap-4"
          >
            <div className="flex h-16 w-16 shrink-0 items-center justify-center rounded-full bg-[#FFFDF9] p-2 shadow-lg">
              <img
                src={RESTAURANT_CONFIG.logo.transparent}
                alt="Logo Tembikar Resto & Coffee"
                className="h-full w-full object-contain"
                width={48}
                height={48}
              />
            </div>
            <div className="text-sm text-[#F5EDE0]/90">
              <p className="font-medium tracking-wide text-[#FFFDF9]">
                {RESTAURANT_CONFIG.name}
              </p>
              <p className="mt-0.5 text-xs text-[#D9C7AA]">
                Curug Wetan, Kabupaten Tangerang
              </p>
            </div>
          </motion.div>

          {/* Editorial Headline */}
          <motion.h1
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.08, ease: [0.16, 1, 0.3, 1] }}
            className="font-serif text-[clamp(2.75rem,7vw,5.25rem)] font-medium leading-[1.03] tracking-tight text-[#FFFDF9] [text-wrap:balance]"
          >
            {RESTAURANT_CONFIG.tagline}
          </motion.h1>

          {/* Subheadline */}
          <motion.p
            initial={{ opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.16, ease: [0.16, 1, 0.3, 1] }}
            className="mt-5 max-w-xl text-base leading-relaxed text-[#F5EDE0]/90 sm:text-lg"
          >
            {RESTAURANT_CONFIG.subheadline}
          </motion.p>

          {/* CTAs */}
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.55, delay: 0.24, ease: [0.16, 1, 0.3, 1] }}
            className="mt-9 flex flex-col gap-3 sm:flex-row sm:items-center sm:gap-4"
          >
            <a
              href="#menu"
              className="inline-flex min-h-[48px] items-center justify-center gap-2 rounded-sm bg-[#B8934A] px-7 text-sm font-medium text-[#FFFDF9] transition-colors hover:bg-[#9F7C38] whitespace-nowrap"
            >
              <span>Jelajahi Menu</span>
              <ArrowDownRight className="h-4 w-4" aria-hidden="true" />
            </a>

            <button
              type="button"
              onClick={onOrderNow}
              className="inline-flex min-h-[48px] items-center justify-center gap-2 rounded-sm border border-[#FFFDF9]/50 bg-[#2B1B12]/35 px-7 text-sm font-medium text-[#FFFDF9] backdrop-blur-xs transition-colors hover:border-[#FFFDF9] hover:bg-[#FFFDF9] hover:text-[#2B1B12] cursor-pointer whitespace-nowrap"
            >
              <span>
                {totalItems > 0 ? `Pesan Sekarang (${totalItems})` : 'Pesan Sekarang'}
              </span>
            </button>
          </motion.div>

          {/* Quiet factual line */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.6, delay: 0.36 }}
            className="mt-10 flex flex-wrap items-center gap-x-3 gap-y-1 text-xs text-[#D9C7AA]"
          >
            <span>Indonesian &amp; Western</span>
            <span aria-hidden="true">·</span>
            <span>Coffee &amp; Signature Drinks</span>
            <span aria-hidden="true">·</span>
            <span>Minggu 11.00–22.00</span>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
