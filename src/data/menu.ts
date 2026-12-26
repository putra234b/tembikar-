export type MenuGroup = 'food' | 'beverages';

export type MenuCategoryId =
  | 'Appetizer'
  | 'Main Course'
  | 'Paket Ayam'
  | 'Paket Bebek'
  | 'Western Food'
  | 'Dessert'
  | 'Others'
  | 'Coffee'
  | 'Non Coffee'
  | 'Tea'
  | 'Signature Drinks';

export interface MenuVariant {
  id: string;
  label: string;
  price: number;
}

export interface MenuVariantGroup {
  name: string;
  options: { id: string; label: string }[];
}

export interface MenuItem {
  id: string;
  name: string;
  group: MenuGroup;
  category: MenuCategoryId;
  /** Harga dasar dalam Rupiah (digunakan bila item tidak memiliki varian harga berbeda). */
  price: number;
  /** Path gambar WebP lokal yang diekstrak dari PDF E-Menu. Null bila PDF tidak memuat foto. */
  image: string | null;
  /** Tanda menu baru pada halaman 1 PDF ("NEW ONLY RP.33.000,-"). */
  isNew?: boolean;
  /** Catatan singkat faktual (misal varian atau catatan PDF). Tidak mengarang komposisi. */
  note?: string;
  /** Pilihan varian dengan harga masing-masing (contoh: Glass / Pitcher). */
  variants?: MenuVariant[];
  /** Pilihan tambahan tanpa perubahan harga (contoh: Hot / Ice, pilihan saus, pilihan rasa). */
  optionGroups?: MenuVariantGroup[];
  /** Halaman sumber pada PDF E-Menu untuk audit klien. */
  pdfPage: number;
}

export interface CategoryMeta {
  id: MenuCategoryId;
  label: string;
  group: MenuGroup;
}

export const MENU_CATEGORIES: CategoryMeta[] = [
  // Food
  { id: 'Appetizer', label: 'Appetizer', group: 'food' },
  { id: 'Main Course', label: 'Main Course', group: 'food' },
  { id: 'Paket Ayam', label: 'Paket Ayam', group: 'food' },
  { id: 'Paket Bebek', label: 'Paket Bebek', group: 'food' },
  { id: 'Western Food', label: 'Western Food', group: 'food' },
  { id: 'Dessert', label: 'Dessert', group: 'food' },
  { id: 'Others', label: 'Others', group: 'food' },
  // Beverages
  { id: 'Coffee', label: 'Coffee', group: 'beverages' },
  { id: 'Non Coffee', label: 'Non Coffee', group: 'beverages' },
  { id: 'Tea', label: 'Tea', group: 'beverages' },
  { id: 'Signature Drinks', label: 'Signature Drinks', group: 'beverages' },
];

const HOT_ICE_GROUP: MenuVariantGroup = {
  name: 'Suhu',
  options: [
    { id: 'hot', label: 'Hot' },
    { id: 'ice', label: 'Ice' },
  ],
};

/**
 * Seluruh data menu disalin dari E-MENU Terbaru (Update July 2024).
 * Item berlabel DISCONTINUE TIDAK dimasukkan:
 * - Ayam Garo Belanga (Rp33.000, hal. 9)
 * - Paket Ayam Garo (Rp43.000, hal. 11)
 * Catatan hal. 17: "Manual Brew Tersedia di menu terpisah".
 */
export const MENU_ITEMS: MenuItem[] = [
  // =========================================================================
  // FOOD — APPETIZER (Halaman 3, 6, 7)
  // =========================================================================
  {
    id: 'tahu-cabe-garam',
    name: 'Tahu Cabe Garam',
    group: 'food',
    category: 'Appetizer',
    price: 25000,
    image: '/images/menu/tahu-cabe-garam.webp',
    pdfPage: 3,
  },
  {
    id: 'tahu-telor',
    name: 'Tahu Telor',
    group: 'food',
    category: 'Appetizer',
    price: 27000,
    image: '/images/menu/tahu-telor.webp',
    pdfPage: 3,
  },
  {
    id: 'tahu-pong-gejrot',
    name: 'Tahu Pong Gejrot',
    group: 'food',
    category: 'Appetizer',
    price: 25000,
    image: '/images/menu/tahu-pong-gejrot.webp',
    pdfPage: 3,
  },
  {
    id: 'bakwan-jagung',
    name: 'Bakwan Jagung',
    group: 'food',
    category: 'Appetizer',
    price: 25000,
    image: '/images/menu/bakwan-jagung.webp',
    pdfPage: 6,
  },
  {
    id: 'tempe-mendoan',
    name: 'Tempe Mendoan',
    group: 'food',
    category: 'Appetizer',
    price: 20000,
    image: '/images/menu/tempe-mendoan.webp',
    pdfPage: 6,
  },
  {
    id: 'french-fries-pom-pom',
    name: 'French Fries Pom Pom',
    group: 'food',
    category: 'Appetizer',
    price: 23000,
    image: '/images/menu/french-fries-pom-pom.webp',
    note: 'Harga merujuk badge 23 di hal. 6 PDF (mohon konfirmasi bila berbeda).',
    pdfPage: 6,
  },
  {
    id: 'french-fries-original',
    name: 'French Fries Original',
    group: 'food',
    category: 'Appetizer',
    price: 23000,
    image: '/images/menu/french-fries-original.webp',
    pdfPage: 6,
  },
  {
    id: 'pisang-goreng-tembikar',
    name: 'Pisang Goreng ala Tembikar',
    group: 'food',
    category: 'Appetizer',
    price: 20000,
    image: '/images/menu/pisang-goreng-tembikar.webp',
    pdfPage: 7,
  },
  {
    id: 'cireng-sambal-rujak',
    name: 'Cireng Sambal Rujak',
    group: 'food',
    category: 'Appetizer',
    price: 23000,
    image: '/images/menu/cireng-sambal-rujak.webp',
    pdfPage: 7,
  },

  // =========================================================================
  // FOOD — MAIN COURSE (Halaman 1, 4, 5, 8, 9, 10)
  // =========================================================================
  // Promo Baru Halaman 1
  {
    id: 'ayam-cabe-garam-bowl',
    name: 'Ayam Cabe Garam',
    group: 'food',
    category: 'Main Course',
    price: 33000,
    image: '/images/menu/ayam-cabe-garam-bowl.webp',
    isNew: true,
    note: 'Menu promo halaman 1 PDF.',
    pdfPage: 1,
  },
  {
    id: 'ayam-sambal-mentega-bowl',
    name: 'Ayam Sambal Mentega',
    group: 'food',
    category: 'Main Course',
    price: 33000,
    image: '/images/menu/ayam-sambal-mentega-bowl.webp',
    isNew: true,
    note: 'Menu promo halaman 1 PDF.',
    pdfPage: 1,
  },
  {
    id: 'ayam-sambal-matah-bowl',
    name: 'Ayam Sambal Matah',
    group: 'food',
    category: 'Main Course',
    price: 33000,
    image: '/images/menu/ayam-sambal-matah-bowl.webp',
    isNew: true,
    note: 'Menu promo halaman 1 PDF.',
    pdfPage: 1,
  },
  {
    id: 'ayam-saus-lemon-bowl',
    name: 'Ayam Saus Lemon',
    group: 'food',
    category: 'Main Course',
    price: 33000,
    image: '/images/menu/ayam-saus-lemon-bowl.webp',
    isNew: true,
    note: 'Menu promo halaman 1 PDF.',
    pdfPage: 1,
  },
  // Halaman 4
  {
    id: 'konro-bakar',
    name: 'Konro Bakar',
    group: 'food',
    category: 'Main Course',
    price: 80000,
    image: '/images/menu/konro-bakar.webp',
    pdfPage: 4,
  },
  {
    id: 'sop-iga',
    name: 'Sop Iga',
    group: 'food',
    category: 'Main Course',
    price: 58000,
    image: '/images/menu/sop-iga.webp',
    pdfPage: 4,
  },
  {
    id: 'sate-ayam',
    name: 'Sate Ayam',
    group: 'food',
    category: 'Main Course',
    price: 29000,
    image: '/images/menu/sate-ayam.webp',
    pdfPage: 4,
  },
  // Halaman 5
  {
    id: 'pecel',
    name: 'Pecel',
    group: 'food',
    category: 'Main Course',
    price: 23000,
    image: '/images/menu/pecel.webp',
    pdfPage: 5,
  },
  {
    id: 'terong-raos',
    name: 'Terong Raos',
    group: 'food',
    category: 'Main Course',
    price: 25000,
    image: '/images/menu/terong-raos.webp',
    pdfPage: 5,
  },
  {
    id: 'sayur-asem',
    name: 'Sayur Asem',
    group: 'food',
    category: 'Main Course',
    price: 15000,
    image: '/images/menu/sayur-asem.webp',
    pdfPage: 5,
  },
  // Halaman 8
  {
    id: 'nasi-goreng-tembikar',
    name: 'Nasi Goreng Tembikar',
    group: 'food',
    category: 'Main Course',
    price: 35000,
    image: '/images/menu/nasi-goreng-tembikar.webp',
    pdfPage: 8,
  },
  {
    id: 'tumis-kangkung',
    name: 'Tumis Kangkung',
    group: 'food',
    category: 'Main Course',
    price: 22000,
    image: '/images/menu/tumis-kangkung.webp',
    pdfPage: 8,
  },
  {
    id: 'tumis-tauge',
    name: 'Tumis Tauge',
    group: 'food',
    category: 'Main Course',
    price: 22000,
    image: '/images/menu/tumis-tauge.webp',
    pdfPage: 8,
  },
  // Halaman 9 — Ayam Ala Carte (Ayam Garo Belanga DISCONTINUE disembunyikan)
  {
    id: 'ayam-bakar',
    name: 'Ayam Bakar',
    group: 'food',
    category: 'Main Course',
    price: 28000,
    image: '/images/menu/ayam-bakar.webp',
    note: 'Ala carte',
    pdfPage: 9,
  },
  {
    id: 'ayam-pecak',
    name: 'Ayam Pecak',
    group: 'food',
    category: 'Main Course',
    price: 28000,
    image: '/images/menu/ayam-pecak.webp',
    note: 'Ala carte',
    pdfPage: 9,
  },
  {
    id: 'ayam-sambal-ijo',
    name: 'Ayam Sambal Ijo',
    group: 'food',
    category: 'Main Course',
    price: 28000,
    image: '/images/menu/ayam-sambal-ijo.webp',
    note: 'Ala carte',
    pdfPage: 9,
  },
  {
    id: 'ayam-sambal-tembikar',
    name: 'Ayam Sambal Tembikar',
    group: 'food',
    category: 'Main Course',
    price: 28000,
    image: '/images/menu/ayam-sambal-tembikar.webp',
    note: 'Ala carte',
    pdfPage: 9,
  },
  {
    id: 'ayam-bumbu-hitam',
    name: 'Ayam Bumbu Hitam',
    group: 'food',
    category: 'Main Course',
    price: 33000,
    image: '/images/menu/ayam-bumbu-hitam.webp',
    note: 'Ala carte',
    pdfPage: 9,
  },
  // Halaman 10 — Bebek Ala Carte
  {
    id: 'bebek-bakar',
    name: 'Bebek Bakar',
    group: 'food',
    category: 'Main Course',
    price: 43000,
    image: '/images/menu/bebek-bakar.webp',
    note: 'Ala carte',
    pdfPage: 10,
  },
  {
    id: 'bebek-sambal-tembikar',
    name: 'Bebek Sambal Tembikar',
    group: 'food',
    category: 'Main Course',
    price: 43000,
    image: '/images/menu/bebek-sambal-tembikar.webp',
    note: 'Ala carte',
    pdfPage: 10,
  },
  {
    id: 'bebek-sambal-bali',
    name: 'Bebek Sambal Bali',
    group: 'food',
    category: 'Main Course',
    price: 46000,
    image: '/images/menu/bebek-sambal-bali.webp',
    note: 'Ala carte',
    pdfPage: 10,
  },
  {
    id: 'bebek-bumbu-hitam',
    name: 'Bebek Bumbu Hitam',
    group: 'food',
    category: 'Main Course',
    price: 46000,
    image: '/images/menu/bebek-bumbu-hitam.webp',
    note: 'Ala carte',
    pdfPage: 10,
  },

  // =========================================================================
  // FOOD — PAKET AYAM (Halaman 11 — Paket Ayam Garo DISCONTINUE disembunyikan)
  // =========================================================================
  {
    id: 'paket-ayam-bakar',
    name: 'Paket Ayam Bakar',
    group: 'food',
    category: 'Paket Ayam',
    price: 40000,
    image: '/images/menu/paket-ayam-bakar.webp',
    pdfPage: 11,
  },
  {
    id: 'paket-ayam-ijo',
    name: 'Paket Ayam Ijo',
    group: 'food',
    category: 'Paket Ayam',
    price: 40000,
    image: '/images/menu/paket-ayam-ijo.webp',
    pdfPage: 11,
  },
  {
    id: 'paket-ayam-hitam',
    name: 'Paket Ayam Hitam',
    group: 'food',
    category: 'Paket Ayam',
    price: 43000,
    image: '/images/menu/paket-ayam-hitam.webp',
    pdfPage: 11,
  },
  {
    id: 'paket-ayam-tembikar',
    name: 'Paket Ayam Tembikar',
    group: 'food',
    category: 'Paket Ayam',
    price: 40000,
    image: '/images/menu/paket-ayam-tembikar.webp',
    pdfPage: 11,
  },
  {
    id: 'paket-ayam-pecak',
    name: 'Paket Ayam Pecak',
    group: 'food',
    category: 'Paket Ayam',
    price: 40000,
    image: '/images/menu/paket-ayam-pecak.webp',
    pdfPage: 11,
  },

  // =========================================================================
  // FOOD — PAKET BEBEK (Halaman 12)
  // =========================================================================
  {
    id: 'paket-bebek-hitam',
    name: 'Paket Bebek Hitam',
    group: 'food',
    category: 'Paket Bebek',
    price: 56000,
    image: '/images/menu/paket-bebek-hitam.webp',
    pdfPage: 12,
  },
  {
    id: 'paket-bebek-bakar',
    name: 'Paket Bebek Bakar',
    group: 'food',
    category: 'Paket Bebek',
    price: 53000,
    image: '/images/menu/paket-bebek-bakar.webp',
    pdfPage: 12,
  },
  {
    id: 'paket-bebek-tembikar',
    name: 'Paket Bebek Tembikar',
    group: 'food',
    category: 'Paket Bebek',
    price: 53000,
    image: '/images/menu/paket-bebek-tembikar.webp',
    pdfPage: 12,
  },
  {
    id: 'paket-bebek-bali',
    name: 'Paket Bebek Bali',
    group: 'food',
    category: 'Paket Bebek',
    price: 56000,
    image: '/images/menu/paket-bebek-bali.webp',
    pdfPage: 12,
  },

  // =========================================================================
  // FOOD — WESTERN FOOD (Halaman 13)
  // =========================================================================
  {
    id: 'chicken-cordon-bleu',
    name: 'Chicken Cordon Bleu',
    group: 'food',
    category: 'Western Food',
    price: 39000,
    image: '/images/menu/chicken-cordon-bleu.webp',
    pdfPage: 13,
  },
  {
    id: 'crispy-chicken-steak',
    name: 'Crispy Chicken Steak',
    group: 'food',
    category: 'Western Food',
    price: 38000,
    image: '/images/menu/crispy-chicken-steak.webp',
    optionGroups: [
      {
        name: 'Pilihan Saus',
        options: [
          { id: 'brown-sauce', label: 'Brown Sauce' },
          { id: 'mushroom-sauce', label: 'Mushroom Sauce' },
        ],
      },
    ],
    pdfPage: 13,
  },
  {
    id: 'spaghetti-carbonara',
    name: 'Spaghetti Carbonara',
    group: 'food',
    category: 'Western Food',
    price: 33000,
    image: '/images/menu/spaghetti-carbonara.webp',
    pdfPage: 13,
  },
  {
    id: 'spaghetti-aglio-e-olio',
    name: 'Spaghetti Aglio e Olio',
    group: 'food',
    category: 'Western Food',
    price: 33000,
    image: '/images/menu/spaghetti-aglio-e-olio.webp',
    pdfPage: 13,
  },
  {
    id: 'spaghetti-bolognese',
    name: 'Spaghetti Bolognese',
    group: 'food',
    category: 'Western Food',
    price: 35000,
    image: '/images/menu/spaghetti-bolognese.webp',
    pdfPage: 13,
  },

  // =========================================================================
  // FOOD — DESSERT (Halaman 14)
  // =========================================================================
  {
    id: 'pancake-a-la-mode',
    name: 'Pancake A la Mode',
    group: 'food',
    category: 'Dessert',
    price: 32000,
    image: '/images/menu/pancake-a-la-mode.webp',
    pdfPage: 14,
  },
  {
    id: 'waffle-a-la-mode',
    name: 'Waffle A la Mode',
    group: 'food',
    category: 'Dessert',
    price: 35000,
    image: '/images/menu/waffle-a-la-mode.webp',
    pdfPage: 14,
  },

  // =========================================================================
  // OTHERS — FOOD & DRINK ADD-ONS (Halaman 15 & 24, tanpa foto pada PDF)
  // =========================================================================
  {
    id: 'nasi-putih',
    name: 'Nasi Putih',
    group: 'food',
    category: 'Others',
    price: 6000,
    image: null,
    note: 'Others – Food',
    pdfPage: 15,
  },
  {
    id: 'add-ons-egg',
    name: 'Add Ons - Egg',
    group: 'food',
    category: 'Others',
    price: 6000,
    image: null,
    note: 'Others – Food',
    pdfPage: 15,
  },
  {
    id: 'add-ons-extra-sambal',
    name: 'Add Ons - Extra Sambal',
    group: 'food',
    category: 'Others',
    price: 6000,
    image: null,
    note: 'Others – Food',
    pdfPage: 15,
  },
  {
    id: 'add-ons-crispy-chicken',
    name: 'Add Ons - Crispy Chicken',
    group: 'food',
    category: 'Others',
    price: 20000,
    image: null,
    note: 'Others – Food',
    pdfPage: 15,
  },
  {
    id: 'mineral-water-cleo',
    name: 'Mineral Water - Cleo Glass 330 ml',
    group: 'beverages',
    category: 'Others',
    price: 20000,
    image: null,
    note: 'Others – Drink',
    pdfPage: 24,
  },
  {
    id: 'add-ons-extra-shot-espresso',
    name: 'Add Ons - Extra Shot Espresso',
    group: 'beverages',
    category: 'Others',
    price: 9000,
    image: null,
    note: 'Others – Drink',
    pdfPage: 24,
  },
  {
    id: 'add-ons-ice-cream',
    name: 'Add Ons - Ice Cream',
    group: 'beverages',
    category: 'Others',
    price: 10000,
    image: null,
    note: 'Others – Drink',
    pdfPage: 24,
  },

  // =========================================================================
  // BEVERAGES — COFFEE (Halaman 17, 18, 19)
  // =========================================================================
  {
    id: 'cappucino',
    name: 'Cappucino',
    group: 'beverages',
    category: 'Coffee',
    price: 29000,
    image: '/images/menu/cappucino.webp',
    optionGroups: [HOT_ICE_GROUP],
    pdfPage: 17,
  },
  {
    id: 'flavored-cafe-latte',
    name: 'Flavored Cafe Latte',
    group: 'beverages',
    category: 'Coffee',
    price: 32000,
    image: '/images/menu/flavored-cafe-latte.webp',
    optionGroups: [
      HOT_ICE_GROUP,
      {
        name: 'Pilihan Rasa',
        options: [
          { id: 'banana', label: 'Banana' },
          { id: 'butterscoth', label: 'Butterscoth' },
          { id: 'hazelnut', label: 'Hazelnut' },
          { id: 'rhum-halal', label: 'Rhum (Halal)' },
          { id: 'vanilla', label: 'Vanilla' },
        ],
      },
    ],
    pdfPage: 17,
  },
  {
    id: 'long-black',
    name: 'Long Black',
    group: 'beverages',
    category: 'Coffee',
    price: 23000,
    image: '/images/menu/long-black.webp',
    optionGroups: [HOT_ICE_GROUP],
    pdfPage: 17,
  },
  {
    id: 'cafe-latte',
    name: 'Cafe Latte',
    group: 'beverages',
    category: 'Coffee',
    price: 29000,
    image: '/images/menu/cafe-latte.webp',
    optionGroups: [HOT_ICE_GROUP],
    pdfPage: 17,
  },
  {
    id: 'affogato',
    name: 'Affogato',
    group: 'beverages',
    category: 'Coffee',
    price: 28000,
    image: '/images/menu/affogato.webp',
    pdfPage: 18,
  },
  {
    id: 'double-shaken-espresso',
    name: 'Double Shaken Espresso',
    group: 'beverages',
    category: 'Coffee',
    price: 29000,
    image: '/images/menu/double-shaken-espresso.webp',
    pdfPage: 18,
  },
  {
    id: 'espresso',
    name: 'Espresso',
    group: 'beverages',
    category: 'Coffee',
    price: 20000,
    image: '/images/menu/espresso.webp',
    pdfPage: 18,
  },
  {
    id: 'piccolo',
    name: 'Piccolo',
    group: 'beverages',
    category: 'Coffee',
    price: 29000,
    image: '/images/menu/piccolo.webp',
    pdfPage: 18,
  },
  {
    id: 'moccacino',
    name: 'Moccacino',
    group: 'beverages',
    category: 'Coffee',
    price: 35000,
    image: '/images/menu/moccacino.webp',
    optionGroups: [HOT_ICE_GROUP],
    pdfPage: 19,
  },

  // =========================================================================
  // BEVERAGES — SIGNATURE DRINKS (Halaman 19 & 22)
  // =========================================================================
  {
    id: 'es-kopi-susu-klepon',
    name: 'Es Kopi Susu Klepon',
    group: 'beverages',
    category: 'Signature Drinks',
    price: 31000,
    image: '/images/menu/es-kopi-susu-klepon.webp',
    pdfPage: 19,
  },
  {
    id: 'es-kopi-susu-pandan',
    name: 'Es Kopi Susu Pandan',
    group: 'beverages',
    category: 'Signature Drinks',
    price: 31000,
    image: '/images/menu/es-kopi-susu-pandan.webp',
    pdfPage: 19,
  },
  {
    id: 'es-kopi-susu-gula-aren',
    name: 'Es Kopi Susu Gula Aren',
    group: 'beverages',
    category: 'Signature Drinks',
    price: 30000,
    image: '/images/menu/es-kopi-susu-gula-aren.webp',
    pdfPage: 19,
  },
  {
    id: 'pink-sunset',
    name: 'Pink Sunset',
    group: 'beverages',
    category: 'Signature Drinks',
    price: 23000,
    image: '/images/menu/pink-sunset.webp',
    pdfPage: 22,
  },
  {
    id: 'blue-summer',
    name: 'Blue Summer',
    group: 'beverages',
    category: 'Signature Drinks',
    price: 25000,
    image: '/images/menu/blue-summer.webp',
    pdfPage: 22,
  },

  // =========================================================================
  // BEVERAGES — TEA (Halaman 20 & 21)
  // =========================================================================
  {
    id: 'lemon-tea',
    name: 'Lemon Tea',
    group: 'beverages',
    category: 'Tea',
    price: 25000,
    image: '/images/menu/lemon-tea.webp',
    optionGroups: [HOT_ICE_GROUP],
    pdfPage: 20,
  },
  {
    id: 'ice-yoghurt-tea',
    name: 'Ice Yoghurt Tea',
    group: 'beverages',
    category: 'Tea',
    price: 18000,
    image: '/images/menu/ice-yoghurt-tea.webp',
    pdfPage: 20,
  },
  {
    id: 'ice-lychee-tea',
    name: 'Ice Lychee Tea',
    group: 'beverages',
    category: 'Tea',
    price: 18000,
    image: '/images/menu/ice-lychee-tea.webp',
    pdfPage: 20,
  },
  {
    id: 'ice-peach-tea',
    name: 'Ice Peach Tea',
    group: 'beverages',
    category: 'Tea',
    price: 18000,
    image: '/images/menu/ice-peach-tea.webp',
    pdfPage: 20,
  },
  {
    id: 'teh-manis-tawar',
    name: 'Teh Manis / Tawar',
    group: 'beverages',
    category: 'Tea',
    price: 10000,
    image: '/images/menu/teh-manis-tawar.webp',
    variants: [
      { id: 'glass', label: 'Glass', price: 10000 },
      { id: 'pitcher', label: 'Pitcher', price: 28000 },
    ],
    optionGroups: [
      HOT_ICE_GROUP,
      {
        name: 'Rasa',
        options: [
          { id: 'manis', label: 'Manis' },
          { id: 'tawar', label: 'Tawar' },
        ],
      },
    ],
    pdfPage: 21,
  },
  {
    id: 'ice-pandan-tea',
    name: 'Ice Pandan Tea',
    group: 'beverages',
    category: 'Tea',
    price: 15000,
    image: '/images/menu/ice-pandan-tea.webp',
    pdfPage: 21,
  },
  {
    id: 'ice-thai-green-tea',
    name: 'Ice Thai Green Tea',
    group: 'beverages',
    category: 'Tea',
    price: 30000,
    image: '/images/menu/ice-thai-green-tea.webp',
    pdfPage: 21,
  },
  {
    id: 'ice-thai-tea',
    name: 'Ice Thai Tea',
    group: 'beverages',
    category: 'Tea',
    price: 25000,
    image: '/images/menu/ice-thai-tea.webp',
    pdfPage: 21,
  },

  // =========================================================================
  // BEVERAGES — NON COFFEE (Halaman 23)
  // =========================================================================
  {
    id: 'strawberry-latte',
    name: 'Strawberry Latte',
    group: 'beverages',
    category: 'Non Coffee',
    price: 30000,
    image: '/images/menu/strawberry-latte.webp',
    optionGroups: [HOT_ICE_GROUP],
    pdfPage: 23,
  },
  {
    id: 'choco-banana',
    name: 'Choco Banana',
    group: 'beverages',
    category: 'Non Coffee',
    price: 34000,
    image: '/images/menu/choco-banana.webp',
    optionGroups: [HOT_ICE_GROUP],
    pdfPage: 23,
  },
  {
    id: 'dark-choco-latte',
    name: 'Dark Choco Latte',
    group: 'beverages',
    category: 'Non Coffee',
    price: 30000,
    image: '/images/menu/dark-choco-latte.webp',
    optionGroups: [HOT_ICE_GROUP],
    pdfPage: 23,
  },
  {
    id: 'matcha-latte',
    name: 'Matcha Latte',
    group: 'beverages',
    category: 'Non Coffee',
    price: 30000,
    image: '/images/menu/matcha-latte.webp',
    optionGroups: [HOT_ICE_GROUP],
    pdfPage: 23,
  },
];

export function getMenuItemById(id: string): MenuItem | undefined {
  return MENU_ITEMS.find((item) => item.id === id);
}

export function getNonEmptyCategories(): CategoryMeta[] {
  return MENU_CATEGORIES.filter((cat) =>
    MENU_ITEMS.some((item) => item.category === cat.id)
  );
}
