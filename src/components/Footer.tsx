import { buildWhatsAppUrl, RESTAURANT_CONFIG } from '../config/restaurant';

export function Footer() {
  const year = new Date().getFullYear();
  const waUrl = buildWhatsAppUrl(
    `Halo ${RESTAURANT_CONFIG.name}, saya ingin bertanya mengenai menu atau pemesanan.`
  );

  return (
    <footer className="bg-[#2B1B12] text-[#F5EDE0]">
      <div className="mx-auto max-w-6xl px-4 py-14 sm:px-6 lg:px-8 lg:py-16">
        <div className="grid gap-10 md:grid-cols-12 md:gap-8">
          <div className="md:col-span-5">
            <div className="flex items-center gap-3">
              <img
                src={RESTAURANT_CONFIG.logo.light}
                alt="Logo Tembikar Resto & Coffee"
                className="h-10 w-auto object-contain"
              />
            </div>
            <p className="mt-4 max-w-sm text-sm leading-relaxed text-[#D9C7AA]">
              {RESTAURANT_CONFIG.address}
            </p>
          </div>

          <div className="md:col-span-3">
            <p className="text-xs font-semibold tracking-[0.12em] text-[#B8934A] uppercase">
              Navigasi
            </p>
            <ul className="mt-4 space-y-2.5 text-sm text-[#F5EDE0]/90">
              <li>
                <a href="#tentang" className="transition-colors hover:text-[#B8934A]">
                  Tentang
                </a>
              </li>
              <li>
                <a href="#menu" className="transition-colors hover:text-[#B8934A]">
                  Menu Digital
                </a>
              </li>
              <li>
                <a href="#galeri" className="transition-colors hover:text-[#B8934A]">
                  Galeri
                </a>
              </li>
              <li>
                <a href="#lokasi" className="transition-colors hover:text-[#B8934A]">
                  Lokasi &amp; Jam Buka
                </a>
              </li>
            </ul>
          </div>

          <div className="md:col-span-4">
            <p className="text-xs font-semibold tracking-[0.12em] text-[#B8934A] uppercase">
              Kontak &amp; Pemesanan
            </p>
            <ul className="mt-4 space-y-2.5 text-sm text-[#F5EDE0]/90">
              <li>
                <a
                  href={waUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="transition-colors hover:text-[#B8934A] tabular-nums"
                >
                  WhatsApp: {RESTAURANT_CONFIG.whatsappDisplay}
                </a>
              </li>
              <li>
                <a
                  href={RESTAURANT_CONFIG.googleMapsUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="transition-colors hover:text-[#B8934A]"
                >
                  Petunjuk Arah Google Maps
                </a>
              </li>
              <li className="text-[#D9C7AA]">Minggu: 11.00–22.00</li>
            </ul>
          </div>
        </div>

        <div className="mt-12 flex flex-col gap-2 border-t border-[#FFFDF9]/12 pt-6 text-xs text-[#D9C7AA] sm:flex-row sm:items-center sm:justify-between">
          <p>
            &copy; {year} {RESTAURANT_CONFIG.name}. Seluruh hak cipta dilindungi.
          </p>
          <p>{RESTAURANT_CONFIG.menuSourceNote}</p>
        </div>
      </div>
    </footer>
  );
}
