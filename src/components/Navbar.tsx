import { useEffect, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { Menu, ShoppingBag, X } from 'lucide-react';
import { RESTAURANT_CONFIG } from '../config/restaurant';

interface NavbarProps {
  totalItems: number;
  onOpenCart: () => void;
}

const NAV_LINKS = [
  { href: '#tentang', label: 'Tentang' },
  { href: '#menu', label: 'Menu' },
  { href: '#galeri', label: 'Galeri' },
  { href: '#lokasi', label: 'Lokasi' },
];

export function Navbar({ totalItems, onOpenCart }: NavbarProps) {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setMobileOpen(false);
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, []);

  return (
    <header
      className={`fixed inset-x-0 top-0 z-40 transition-colors duration-300 ${
        scrolled || mobileOpen
          ? 'bg-[#FFFDF9]/95 text-[#2B1B12] backdrop-blur-md border-b border-[#2B1B12]/10'
          : 'bg-gradient-to-b from-[#2B1B12]/70 to-transparent text-[#FFFDF9]'
      }`}
    >
      <div className="mx-auto flex h-16 max-w-6xl items-center justify-between gap-6 px-4 sm:px-6 lg:h-20 lg:px-8">
        {/* Zone 1: Brand mark */}
        <a
          href="#top"
          className="flex items-center gap-2.5 whitespace-nowrap shrink-0 focus-visible:rounded"
          aria-label="Tembikar Resto & Coffee — Kembali ke atas"
        >
          <span
            className={`flex h-9 w-9 items-center justify-center rounded-full transition-colors ${
              scrolled || mobileOpen
                ? 'bg-[#F5EDE0] border border-[#2B1B12]/10'
                : 'bg-[#FFFDF9]'
            }`}
          >
            <img
              src={RESTAURANT_CONFIG.logo.transparent}
              alt="Logo Tembikar"
              className="h-6 w-6 object-contain"
              width={24}
              height={24}
            />
          </span>
          <span className="font-serif text-xl font-semibold tracking-tight sm:text-2xl">
            {RESTAURANT_CONFIG.shortName}
          </span>
        </a>

        {/* Zone 2: Clean single-line navigation links */}
        <nav
          aria-label="Navigasi utama"
          className="hidden items-center gap-8 md:flex"
        >
          {NAV_LINKS.map((link) => (
            <a
              key={link.href}
              href={link.href}
              className={`relative py-1 text-sm font-medium whitespace-nowrap shrink-0 transition-colors after:absolute after:bottom-0 after:left-0 after:h-[1px] after:w-0 after:transition-all after:duration-200 hover:after:w-full ${
                scrolled
                  ? 'text-[#2B1B12]/80 hover:text-[#2B1B12] after:bg-[#B8934A]'
                  : 'text-[#FFFDF9]/90 hover:text-[#FFFDF9] after:bg-[#B8934A]'
              }`}
            >
              {link.label}
            </a>
          ))}
        </nav>

        {/* Zone 3: Cart action + mobile menu toggle */}
        <div className="flex items-center gap-2 shrink-0">
          <button
            type="button"
            onClick={onOpenCart}
            aria-label={`Buka keranjang pesanan (${totalItems} item)`}
            className={`relative inline-flex min-h-[44px] items-center gap-2 px-3.5 text-sm font-medium whitespace-nowrap shrink-0 transition-colors cursor-pointer rounded-sm ${
              scrolled || mobileOpen
                ? 'bg-[#2B1B12] text-[#FFFDF9] hover:bg-[#432B1E]'
                : 'bg-[#FFFDF9] text-[#2B1B12] hover:bg-[#F5EDE0]'
            }`}
          >
            <ShoppingBag className="h-4 w-4" aria-hidden="true" />
            <span className="hidden sm:inline">Keranjang</span>
            {totalItems > 0 && (
              <span
                className={`inline-flex h-5 min-w-[20px] items-center justify-center rounded-full px-1.5 text-xs font-semibold tabular-nums ${
                  scrolled || mobileOpen
                    ? 'bg-[#B8934A] text-[#FFFDF9]'
                    : 'bg-[#2B1B12] text-[#FFFDF9]'
                }`}
              >
                {totalItems}
              </span>
            )}
          </button>

          <button
            type="button"
            onClick={() => setMobileOpen((v) => !v)}
            aria-label={mobileOpen ? 'Tutup menu navigasi' : 'Buka menu navigasi'}
            aria-expanded={mobileOpen}
            className={`inline-flex h-11 w-11 items-center justify-center rounded-sm md:hidden cursor-pointer transition-colors ${
              scrolled || mobileOpen
                ? 'text-[#2B1B12] hover:bg-[#F5EDE0]'
                : 'text-[#FFFDF9] hover:bg-white/10'
            }`}
          >
            {mobileOpen ? (
              <X className="h-5 w-5" aria-hidden="true" />
            ) : (
              <Menu className="h-5 w-5" aria-hidden="true" />
            )}
          </button>
        </div>
      </div>

      {/* Mobile navigation drawer */}
      <AnimatePresence>
        {mobileOpen && (
          <motion.nav
            initial={{ opacity: 0, y: -8 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -8 }}
            transition={{ duration: 0.2, ease: [0.16, 1, 0.3, 1] }}
            aria-label="Navigasi mobile"
            className="border-t border-[#2B1B12]/10 bg-[#FFFDF9] px-4 py-4 md:hidden"
          >
            <div className="flex flex-col divide-y divide-[#2B1B12]/10">
              {NAV_LINKS.map((link) => (
                <a
                  key={link.href}
                  href={link.href}
                  onClick={() => setMobileOpen(false)}
                  className="flex min-h-[48px] items-center justify-between text-base font-medium text-[#2B1B12] transition-colors hover:text-[#B8934A]"
                >
                  <span>{link.label}</span>
                  <span className="text-xs text-[#6B5344]">→</span>
                </a>
              ))}
            </div>
          </motion.nav>
        )}
      </AnimatePresence>
    </header>
  );
}
