import { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { ChevronLeft, ChevronRight, X } from 'lucide-react';
import {
  GALLERY_ITEMS,
  GalleryCategory,
  getGalleryCategories,
} from '../data/gallery';

export function GallerySection() {
  const categories = useMemo(() => getGalleryCategories(), []);
  const [activeCategory, setActiveCategory] = useState<'Semua' | GalleryCategory>('Semua');
  const [lightboxIndex, setLightboxIndex] = useState<number | null>(null);
  const touchStartX = useRef<number | null>(null);

  const visibleItems = useMemo(() => {
    if (activeCategory === 'Semua') return GALLERY_ITEMS;
    return GALLERY_ITEMS.filter((item) => item.category === activeCategory);
  }, [activeCategory]);

  const closeLightbox = useCallback(() => setLightboxIndex(null), []);

  const showPrev = useCallback(() => {
    setLightboxIndex((curr) => {
      if (curr === null) return null;
      return (curr - 1 + visibleItems.length) % visibleItems.length;
    });
  }, [visibleItems.length]);

  const showNext = useCallback(() => {
    setLightboxIndex((curr) => {
      if (curr === null) return null;
      return (curr + 1) % visibleItems.length;
    });
  }, [visibleItems.length]);

  useEffect(() => {
    if (lightboxIndex === null) return;
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') closeLightbox();
      else if (e.key === 'ArrowLeft') showPrev();
      else if (e.key === 'ArrowRight') showNext();
    };
    window.addEventListener('keydown', onKey);
    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener('keydown', onKey);
    };
  }, [lightboxIndex, closeLightbox, showNext, showPrev]);

  // Reset lightbox safely if filter changes
  useEffect(() => {
    if (lightboxIndex !== null && lightboxIndex >= visibleItems.length) {
      setLightboxIndex(null);
    }
  }, [lightboxIndex, visibleItems.length]);

  const activeItem = lightboxIndex !== null ? visibleItems[lightboxIndex] : null;

  return (
    <section
      id="galeri"
      className="bg-[#F5EDE0] py-20 sm:py-28"
      aria-labelledby="gallery-heading"
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col gap-6 border-b border-[#2B1B12]/12 pb-8 md:flex-row md:items-end md:justify-between">
          <div>
            <p className="text-xs font-medium tracking-[0.14em] text-[#B8934A] uppercase">
              Galeri
            </p>
            <h2
              id="gallery-heading"
              className="mt-3 font-serif text-[clamp(2.25rem,4.5vw,3.5rem)] font-medium leading-[1.06] tracking-tight text-[#2B1B12]"
            >
              Sajian dari Dapur &amp; Bar
            </h2>
            <p className="mt-2.5 text-sm text-[#6B5344]">
              Dokumentasi asli hidangan dan minuman dari E-Menu Tembikar Resto &amp; Coffee.
            </p>
          </div>

          {/* Filter buttons (hanya kategori dengan foto asli yang ditampilkan) */}
          <div
            role="group"
            aria-label="Filter kategori galeri"
            className="flex shrink-0 items-center gap-1.5 self-start rounded-sm bg-[#EADFCF] p-1 md:self-auto"
          >
            {(['Semua', ...categories] as const).map((cat) => {
              const active = activeCategory === cat;
              return (
                <button
                  key={cat}
                  type="button"
                  onClick={() => {
                    setActiveCategory(cat);
                    setLightboxIndex(null);
                  }}
                  aria-pressed={active}
                  className={`min-h-[40px] rounded-[2px] px-4 text-xs font-medium whitespace-nowrap transition-colors cursor-pointer ${
                    active
                      ? 'bg-[#2B1B12] text-[#FFFDF9]'
                      : 'text-[#432B1E] hover:text-[#2B1B12]'
                  }`}
                >
                  {cat}
                </button>
              );
            })}
          </div>
        </div>

        {/* Masonry grid */}
        <div className="mt-10 columns-1 gap-5 sm:columns-2 lg:columns-3">
          {visibleItems.map((item, idx) => (
            <motion.figure
              key={item.id}
              initial={{ opacity: 0, y: 16 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-40px' }}
              transition={{ duration: 0.4, ease: [0.16, 1, 0.3, 1] }}
              className="group mb-5 break-inside-avoid overflow-hidden bg-[#EDE4D5]"
            >
              <button
                type="button"
                onClick={() => setLightboxIndex(idx)}
                aria-label={`Perbesar foto: ${item.caption}`}
                className="relative block w-full overflow-hidden text-left cursor-pointer"
              >
                <img
                  src={item.src}
                  alt={item.alt}
                  loading="lazy"
                  decoding="async"
                  className="w-full object-cover transition-transform duration-500 ease-out group-hover:scale-[1.03]"
                />
                <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-[#2B1B12]/85 via-[#2B1B12]/40 to-transparent px-4 pb-3.5 pt-10 opacity-100 transition-opacity duration-300 sm:opacity-0 sm:group-hover:opacity-100 sm:group-focus-visible:opacity-100">
                  <p className="text-[11px] text-[#D9C7AA]">{item.category}</p>
                  <figcaption className="mt-0.5 text-sm font-medium text-[#FFFDF9]">
                    {item.caption}
                  </figcaption>
                </div>
              </button>
            </motion.figure>
          ))}
        </div>
      </div>

      {/* Lightbox */}
      <AnimatePresence>
        {activeItem && lightboxIndex !== null && (
          <div
            role="dialog"
            aria-modal="true"
            aria-label={`Galeri: ${activeItem.caption}`}
            className="fixed inset-0 z-50 flex items-center justify-center bg-[#2B1B12]/92 p-4 backdrop-blur-xs sm:p-8"
            onClick={closeLightbox}
            onTouchStart={(e) => {
              touchStartX.current = e.touches[0].clientX;
            }}
            onTouchEnd={(e) => {
              if (touchStartX.current === null) return;
              const diff = e.changedTouches[0].clientX - touchStartX.current;
              touchStartX.current = null;
              if (diff > 50) showPrev();
              else if (diff < -50) showNext();
            }}
          >
            {/* Top bar */}
            <div
              className="absolute inset-x-0 top-0 flex items-center justify-between px-4 py-4 sm:px-8"
              onClick={(e) => e.stopPropagation()}
            >
              <span className="text-xs font-medium text-[#D9C7AA] tabular-nums">
                {lightboxIndex + 1} / {visibleItems.length}
              </span>
              <button
                type="button"
                onClick={closeLightbox}
                aria-label="Tutup galeri"
                className="inline-flex h-11 w-11 items-center justify-center rounded-full border border-[#FFFDF9]/25 bg-[#2B1B12]/60 text-[#FFFDF9] transition-colors hover:bg-[#FFFDF9] hover:text-[#2B1B12] cursor-pointer"
              >
                <X className="h-5 w-5" aria-hidden="true" />
              </button>
            </div>

            {/* Prev button */}
            <button
              type="button"
              onClick={(e) => {
                e.stopPropagation();
                showPrev();
              }}
              aria-label="Foto sebelumnya"
              className="absolute left-3 top-1/2 z-10 inline-flex h-12 w-12 -translate-y-1/2 items-center justify-center rounded-full border border-[#FFFDF9]/25 bg-[#2B1B12]/60 text-[#FFFDF9] transition-colors hover:bg-[#FFFDF9] hover:text-[#2B1B12] cursor-pointer sm:left-6"
            >
              <ChevronLeft className="h-5 w-5" aria-hidden="true" />
            </button>

            {/* Next button */}
            <button
              type="button"
              onClick={(e) => {
                e.stopPropagation();
                showNext();
              }}
              aria-label="Foto berikutnya"
              className="absolute right-3 top-1/2 z-10 inline-flex h-12 w-12 -translate-y-1/2 items-center justify-center rounded-full border border-[#FFFDF9]/25 bg-[#2B1B12]/60 text-[#FFFDF9] transition-colors hover:bg-[#FFFDF9] hover:text-[#2B1B12] cursor-pointer sm:right-6"
            >
              <ChevronRight className="h-5 w-5" aria-hidden="true" />
            </button>

            {/* Image frame */}
            <motion.figure
              key={activeItem.id}
              initial={{ opacity: 0, scale: 0.96 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.96 }}
              transition={{ duration: 0.22, ease: [0.16, 1, 0.3, 1] }}
              onClick={(e) => e.stopPropagation()}
              className="flex max-h-[82svh] max-w-4xl flex-col items-center"
            >
              <img
                src={activeItem.src}
                alt={activeItem.alt}
                className="max-h-[72svh] w-auto max-w-full object-contain shadow-2xl"
              />
              <figcaption className="mt-4 text-center">
                <p className="text-xs text-[#D9C7AA]">{activeItem.category}</p>
                <p className="mt-1 font-serif text-xl text-[#FFFDF9]">
                  {activeItem.caption}
                </p>
              </figcaption>
            </motion.figure>
          </div>
        )}
      </AnimatePresence>
    </section>
  );
}
