import { useMemo, useState } from 'react';
import { motion } from 'framer-motion';
import { Check, Plus, Search, UtensilsCrossed, Coffee, X } from 'lucide-react';
import {
  getNonEmptyCategories,
  MENU_ITEMS,
  MenuCategoryId,
  MenuGroup,
  MenuItem,
} from '../data/menu';
import { formatRupiah, RESTAURANT_CONFIG } from '../config/restaurant';

interface MenuSectionProps {
  onQuickAdd: (item: MenuItem) => void;
  onSelectItem: (item: MenuItem) => void;
  getItemQuantityInCart: (itemId: string) => number;
}

function getPriceLabel(item: MenuItem): string {
  if (item.variants && item.variants.length > 1) {
    const prices = item.variants.map((v) => v.price);
    const min = Math.min(...prices);
    const max = Math.max(...prices);
    return min === max
      ? formatRupiah(min)
      : `${formatRupiah(min)} – ${formatRupiah(max)}`;
  }
  return formatRupiah(item.price);
}

function hasCustomizations(item: MenuItem): boolean {
  return Boolean(
    (item.variants && item.variants.length > 0) ||
      (item.optionGroups && item.optionGroups.length > 0)
  );
}

interface MenuCardImageProps {
  item: MenuItem;
}

function MenuCardImage({ item }: MenuCardImageProps) {
  const [failed, setFailed] = useState(false);

  if (!item.image || failed) {
    return (
      <div className="flex aspect-[4/3] w-full flex-col items-center justify-center bg-[#F5EDE0] px-6 text-center">
        <div className="flex h-12 w-12 items-center justify-center rounded-full border border-[#2B1B12]/12 bg-[#FFFDF9]">
          {item.group === 'beverages' ? (
            <Coffee className="h-5 w-5 text-[#6B5344]" aria-hidden="true" />
          ) : (
            <UtensilsCrossed className="h-5 w-5 text-[#6B5344]" aria-hidden="true" />
          )}
        </div>
        <span className="mt-3 font-serif text-lg font-medium text-[#2B1B12]/80">
          {RESTAURANT_CONFIG.shortName}
        </span>
        <span className="mt-0.5 text-[11px] text-[#6B5344]">
          Foto belum tersedia di E-Menu
        </span>
      </div>
    );
  }

  return (
    <div className="aspect-[4/3] w-full overflow-hidden bg-[#EDE4D5]">
      <img
        src={item.image}
        alt={item.name}
        loading="lazy"
        decoding="async"
        onError={() => setFailed(true)}
        className="h-full w-full object-cover object-center transition-transform duration-500 ease-out group-hover:scale-[1.04]"
      />
    </div>
  );
}

export function MenuSection({
  onQuickAdd,
  onSelectItem,
  getItemQuantityInCart,
}: MenuSectionProps) {
  const categories = useMemo(() => getNonEmptyCategories(), []);
  const [activeGroup, setActiveGroup] = useState<'all' | MenuGroup>('all');
  const [activeCategory, setActiveCategory] = useState<'all' | MenuCategoryId>('all');
  const [searchQuery, setSearchQuery] = useState('');
  const [justAddedId, setJustAddedId] = useState<string | null>(null);

  const visibleCategories = useMemo(() => {
    if (activeGroup === 'all') return categories;
    return categories.filter((c) => {
      if (c.id === 'Others') {
        return MENU_ITEMS.some((i) => i.category === 'Others' && i.group === activeGroup);
      }
      return c.group === activeGroup;
    });
  }, [activeGroup, categories]);

  const filteredItems = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    return MENU_ITEMS.filter((item) => {
      if (activeGroup !== 'all' && item.group !== activeGroup) return false;
      if (activeCategory !== 'all' && item.category !== activeCategory) return false;
      if (!q) return true;
      return (
        item.name.toLowerCase().includes(q) ||
        item.category.toLowerCase().includes(q) ||
        (item.note && item.note.toLowerCase().includes(q)) ||
        (item.optionGroups &&
          item.optionGroups.some((g) =>
            g.options.some((o) => o.label.toLowerCase().includes(q))
          ))
      );
    });
  }, [activeCategory, activeGroup, searchQuery]);

  const groupedSections = useMemo(() => {
    const map = new Map<MenuCategoryId, MenuItem[]>();
    for (const item of filteredItems) {
      const list = map.get(item.category) ?? [];
      list.push(item);
      map.set(item.category, list);
    }
    return categories
      .filter((c) => map.has(c.id))
      .map((c) => ({ category: c, items: map.get(c.id)! }));
  }, [categories, filteredItems]);

  const handleGroupChange = (group: 'all' | MenuGroup) => {
    setActiveGroup(group);
    setActiveCategory('all');
  };

  const handlePrimaryAction = (item: MenuItem) => {
    if (hasCustomizations(item)) {
      onSelectItem(item);
      return;
    }
    onQuickAdd(item);
    setJustAddedId(item.id);
    window.setTimeout(() => {
      setJustAddedId((curr) => (curr === item.id ? null : curr));
    }, 1200);
  };

  const resetFilters = () => {
    setSearchQuery('');
    setActiveGroup('all');
    setActiveCategory('all');
  };

  return (
    <section
      id="menu"
      className="bg-[#FFFDF9] py-20 sm:py-28"
      aria-labelledby="menu-heading"
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        {/* Section header */}
        <div className="flex flex-col gap-6 border-b border-[#2B1B12]/12 pb-8 md:flex-row md:items-end md:justify-between">
          <div>
            <p className="text-xs font-medium tracking-[0.14em] text-[#B8934A] uppercase">
              Menu Digital
            </p>
            <h2
              id="menu-heading"
              className="mt-3 font-serif text-[clamp(2.25rem,4.5vw,3.5rem)] font-medium leading-[1.06] tracking-tight text-[#2B1B12]"
            >
              Pilihan Hidangan &amp; Kopi
            </h2>
            <p className="mt-2.5 text-sm text-[#6B5344]">
              {RESTAURANT_CONFIG.menuSourceNote}. Ketuk menu untuk melihat detail atau menambah catatan pesanan.
            </p>
          </div>

          {/* Search input */}
          <div className="relative w-full md:w-72">
            <Search
              className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-[#6B5344]"
              aria-hidden="true"
            />
            <input
              type="search"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="Cari menu, sambal, kopi..."
              aria-label="Cari menu Tembikar"
              className="min-h-[44px] w-full rounded-sm border border-[#2B1B12]/20 bg-[#FFFDF9] pl-10 pr-10 text-sm text-[#2B1B12] placeholder:text-[#6B5344]/70 transition-colors focus:border-[#B8934A] focus:outline-none"
            />
            {searchQuery && (
              <button
                type="button"
                onClick={() => setSearchQuery('')}
                aria-label="Hapus pencarian"
                className="absolute right-1 top-1/2 inline-flex h-9 w-9 -translate-y-1/2 items-center justify-center rounded-sm text-[#6B5344] hover:text-[#2B1B12] cursor-pointer"
              >
                <X className="h-4 w-4" aria-hidden="true" />
              </button>
            )}
          </div>
        </div>
      </div>

      {/* Sticky category & group filter bar (sits tightly beneath navbar) */}
      <div className="sticky top-16 z-30 border-b border-[#2B1B12]/10 bg-[#FFFDF9]/95 backdrop-blur-md lg:top-20">
        <div className="mx-auto max-w-6xl px-4 py-2.5 sm:px-6 lg:px-8">
          <div className="flex items-center gap-3 overflow-x-auto no-scrollbar">
            {/* Group segmented tabs */}
            <div
              role="tablist"
              aria-label="Filter jenis menu"
              className="flex shrink-0 items-center rounded-sm bg-[#F5EDE0] p-0.5"
            >
              {(
                [
                  { id: 'all', label: 'Semua' },
                  { id: 'food', label: 'Food' },
                  { id: 'beverages', label: 'Beverages' },
                ] as const
              ).map((tab) => {
                const active = activeGroup === tab.id;
                return (
                  <button
                    key={tab.id}
                    type="button"
                    role="tab"
                    aria-selected={active}
                    onClick={() => handleGroupChange(tab.id)}
                    className={`min-h-[36px] rounded-[2px] px-3 text-xs font-medium whitespace-nowrap transition-colors cursor-pointer sm:px-3.5 ${
                      active
                        ? 'bg-[#2B1B12] text-[#FFFDF9]'
                        : 'text-[#432B1E] hover:text-[#2B1B12]'
                    }`}
                  >
                    {tab.label}
                  </button>
                );
              })}
            </div>

            <span className="h-5 w-[1px] shrink-0 bg-[#2B1B12]/15" aria-hidden="true" />

            {/* Category filter strip */}
            <div className="flex items-center gap-1.5" role="group" aria-label="Filter kategori menu">
              <button
                type="button"
                onClick={() => setActiveCategory('all')}
                className={`min-h-[36px] shrink-0 rounded-sm px-3 text-xs font-medium whitespace-nowrap transition-colors cursor-pointer ${
                  activeCategory === 'all'
                    ? 'border border-[#2B1B12] bg-[#FFFDF9] text-[#2B1B12]'
                    : 'border border-transparent text-[#6B5344] hover:border-[#2B1B12]/15 hover:text-[#2B1B12]'
                }`}
              >
                Semua Kategori
              </button>
              {visibleCategories.map((cat) => {
                const active = activeCategory === cat.id;
                return (
                  <button
                    key={cat.id}
                    type="button"
                    onClick={() => setActiveCategory(cat.id)}
                    className={`min-h-[36px] shrink-0 rounded-sm px-3 text-xs font-medium whitespace-nowrap transition-colors cursor-pointer ${
                      active
                        ? 'border border-[#2B1B12] bg-[#FFFDF9] text-[#2B1B12]'
                        : 'border border-transparent text-[#6B5344] hover:border-[#2B1B12]/15 hover:text-[#2B1B12]'
                    }`}
                  >
                    {cat.label}
                  </button>
                );
              })}
            </div>
          </div>
        </div>
      </div>

      {/* Menu grid */}
      <div className="mx-auto mt-12 max-w-6xl px-4 sm:px-6 lg:px-8">
        {groupedSections.length === 0 ? (
          <div className="border border-[#2B1B12]/12 bg-[#FAF5EC] px-6 py-16 text-center">
            <p className="font-serif text-2xl font-medium text-[#2B1B12]">
              Menu tidak ditemukan
            </p>
            <p className="mt-2 text-sm text-[#6B5344]">
              Tidak ada hidangan yang cocok dengan &ldquo;{searchQuery}&rdquo; pada filter yang dipilih.
            </p>
            <button
              type="button"
              onClick={resetFilters}
              className="mt-6 inline-flex min-h-[44px] items-center justify-center rounded-sm bg-[#2B1B12] px-6 text-sm font-medium text-[#FFFDF9] transition-colors hover:bg-[#432B1E] cursor-pointer"
            >
              Tampilkan Semua Menu
            </button>
          </div>
        ) : (
          <div className="space-y-16">
            {groupedSections.map(({ category, items }) => (
              <div key={category.id} className="scroll-mt-36">
                <div className="mb-7 flex flex-wrap items-baseline justify-between gap-2 border-b border-[#2B1B12]/12 pb-3">
                  <div className="flex items-baseline gap-3">
                    <h3 className="font-serif text-3xl font-medium text-[#2B1B12]">
                      {category.label}
                    </h3>
                    <span className="text-xs text-[#6B5344] tabular-nums">
                      {items.length} menu
                    </span>
                  </div>
                  {category.id === 'Coffee' && (
                    <p className="text-xs text-[#6B5344]">
                      {RESTAURANT_CONFIG.manualBrewNote}
                    </p>
                  )}
                </div>

                <div className="grid grid-cols-1 gap-x-6 gap-y-10 sm:grid-cols-2 lg:grid-cols-3">
                  {items.map((item) => {
                    const qtyInCart = getItemQuantityInCart(item.id);
                    const hasOpts = hasCustomizations(item);
                    const isAdded = justAddedId === item.id;
                    const optionSummary = [
                      item.variants ? `${item.variants.map((v) => v.label).join(' / ')}` : null,
                      item.optionGroups
                        ? item.optionGroups
                            .map((g) =>
                              g.options.length <= 2
                                ? g.options.map((o) => o.label).join(' / ')
                                : `${g.options.length} ${g.name.toLowerCase()}`
                            )
                            .join(' · ')
                        : null,
                    ]
                      .filter(Boolean)
                      .join(' · ');

                    return (
                      <motion.article
                        key={item.id}
                        initial={{ opacity: 0, y: 12 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true, margin: '-40px' }}
                        transition={{ duration: 0.35, ease: [0.16, 1, 0.3, 1] }}
                        className="group flex h-full flex-col border border-[#2B1B12]/10 bg-[#FFFDF9] transition-shadow duration-300 hover:shadow-[0_10px_30px_-14px_rgba(43,27,18,0.18)]"
                      >
                        <button
                          type="button"
                          onClick={() => onSelectItem(item)}
                          aria-label={`Lihat detail ${item.name}`}
                          className="relative block w-full overflow-hidden text-left cursor-pointer"
                        >
                          <MenuCardImage item={item} />
                        </button>

                        <div className="flex flex-1 flex-col p-5">
                          <div className="flex items-center gap-2 text-xs text-[#6B5344]">
                            <span>{item.category}</span>
                            {item.isNew && (
                              <>
                                <span aria-hidden="true">·</span>
                                <span className="font-medium text-[#B8934A]">
                                  Menu Baru
                                </span>
                              </>
                            )}
                            {item.note && !item.isNew && (
                              <>
                                <span aria-hidden="true">·</span>
                                <span className="truncate">{item.note}</span>
                              </>
                            )}
                          </div>

                          <button
                            type="button"
                            onClick={() => onSelectItem(item)}
                            className="mt-1.5 text-left cursor-pointer"
                          >
                            <h4 className="font-serif text-[22px] font-semibold leading-snug text-[#2B1B12] transition-colors group-hover:text-[#9F7C38]">
                              {item.name}
                            </h4>
                          </button>

                          {optionSummary && (
                            <p className="mt-1 text-xs text-[#6B5344]">{optionSummary}</p>
                          )}

                          <div className="mt-auto flex items-center justify-between gap-3 pt-5">
                            <div>
                              <p className="text-[15px] font-semibold text-[#2B1B12] tabular-nums">
                                {getPriceLabel(item)}
                              </p>
                              {qtyInCart > 0 && (
                                <p className="mt-0.5 text-[11px] font-medium text-[#9F7C38] tabular-nums">
                                  {qtyInCart} di keranjang
                                </p>
                              )}
                            </div>

                            <button
                              type="button"
                              onClick={() => handlePrimaryAction(item)}
                              aria-label={
                                hasOpts
                                  ? `Pilih varian untuk ${item.name}`
                                  : `Tambah ${item.name} ke keranjang`
                              }
                              className={`inline-flex min-h-[44px] items-center justify-center gap-1.5 rounded-sm px-4 text-xs font-medium whitespace-nowrap transition-colors cursor-pointer ${
                                isAdded
                                  ? 'bg-[#B8934A] text-[#FFFDF9]'
                                  : 'bg-[#2B1B12] text-[#FFFDF9] hover:bg-[#432B1E]'
                              }`}
                            >
                              {isAdded ? (
                                <>
                                  <Check className="h-3.5 w-3.5" aria-hidden="true" />
                                  <span>Ditambah</span>
                                </>
                              ) : hasOpts ? (
                                <>
                                  <Plus className="h-3.5 w-3.5" aria-hidden="true" />
                                  <span>Pilih Varian</span>
                                </>
                              ) : (
                                <>
                                  <Plus className="h-3.5 w-3.5" aria-hidden="true" />
                                  <span>Tambah</span>
                                </>
                              )}
                            </button>
                          </div>
                        </div>
                      </motion.article>
                    );
                  })}
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </section>
  );
}
