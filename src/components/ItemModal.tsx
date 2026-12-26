import { useEffect, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { Coffee, Minus, Plus, UtensilsCrossed, X } from 'lucide-react';
import { MenuItem } from '../data/menu';
import { formatRupiah, RESTAURANT_CONFIG } from '../config/restaurant';

interface ItemModalProps {
  item: MenuItem | null;
  onClose: () => void;
  onAdd: (
    item: MenuItem,
    options: {
      variantId?: string;
      selectedOptions?: Record<string, string>;
      quantity: number;
      note: string;
    }
  ) => void;
}

export function ItemModal({ item, onClose, onAdd }: ItemModalProps) {
  const [variantId, setVariantId] = useState<string | undefined>(undefined);
  const [selectedOptions, setSelectedOptions] = useState<Record<string, string>>({});
  const [quantity, setQuantity] = useState(1);
  const [note, setNote] = useState('');
  const [imgFailed, setImgFailed] = useState(false);

  useEffect(() => {
    if (!item) return;
    setVariantId(item.variants?.[0]?.id);
    const defaults: Record<string, string> = {};
    if (item.optionGroups) {
      for (const group of item.optionGroups) {
        defaults[group.name] = group.options[0].id;
      }
    }
    setSelectedOptions(defaults);
    setQuantity(1);
    setNote('');
    setImgFailed(false);
  }, [item]);

  useEffect(() => {
    if (!item) return;
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKey);
    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener('keydown', onKey);
    };
  }, [item, onClose]);

  const activeVariant = item?.variants?.find((v) => v.id === variantId);
  const unitPrice = activeVariant ? activeVariant.price : item?.price ?? 0;
  const subtotal = unitPrice * quantity;

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!item) return;
    onAdd(item, {
      variantId,
      selectedOptions:
        Object.keys(selectedOptions).length > 0 ? selectedOptions : undefined,
      quantity,
      note: note.trim(),
    });
    onClose();
  };

  return (
    <AnimatePresence>
      {item && (
        <div
          role="dialog"
          aria-modal="true"
          aria-labelledby="item-modal-title"
          className="fixed inset-0 z-50 flex items-end justify-center sm:items-center sm:p-6"
        >
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.2 }}
            onClick={onClose}
            className="absolute inset-0 bg-[#2B1B12]/65 backdrop-blur-xs"
            aria-hidden="true"
          />

          <motion.form
            onSubmit={handleSubmit}
            initial={{ opacity: 0, y: 24, scale: 0.98 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 16, scale: 0.98 }}
            transition={{ duration: 0.25, ease: [0.16, 1, 0.3, 1] }}
            className="relative z-10 flex max-h-[92svh] w-full max-w-lg flex-col overflow-hidden bg-[#FFFDF9] shadow-2xl sm:rounded-sm"
          >
            {/* Close button */}
            <button
              type="button"
              onClick={onClose}
              aria-label="Tutup detail menu"
              className="absolute right-3 top-3 z-20 inline-flex h-11 w-11 items-center justify-center rounded-full bg-[#FFFDF9]/90 text-[#2B1B12] shadow-sm transition-colors hover:bg-[#F5EDE0] cursor-pointer"
            >
              <X className="h-5 w-5" aria-hidden="true" />
            </button>

            <div className="overflow-y-auto">
              {/* Photo or branded placeholder */}
              {item.image && !imgFailed ? (
                <div className="aspect-[4/3] w-full overflow-hidden bg-[#EDE4D5]">
                  <img
                    src={item.image}
                    alt={item.name}
                    onError={() => setImgFailed(true)}
                    className="h-full w-full object-cover object-center"
                  />
                </div>
              ) : (
                <div className="flex aspect-[16/9] w-full flex-col items-center justify-center bg-[#F5EDE0] px-6 text-center">
                  <div className="flex h-14 w-14 items-center justify-center rounded-full border border-[#2B1B12]/12 bg-[#FFFDF9]">
                    {item.group === 'beverages' ? (
                      <Coffee className="h-6 w-6 text-[#6B5344]" aria-hidden="true" />
                    ) : (
                      <UtensilsCrossed className="h-6 w-6 text-[#6B5344]" aria-hidden="true" />
                    )}
                  </div>
                  <p className="mt-3 font-serif text-xl text-[#2B1B12]">
                    {RESTAURANT_CONFIG.name}
                  </p>
                  <p className="mt-0.5 text-xs text-[#6B5344]">
                    Foto belum tersedia di E-Menu
                  </p>
                </div>
              )}

              <div className="space-y-6 p-6">
                <div>
                  <p className="text-xs text-[#6B5344]">
                    {item.category}
                    {item.isNew ? ' · Menu Baru' : ''}
                  </p>
                  <h3
                    id="item-modal-title"
                    className="mt-1 font-serif text-3xl font-semibold leading-tight text-[#2B1B12]"
                  >
                    {item.name}
                  </h3>
                  <p className="mt-2 text-lg font-semibold text-[#2B1B12] tabular-nums">
                    {formatRupiah(unitPrice)}
                  </p>
                  {item.note && (
                    <p className="mt-2 text-xs leading-relaxed text-[#6B5344]">
                      {item.note}
                    </p>
                  )}
                </div>

                {/* Price variants (e.g., Glass vs Pitcher) */}
                {item.variants && item.variants.length > 0 && (
                  <fieldset className="space-y-2.5 border-t border-[#2B1B12]/10 pt-5">
                    <legend className="text-xs font-semibold tracking-wide text-[#2B1B12] uppercase">
                      Pilih Ukuran
                    </legend>
                    <div className="grid grid-cols-2 gap-2.5">
                      {item.variants.map((v) => {
                        const selected = variantId === v.id;
                        return (
                          <button
                            key={v.id}
                            type="button"
                            onClick={() => setVariantId(v.id)}
                            aria-pressed={selected}
                            className={`flex min-h-[48px] items-center justify-between rounded-sm border px-3.5 text-sm transition-colors cursor-pointer ${
                              selected
                                ? 'border-[#2B1B12] bg-[#2B1B12] text-[#FFFDF9]'
                                : 'border-[#2B1B12]/20 bg-[#FFFDF9] text-[#2B1B12] hover:border-[#B8934A]'
                            }`}
                          >
                            <span className="font-medium">{v.label}</span>
                            <span className="text-xs tabular-nums opacity-90">
                              {formatRupiah(v.price)}
                            </span>
                          </button>
                        );
                      })}
                    </div>
                  </fieldset>
                )}

                {/* Non-price option groups (e.g., Hot / Ice, sauce, flavor) */}
                {item.optionGroups?.map((group) => (
                  <fieldset
                    key={group.name}
                    className="space-y-2.5 border-t border-[#2B1B12]/10 pt-5"
                  >
                    <legend className="text-xs font-semibold tracking-wide text-[#2B1B12] uppercase">
                      {group.name}
                    </legend>
                    <div className="flex flex-wrap gap-2">
                      {group.options.map((opt) => {
                        const selected = selectedOptions[group.name] === opt.id;
                        return (
                          <button
                            key={opt.id}
                            type="button"
                            onClick={() =>
                              setSelectedOptions((prev) => ({
                                ...prev,
                                [group.name]: opt.id,
                              }))
                            }
                            aria-pressed={selected}
                            className={`min-h-[44px] rounded-sm border px-4 text-sm font-medium transition-colors cursor-pointer ${
                              selected
                                ? 'border-[#2B1B12] bg-[#2B1B12] text-[#FFFDF9]'
                                : 'border-[#2B1B12]/20 bg-[#FFFDF9] text-[#2B1B12] hover:border-[#B8934A]'
                            }`}
                          >
                            {opt.label}
                          </button>
                        );
                      })}
                    </div>
                  </fieldset>
                ))}

                {/* Note per item */}
                <div className="space-y-2 border-t border-[#2B1B12]/10 pt-5">
                  <label
                    htmlFor="item-note-input"
                    className="block text-xs font-semibold tracking-wide text-[#2B1B12] uppercase"
                  >
                    Catatan (opsional)
                  </label>
                  <textarea
                    id="item-note-input"
                    rows={2}
                    maxLength={200}
                    value={note}
                    onChange={(e) => setNote(e.target.value)}
                    placeholder="Contoh: less ice, sambal dipisah, tidak pedas..."
                    className="w-full resize-none rounded-sm border border-[#2B1B12]/20 bg-[#FFFDF9] px-3.5 py-2.5 text-sm text-[#2B1B12] placeholder:text-[#6B5344]/65 focus:border-[#B8934A] focus:outline-none"
                  />
                </div>
              </div>
            </div>

            {/* Footer actions */}
            <div className="flex items-center gap-3 border-t border-[#2B1B12]/12 bg-[#FAF5EC] px-6 py-4">
              <div className="flex items-center rounded-sm border border-[#2B1B12]/20 bg-[#FFFDF9]">
                <button
                  type="button"
                  onClick={() => setQuantity((q) => Math.max(1, q - 1))}
                  aria-label="Kurangi jumlah"
                  className="inline-flex h-11 w-11 items-center justify-center text-[#2B1B12] hover:bg-[#F5EDE0] cursor-pointer"
                >
                  <Minus className="h-4 w-4" aria-hidden="true" />
                </button>
                <span className="min-w-[2.25rem] text-center text-sm font-semibold tabular-nums text-[#2B1B12]">
                  {quantity}
                </span>
                <button
                  type="button"
                  onClick={() => setQuantity((q) => Math.min(99, q + 1))}
                  aria-label="Tambah jumlah"
                  className="inline-flex h-11 w-11 items-center justify-center text-[#2B1B12] hover:bg-[#F5EDE0] cursor-pointer"
                >
                  <Plus className="h-4 w-4" aria-hidden="true" />
                </button>
              </div>

              <button
                type="submit"
                className="inline-flex min-h-[44px] flex-1 items-center justify-center gap-2 rounded-sm bg-[#2B1B12] px-4 text-sm font-medium text-[#FFFDF9] transition-colors hover:bg-[#432B1E] cursor-pointer"
              >
                <span>Tambah</span>
                <span aria-hidden="true">·</span>
                <span className="tabular-nums">{formatRupiah(subtotal)}</span>
              </button>
            </div>
          </motion.form>
        </div>
      )}
    </AnimatePresence>
  );
}
