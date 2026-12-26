export type GalleryCategory = 'Makanan' | 'Minuman';

export interface GalleryItem {
  id: string;
  src: string;
  alt: string;
  caption: string;
  category: GalleryCategory;
  aspect: 'portrait' | 'landscape' | 'square';
}

/**
 * Seluruh foto galeri merupakan foto asli yang diekstrak langsung dari PDF E-Menu Tembikar.
 * Kategori Interior & Suasana disembunyikan karena belum ada foto asli yang dilampirkan.
 * Halaman 9 & 11 tidak ditampilkan secara utuh agar tidak memunculkan item berlabel DISCONTINUE.
 */
export const GALLERY_ITEMS: GalleryItem[] = [
  {
    id: 'konro-sate',
    src: '/images/gallery/gal-konro-sate.webp',
    alt: 'Sajian Konro Bakar, Sop Iga, dan Sate Ayam Tembikar Resto & Coffee',
    caption: 'Konro Bakar, Sop Iga & Sate Ayam',
    category: 'Makanan',
    aspect: 'portrait',
  },
  {
    id: 'kopi-susu',
    src: '/images/gallery/gal-kopi-susu.webp',
    alt: 'Es Kopi Susu Klepon, Pandan, Gula Aren, dan Moccacino Tembikar',
    caption: 'Es Kopi Susu Klepon, Pandan, Gula Aren & Moccacino',
    category: 'Minuman',
    aspect: 'portrait',
  },
  {
    id: 'bebek',
    src: '/images/gallery/gal-bebek.webp',
    alt: 'Bebek Bakar, Bebek Sambal Tembikar, Bebek Sambal Bali, dan Bebek Bumbu Hitam',
    caption: 'Ragam Olahan Bebek Ala Carte',
    category: 'Makanan',
    aspect: 'square',
  },
  {
    id: 'espresso-bar',
    src: '/images/gallery/gal-espresso-bar.webp',
    alt: 'Cappucino, Flavored Cafe Latte, Long Black, dan Cafe Latte Tembikar',
    caption: 'Cappucino, Cafe Latte & Long Black',
    category: 'Minuman',
    aspect: 'portrait',
  },
  {
    id: 'tahu',
    src: '/images/gallery/gal-tahu.webp',
    alt: 'Tahu Cabe Garam, Tahu Telor, dan Tahu Pong Gejrot Tembikar',
    caption: 'Tahu Cabe Garam, Tahu Telor & Tahu Pong Gejrot',
    category: 'Makanan',
    aspect: 'square',
  },
  {
    id: 'mocktail',
    src: '/images/gallery/gal-mocktail.webp',
    alt: 'Minuman Pink Sunset dan Blue Summer Tembikar Resto & Coffee',
    caption: 'Pink Sunset & Blue Summer',
    category: 'Minuman',
    aspect: 'landscape',
  },
  {
    id: 'western',
    src: '/images/gallery/gal-western.webp',
    alt: 'Chicken Cordon Bleu, Crispy Chicken Steak, dan aneka Spaghetti Tembikar',
    caption: 'Chicken Cordon Bleu, Steak & Spaghetti',
    category: 'Makanan',
    aspect: 'portrait',
  },
  {
    id: 'dessert',
    src: '/images/gallery/gal-dessert.webp',
    alt: 'Pancake A la Mode dan Waffle A la Mode Tembikar',
    caption: 'Pancake & Waffle A la Mode',
    category: 'Makanan',
    aspect: 'square',
  },
  {
    id: 'non-coffee',
    src: '/images/gallery/gal-non-coffee.webp',
    alt: 'Strawberry Latte, Choco Banana, Dark Choco Latte, dan Matcha Latte',
    caption: 'Strawberry, Choco Banana, Dark Choco & Matcha Latte',
    category: 'Minuman',
    aspect: 'portrait',
  },
  {
    id: 'nasgor',
    src: '/images/gallery/gal-nasgor.webp',
    alt: 'Nasi Goreng Tembikar, Tumis Tauge, dan Tumis Kangkung',
    caption: 'Nasi Goreng Tembikar, Tumis Tauge & Kangkung',
    category: 'Makanan',
    aspect: 'square',
  },
  {
    id: 'teh-thai',
    src: '/images/gallery/gal-teh-thai.webp',
    alt: 'Teh Manis/Tawar, Ice Pandan Tea, Ice Thai Green Tea, dan Ice Thai Tea',
    caption: 'Teh Manis/Tawar, Pandan & Thai Tea Series',
    category: 'Minuman',
    aspect: 'portrait',
  },
  {
    id: 'coffee-craft',
    src: '/images/gallery/gal-coffee-craft.webp',
    alt: 'Affogato, Double Shaken Espresso, Espresso, dan Piccolo',
    caption: 'Affogato, Double Shaken Espresso, Espresso & Piccolo',
    category: 'Minuman',
    aspect: 'landscape',
  },
  {
    id: 'paket-bebek',
    src: '/images/gallery/gal-paket-bebek.webp',
    alt: 'Paket Bebek Hitam, Bakar, Tembikar, dan Bali lengkap dengan nasi',
    caption: 'Koleksi Paket Bebek',
    category: 'Makanan',
    aspect: 'portrait',
  },
  {
    id: 'sayur',
    src: '/images/gallery/gal-sayur.webp',
    alt: 'Pecel, Terong Raos, dan Sayur Asem Tembikar',
    caption: 'Pecel, Terong Raos & Sayur Asem',
    category: 'Makanan',
    aspect: 'square',
  },
  {
    id: 'snacks-1',
    src: '/images/gallery/gal-snacks-1.webp',
    alt: 'Bakwan Jagung, Tempe Mendoan, French Fries Pom Pom, dan Original',
    caption: 'Bakwan Jagung, Tempe Mendoan & French Fries',
    category: 'Makanan',
    aspect: 'square',
  },
  {
    id: 'snacks-2',
    src: '/images/gallery/gal-snacks-2.webp',
    alt: 'Pisang Goreng ala Tembikar dan Cireng Sambal Rujak',
    caption: 'Pisang Goreng ala Tembikar & Cireng Sambal Rujak',
    category: 'Makanan',
    aspect: 'landscape',
  },
  {
    id: 'tea-fresh',
    src: '/images/gallery/gal-tea-fresh.webp',
    alt: 'Lemon Tea, Ice Yoghurt Tea, Ice Lychee Tea, dan Ice Peach Tea',
    caption: 'Lemon, Yoghurt, Lychee & Peach Tea',
    category: 'Minuman',
    aspect: 'square',
  },
];

export function getGalleryCategories(): GalleryCategory[] {
  const present = new Set<GalleryCategory>();
  for (const item of GALLERY_ITEMS) present.add(item.category);
  return Array.from(present);
}
