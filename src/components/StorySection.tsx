import { motion } from 'framer-motion';
import { RESTAURANT_CONFIG } from '../config/restaurant';
import { MENU_ITEMS } from '../data/menu';

export function StorySection() {
  const foodCount = MENU_ITEMS.filter((i) => i.group === 'food').length;
  const bevCount = MENU_ITEMS.filter((i) => i.group === 'beverages').length;

  return (
    <section
      id="tentang"
      className="bg-[#F5EDE0] py-20 sm:py-28"
      aria-labelledby="story-heading"
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <div className="grid items-stretch gap-12 lg:grid-cols-12 lg:gap-16">
          {/* Editorial copy */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: '-80px' }}
            transition={{ duration: 0.55, ease: [0.16, 1, 0.3, 1] }}
            className="flex flex-col justify-between lg:col-span-6"
          >
            <div>
              <p className="text-xs font-medium tracking-[0.14em] text-[#B8934A] uppercase">
                {RESTAURANT_CONFIG.story.eyebrow}
              </p>
              <h2
                id="story-heading"
                className="mt-4 font-serif text-[clamp(2rem,4vw,3.15rem)] font-medium leading-[1.1] tracking-tight text-[#2B1B12] [text-wrap:balance]"
              >
                {RESTAURANT_CONFIG.story.heading}
              </h2>

              <div className="mt-7 space-y-5 text-[15px] leading-[1.75] text-[#432B1E] sm:text-base">
                {RESTAURANT_CONFIG.story.paragraphs.map((paragraph, idx) => (
                  <p key={idx}>{paragraph}</p>
                ))}
              </div>
            </div>

            {/* Verified factual summary strip (strictly derived from real menu & address) */}
            <div className="mt-12 grid grid-cols-3 gap-6 border-t border-[#2B1B12]/15 pt-7">
              <div>
                <p className="font-serif text-3xl font-semibold text-[#2B1B12] tabular-nums sm:text-4xl">
                  {foodCount}
                </p>
                <p className="mt-1 text-xs text-[#6B5344]">Pilihan Makanan</p>
              </div>
              <div>
                <p className="font-serif text-3xl font-semibold text-[#2B1B12] tabular-nums sm:text-4xl">
                  {bevCount}
                </p>
                <p className="mt-1 text-xs text-[#6B5344]">Pilihan Minuman</p>
              </div>
              <div>
                <p className="font-serif text-2xl font-semibold leading-tight text-[#2B1B12] sm:text-3xl">
                  Curug
                </p>
                <p className="mt-1 text-xs text-[#6B5344]">Tangerang, Banten</p>
              </div>
            </div>
          </motion.div>

          {/* Editorial real studio photograph */}
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: '-80px' }}
            transition={{ duration: 0.65, delay: 0.08, ease: [0.16, 1, 0.3, 1] }}
            className="lg:col-span-6"
          >
            <div className="relative h-full overflow-hidden bg-[#D9C7AA]/40 aspect-[4/5] lg:aspect-auto lg:min-h-[520px]">
              <img
                src="/images/gallery/story-coffee.webp"
                alt="Racikan Es Kopi Susu Klepon, Pandan, Gula Aren, dan Moccacino dari Tembikar Resto & Coffee"
                loading="lazy"
                className="h-full w-full object-cover object-center"
              />
            </div>
            <p className="mt-3 text-xs text-[#6B5344]">
              Es Kopi Susu Klepon, Pandan, Gula Aren &amp; Moccacino — Foto dari E-Menu Tembikar
            </p>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
