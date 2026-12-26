export interface OperatingHour {
  day: string;
  hours: string;
  confirmed: boolean;
}

export const RESTAURANT_CONFIG = {
  name: 'Tembikar Resto & Coffee',
  shortName: 'Tembikar',
  tagline: 'A Taste Worth Remembering.',
  subheadline:
    'Nikmati pengalaman bersantap dengan pilihan hidangan istimewa dan racikan kopi terbaik.',
  address:
    'Jl. Raya PLP Curug No.44, Curug Wetan, Kec. Curug, Kabupaten Tangerang, Banten 15810, Indonesia',
  shortAddress: 'Jl. Raya PLP Curug No.44, Curug, Tangerang',
  whatsappNumber: '6285175218224',
  whatsappDisplay: '+62 851-7521-8224',
  googleMapsUrl:
    'https://www.google.com/maps/search/?api=1&query=' +
    encodeURIComponent(
      'Tembikar Resto & Coffee Jl. Raya PLP Curug No.44, Curug Wetan, Kec. Curug, Kabupaten Tangerang, Banten 15810, Indonesia'
    ),
  menuSourceNote: 'Berdasarkan E-Menu Tembikar (Update July 2024)',
  manualBrewNote:
    'Pilihan Manual Brew tersedia di menu terpisah. Silakan tanyakan ketersediaan melalui WhatsApp atau staf di tempat.',
  operatingHours: [
    { day: 'Senin', hours: 'Konfirmasi via WhatsApp', confirmed: false },
    { day: 'Selasa', hours: 'Konfirmasi via WhatsApp', confirmed: false },
    { day: 'Rabu', hours: 'Konfirmasi via WhatsApp', confirmed: false },
    { day: 'Kamis', hours: 'Konfirmasi via WhatsApp', confirmed: false },
    { day: 'Jumat', hours: 'Konfirmasi via WhatsApp', confirmed: false },
    { day: 'Sabtu', hours: 'Konfirmasi via WhatsApp', confirmed: false },
    { day: 'Minggu', hours: '11.00–22.00', confirmed: true },
  ] as OperatingHour[],
  story: {
    eyebrow: 'Cerita di Balik Tembikar',
    heading: 'Pertemuan rasa Nusantara, sajian modern, dan hangatnya seduhan kopi.',
    paragraphs: [
      'Berlokasi di Jl. Raya PLP Curug No.44, Kabupaten Tangerang, Tembikar Resto & Coffee menghadirkan ruang makan dan kedai kopi yang menyatukan ragam hidangan dalam satu meja—mulai dari sajian tradisional seperti Konro Bakar, Sop Iga, Sate Ayam, serta aneka olahan ayam dan bebek dengan pilihan sambal, hingga hidangan Western dan dessert.',
      'Di sisi minuman, bar kopi Tembikar meracik espresso-based klasik, kreasi es kopi susu bernuansa lokal seperti Klepon, Pandan, dan Gula Aren, aneka teh segar, minuman non-coffee, hingga pilihan mocktail. Seluruh menu dan harga pada halaman ini merujuk langsung pada E-Menu terbaru Tembikar.',
    ],
  },
  logo: {
    color: '/images/brand/tembikar-logo.webp',
    transparent: '/images/brand/tembikar-logo-transparent.webp',
    light: '/images/brand/tembikar-logo-light.webp',
  },
} as const;

export function buildWhatsAppUrl(message: string): string {
  return `https://wa.me/${RESTAURANT_CONFIG.whatsappNumber}?text=${encodeURIComponent(
    message
  )}`;
}

export function formatRupiah(amount: number): string {
  return 'Rp' + amount.toLocaleString('id-ID');
}
