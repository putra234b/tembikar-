import { motion } from 'framer-motion';
import { Clock, ExternalLink, MapPin, MessageCircle } from 'lucide-react';
import { buildWhatsAppUrl, RESTAURANT_CONFIG } from '../config/restaurant';

export function LocationSection() {
  const generalWaUrl = buildWhatsAppUrl(
    `Halo ${RESTAURANT_CONFIG.name}, saya ingin menanyakan informasi jam operasional atau ketersediaan meja.`
  );

  return (
    <section
      id="lokasi"
      className="bg-[#FFFDF9] py-20 sm:py-28"
      aria-labelledby="location-heading"
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <div className="grid gap-12 lg:grid-cols-12 lg:gap-16">
          {/* Left: Details & CTAs */}
          <motion.div
            initial={{ opacity: 0, y: 18 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: '-60px' }}
            transition={{ duration: 0.5, ease: [0.16, 1, 0.3, 1] }}
            className="lg:col-span-6"
          >
            <p className="text-xs font-medium tracking-[0.14em] text-[#B8934A] uppercase">
              Informasi &amp; Lokasi
            </p>
            <h2
              id="location-heading"
              className="mt-3 font-serif text-[clamp(2.25rem,4.5vw,3.35rem)] font-medium leading-[1.08] tracking-tight text-[#2B1B12]"
            >
              Kunjungi {RESTAURANT_CONFIG.name}
            </h2>

            <div className="mt-9 space-y-7 border-t border-[#2B1B12]/12 pt-8">
              <div className="flex items-start gap-4">
                <span className="mt-0.5 flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-[#F5EDE0] text-[#2B1B12]">
                  <MapPin className="h-4 w-4" aria-hidden="true" />
                </span>
                <div>
                  <p className="text-xs font-semibold tracking-wide text-[#2B1B12] uppercase">
                    Alamat
                  </p>
                  <p className="mt-1.5 max-w-md text-sm leading-relaxed text-[#432B1E]">
                    {RESTAURANT_CONFIG.address}
                  </p>
                </div>
              </div>

              <div className="flex items-start gap-4">
                <span className="mt-0.5 flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-[#F5EDE0] text-[#2B1B12]">
                  <MessageCircle className="h-4 w-4" aria-hidden="true" />
                </span>
                <div>
                  <p className="text-xs font-semibold tracking-wide text-[#2B1B12] uppercase">
                    WhatsApp
                  </p>
                  <a
                    href={generalWaUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="mt-1.5 inline-block text-sm font-medium text-[#2B1B12] underline decoration-[#B8934A] underline-offset-4 transition-colors hover:text-[#9F7C38] tabular-nums"
                  >
                    {RESTAURANT_CONFIG.whatsappDisplay}
                  </a>
                </div>
              </div>
            </div>

            <div className="mt-10 flex flex-col gap-3 sm:flex-row">
              <a
                href={RESTAURANT_CONFIG.googleMapsUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex min-h-[48px] items-center justify-center gap-2 rounded-sm bg-[#2B1B12] px-6 text-sm font-medium text-[#FFFDF9] transition-colors hover:bg-[#432B1E]"
              >
                <span>Buka di Google Maps</span>
                <ExternalLink className="h-4 w-4" aria-hidden="true" />
              </a>

              <a
                href={generalWaUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex min-h-[48px] items-center justify-center gap-2 rounded-sm border border-[#2B1B12]/25 bg-[#FFFDF9] px-6 text-sm font-medium text-[#2B1B12] transition-colors hover:border-[#B8934A] hover:bg-[#F5EDE0]"
              >
                <MessageCircle className="h-4 w-4" aria-hidden="true" />
                <span>Hubungi WhatsApp</span>
              </a>
            </div>
          </motion.div>

          {/* Right: Operating hours table */}
          <motion.div
            initial={{ opacity: 0, y: 18 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: '-60px' }}
            transition={{ duration: 0.55, delay: 0.08, ease: [0.16, 1, 0.3, 1] }}
            className="flex flex-col justify-center bg-[#F5EDE0] p-7 sm:p-10 lg:col-span-6"
          >
            <div className="flex items-center gap-3">
              <Clock className="h-5 w-5 text-[#B8934A]" aria-hidden="true" />
              <h3 className="font-serif text-2xl font-semibold text-[#2B1B12] sm:text-3xl">
                Jam Operasional
              </h3>
            </div>
            <p className="mt-2 text-xs leading-relaxed text-[#6B5344]">
              Jadwal hari Senin–Sabtu belum tercantum pada materi referensi. Silakan konfirmasi langsung via WhatsApp sebelum berkunjung.
            </p>

            <dl className="mt-6 divide-y divide-[#2B1B12]/12 border-t border-[#2B1B12]/12">
              {RESTAURANT_CONFIG.operatingHours.map((entry) => (
                <div
                  key={entry.day}
                  className="flex items-center justify-between gap-4 py-3 text-sm"
                >
                  <dt
                    className={
                      entry.confirmed
                        ? 'font-semibold text-[#2B1B12]'
                        : 'text-[#432B1E]'
                    }
                  >
                    {entry.day}
                  </dt>
                  <dd
                    className={`text-right tabular-nums ${
                      entry.confirmed
                        ? 'font-semibold text-[#2B1B12]'
                        : 'text-xs text-[#6B5344]'
                    }`}
                  >
                    {entry.hours}
                  </dd>
                </div>
              ))}
            </dl>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
