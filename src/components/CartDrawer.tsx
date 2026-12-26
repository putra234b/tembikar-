import { useEffect, useMemo, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import {
  ArrowLeft,
  Coffee,
  ExternalLink,
  Minus,
  Plus,
  ShoppingBag,
  Trash2,
  UtensilsCrossed,
  X,
} from 'lucide-react';
import { HydratedCartItem } from '../hooks/useCart';
import {
  buildWhatsAppUrl,
  formatRupiah,
  RESTAURANT_CONFIG,
} from '../config/restaurant';

interface CartDrawerProps {
  open: boolean;
  onClose: () => void;
  items: HydratedCartItem[];
  totalPrice: number;
  onUpdateQuantity: (key: string, delta: number) => void;
  onUpdateNote: (key: string, note: string) => void;
  onRemoveItem: (key: string) => void;
  onClearCart: () => void;
}

type OrderType = 'Dine In' | 'Take Away';

export function CartDrawer({
  open,
  onClose,
  items,
  totalPrice,
  onUpdateQuantity,
  onUpdateNote,
  onRemoveItem,
  onClearCart,
}: CartDrawerProps) {
  const [step, setStep] = useState<'cart' | 'checkout'>('cart');
  const [customerName, setCustomerName] = useState('');
  const [orderType, setOrderType] = useState<OrderType>('Dine In');
  const [extraNote, setExtraNote] = useState('');
  const [nameError, setNameError] = useState('');
  const [sentNotice, setSentNotice] = useState(false);

  useEffect(() => {
    if (!open) {
      setStep('cart');
      setNameError('');
      setSentNotice(false);
      return;
    }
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
  }, [open, onClose]);

  const whatsappMessage = useMemo(() => {
    const cleanName = customerName.trim() || '-';
    const lines = items.map((item, idx) => {
      const variantText = item.optionsSummary ? ` (${item.optionsSummary})` : '';
      const noteText = item.note.trim() ? `\n   Catatan: ${item.note.trim()}` : '';
      return `${idx + 1}. ${item.quantity} × ${item.menuItem.name}${variantText} — ${formatRupiah(
        item.subtotal
      )}${noteText}`;
    });

    const parts = [
      `Halo ${RESTAURANT_CONFIG.name}, saya ingin memesan:`,
      '',
      `Nama: ${cleanName}`,
      `Jenis Pesanan: ${orderType}`,
      '',
      'Daftar Pesanan:',
      ...lines,
      '',
      `Estimasi Total: ${formatRupiah(totalPrice)}`,
    ];

    if (extraNote.trim()) {
      parts.push('', `Catatan Tambahan: ${extraNote.trim()}`);
    }

    parts.push('', 'Mohon konfirmasi ketersediaan dan total akhir. Terima kasih.');
    return parts.join('\n');
  }, [customerName, extraNote, items, orderType, totalPrice]);

  const whatsappUrl = useMemo(() => buildWhatsAppUrl(whatsappMessage), [whatsappMessage]);

  const handleCheckoutSubmit = (e: React.FormEvent<HTMLAnchorElement>) => {
    if (!customerName.trim()) {
      e.preventDefault();
      setNameError('Mohon isi nama pemesan terlebih dahulu.');
      return;
    }
    setNameError('');
    setSentNotice(true);
    // Keranjang sengaja TIDAK dikosongkan otomatis sesuai aturan.
  };

  return (
    <AnimatePresence>
      {open && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label="Keranjang Pesanan"
          className="fixed inset-0 z-50 flex justify-end"
        >
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.2 }}
            onClick={onClose}
            className="absolute inset-0 bg-[#2B1B12]/60 backdrop-blur-xs"
            aria-hidden="true"
          />

          <motion.aside
            initial={{ x: '100%' }}
            animate={{ x: 0 }}
            exit={{ x: '100%' }}
            transition={{ duration: 0.3, ease: [0.16, 1, 0.3, 1] }}
            className="relative z-10 flex h-full w-full max-w-md flex-col bg-[#FFFDF9] shadow-2xl"
          >
            {/* Header */}
            <div className="flex items-center justify-between border-b border-[#2B1B12]/12 px-5 py-4">
              <div className="flex items-center gap-2">
                {step === 'checkout' && (
                  <button
                    type="button"
                    onClick={() => {
                      setStep('cart');
                      setNameError('');
                    }}
                    aria-label="Kembali ke keranjang"
                    className="inline-flex h-10 w-10 items-center justify-center rounded-sm text-[#2B1B12] hover:bg-[#F5EDE0] cursor-pointer"
                  >
                    <ArrowLeft className="h-4 w-4" aria-hidden="true" />
                  </button>
                )}
                <h2 className="font-serif text-2xl font-semibold text-[#2B1B12]">
                  {step === 'cart' ? 'Keranjang' : 'Checkout WhatsApp'}
                </h2>
              </div>

              <button
                type="button"
                onClick={onClose}
                aria-label="Tutup keranjang"
                className="inline-flex h-11 w-11 items-center justify-center rounded-sm text-[#2B1B12] hover:bg-[#F5EDE0] cursor-pointer"
              >
                <X className="h-5 w-5" aria-hidden="true" />
              </button>
            </div>

            {/* Body */}
            <div className="flex-1 overflow-y-auto px-5 py-5">
              {items.length === 0 ? (
                <div className="flex h-full flex-col items-center justify-center text-center">
                  <div className="flex h-14 w-14 items-center justify-center rounded-full bg-[#F5EDE0] text-[#6B5344]">
                    <ShoppingBag className="h-6 w-6" aria-hidden="true" />
                  </div>
                  <p className="mt-4 font-serif text-2xl font-medium text-[#2B1B12]">
                    Keranjang masih kosong
                  </p>
                  <p className="mt-2 max-w-xs text-sm text-[#6B5344]">
                    Pilih hidangan atau minuman favorit Anda dari menu digital untuk mulai memesan via WhatsApp.
                  </p>
                  <a
                    href="#menu"
                    onClick={onClose}
                    className="mt-6 inline-flex min-h-[44px] items-center justify-center rounded-sm bg-[#2B1B12] px-6 text-sm font-medium text-[#FFFDF9] hover:bg-[#432B1E]"
                  >
                    Lihat Menu
                  </a>
                </div>
              ) : step === 'cart' ? (
                <div className="space-y-5">
                  {items.map((item) => (
                    <div
                      key={item.key}
                      className="border-b border-[#2B1B12]/10 pb-5 last:border-b-0"
                    >
                      <div className="flex gap-3.5">
                        <div className="h-20 w-20 shrink-0 overflow-hidden bg-[#F5EDE0]">
                          {item.menuItem.image ? (
                            <img
                              src={item.menuItem.image}
                              alt={item.menuItem.name}
                              className="h-full w-full object-cover"
                            />
                          ) : (
                            <div className="flex h-full w-full items-center justify-center text-[#6B5344]">
                              {item.menuItem.group === 'beverages' ? (
                                <Coffee className="h-5 w-5" aria-hidden="true" />
                              ) : (
                                <UtensilsCrossed className="h-5 w-5" aria-hidden="true" />
                              )}
                            </div>
                          )}
                        </div>

                        <div className="flex min-w-0 flex-1 flex-col">
                          <div className="flex items-start justify-between gap-2">
                            <h3 className="font-serif text-lg font-semibold leading-snug text-[#2B1B12]">
                              {item.menuItem.name}
                            </h3>
                            <button
                              type="button"
                              onClick={() => onRemoveItem(item.key)}
                              aria-label={`Hapus ${item.menuItem.name}`}
                              className="inline-flex h-9 w-9 shrink-0 items-center justify-center rounded-sm text-[#6B5344] hover:bg-[#F5EDE0] hover:text-[#2B1B12] cursor-pointer"
                            >
                              <Trash2 className="h-4 w-4" aria-hidden="true" />
                            </button>
                          </div>

                          {item.optionsSummary && (
                            <p className="text-xs text-[#6B5344]">{item.optionsSummary}</p>
                          )}

                          <div className="mt-2.5 flex items-center justify-between gap-2">
                            <div className="flex items-center rounded-sm border border-[#2B1B12]/20 bg-[#FFFDF9]">
                              <button
                                type="button"
                                onClick={() => onUpdateQuantity(item.key, -1)}
                                aria-label={`Kurangi jumlah ${item.menuItem.name}`}
                                className="inline-flex h-9 w-9 items-center justify-center text-[#2B1B12] hover:bg-[#F5EDE0] cursor-pointer"
                              >
                                <Minus className="h-3.5 w-3.5" aria-hidden="true" />
                              </button>
                              <span className="min-w-[1.75rem] text-center text-xs font-semibold tabular-nums text-[#2B1B12]">
                                {item.quantity}
                              </span>
                              <button
                                type="button"
                                onClick={() => onUpdateQuantity(item.key, 1)}
                                aria-label={`Tambah jumlah ${item.menuItem.name}`}
                                className="inline-flex h-9 w-9 items-center justify-center text-[#2B1B12] hover:bg-[#F5EDE0] cursor-pointer"
                              >
                                <Plus className="h-3.5 w-3.5" aria-hidden="true" />
                              </button>
                            </div>

                            <p className="text-sm font-semibold text-[#2B1B12] tabular-nums">
                              {formatRupiah(item.subtotal)}
                            </p>
                          </div>
                        </div>
                      </div>

                      <div className="mt-3">
                        <input
                          type="text"
                          value={item.note}
                          maxLength={200}
                          onChange={(e) => onUpdateNote(item.key, e.target.value)}
                          placeholder="Catatan item (contoh: sambal pisah, less ice)..."
                          aria-label={`Catatan untuk ${item.menuItem.name}`}
                          className="min-h-[40px] w-full rounded-sm border border-[#2B1B12]/15 bg-[#FAF5EC] px-3 text-xs text-[#2B1B12] placeholder:text-[#6B5344]/65 focus:border-[#B8934A] focus:bg-[#FFFDF9] focus:outline-none"
                        />
                      </div>
                    </div>
                  ))}

                  <div className="pt-1 text-right">
                    <button
                      type="button"
                      onClick={onClearCart}
                      className="text-xs font-medium text-[#6B5344] underline underline-offset-4 hover:text-[#2B1B12] cursor-pointer"
                    >
                      Kosongkan keranjang
                    </button>
                  </div>
                </div>
              ) : (
                <div className="space-y-6">
                  {/* Order summary */}
                  <div className="border-b border-[#2B1B12]/12 pb-5">
                    <p className="text-xs font-semibold tracking-wide text-[#2B1B12] uppercase">
                      Ringkasan Pesanan
                    </p>
                    <ul className="mt-3 space-y-2 text-sm">
                      {items.map((item) => (
                        <li
                          key={item.key}
                          className="flex items-start justify-between gap-3 text-[#432B1E]"
                        >
                          <div>
                            <span>
                              {item.quantity} × {item.menuItem.name}
                            </span>
                            {item.optionsSummary && (
                              <span className="block text-xs text-[#6B5344]">
                                {item.optionsSummary}
                              </span>
                            )}
                            {item.note.trim() && (
                              <span className="block text-xs italic text-[#6B5344]">
                                Catatan: {item.note.trim()}
                              </span>
                            )}
                          </div>
                          <span className="shrink-0 font-medium tabular-nums text-[#2B1B12]">
                            {formatRupiah(item.subtotal)}
                          </span>
                        </li>
                      ))}
                    </ul>
                  </div>

                  {/* Customer name (required) */}
                  <div>
                    <label
                      htmlFor="checkout-name"
                      className="block text-xs font-semibold tracking-wide text-[#2B1B12] uppercase"
                    >
                      Nama Pemesan <span className="text-[#B8934A]">*</span>
                    </label>
                    <input
                      id="checkout-name"
                      type="text"
                      required
                      value={customerName}
                      onChange={(e) => {
                        setCustomerName(e.target.value);
                        if (nameError) setNameError('');
                      }}
                      placeholder="Masukkan nama Anda"
                      className="mt-2 min-h-[44px] w-full rounded-sm border border-[#2B1B12]/20 bg-[#FFFDF9] px-3.5 text-sm text-[#2B1B12] placeholder:text-[#6B5344]/65 focus:border-[#B8934A] focus:outline-none"
                    />
                    {nameError && (
                      <p role="alert" className="mt-1.5 text-xs font-medium text-red-700">
                        {nameError}
                      </p>
                    )}
                  </div>

                  {/* Order type */}
                  <fieldset>
                    <legend className="text-xs font-semibold tracking-wide text-[#2B1B12] uppercase">
                      Jenis Pesanan
                    </legend>
                    <div className="mt-2 grid grid-cols-2 gap-2.5">
                      {(['Dine In', 'Take Away'] as const).map((type) => {
                        const active = orderType === type;
                        return (
                          <button
                            key={type}
                            type="button"
                            onClick={() => setOrderType(type)}
                            aria-pressed={active}
                            className={`min-h-[44px] rounded-sm border text-sm font-medium transition-colors cursor-pointer ${
                              active
                                ? 'border-[#2B1B12] bg-[#2B1B12] text-[#FFFDF9]'
                                : 'border-[#2B1B12]/20 bg-[#FFFDF9] text-[#2B1B12] hover:border-[#B8934A]'
                            }`}
                          >
                            {type}
                          </button>
                        );
                      })}
                    </div>
                  </fieldset>

                  {/* Additional note */}
                  <div>
                    <label
                      htmlFor="checkout-note"
                      className="block text-xs font-semibold tracking-wide text-[#2B1B12] uppercase"
                    >
                      Catatan Tambahan (opsional)
                    </label>
                    <textarea
                      id="checkout-note"
                      rows={3}
                      maxLength={300}
                      value={extraNote}
                      onChange={(e) => setExtraNote(e.target.value)}
                      placeholder="Contoh: jam pengambilan, jumlah alat makan, atau pertanyaan ketersediaan..."
                      className="mt-2 w-full resize-none rounded-sm border border-[#2B1B12]/20 bg-[#FFFDF9] px-3.5 py-2.5 text-sm text-[#2B1B12] placeholder:text-[#6B5344]/65 focus:border-[#B8934A] focus:outline-none"
                    />
                  </div>

                  {/* Disclaimer */}
                  <p className="border border-[#D9C7AA] bg-[#FAF5EC] px-4 py-3 text-xs leading-relaxed text-[#432B1E]">
                    Pesanan diproses setelah Anda mengirim pesan di WhatsApp. Total akhir mengikuti konfirmasi dari tim {RESTAURANT_CONFIG.name}.
                  </p>

                  {sentNotice && (
                    <div className="border border-[#B8934A]/50 bg-[#F5EDE0] px-4 py-3 text-xs leading-relaxed text-[#2B1B12]">
                      WhatsApp telah dibuka dengan detail pesanan Anda. Keranjang tetap tersimpan hingga Anda memilih untuk mengosongkannya.
                    </div>
                  )}
                </div>
              )}
            </div>

            {/* Footer */}
            {items.length > 0 && (
              <div className="border-t border-[#2B1B12]/12 bg-[#FAF5EC] px-5 py-4">
                <div className="mb-3.5 flex items-baseline justify-between">
                  <span className="text-sm text-[#6B5344]">Estimasi Total</span>
                  <span className="font-serif text-2xl font-semibold text-[#2B1B12] tabular-nums">
                    {formatRupiah(totalPrice)}
                  </span>
                </div>

                {step === 'cart' ? (
                  <button
                    type="button"
                    onClick={() => setStep('checkout')}
                    className="inline-flex min-h-[48px] w-full items-center justify-center rounded-sm bg-[#2B1B12] px-5 text-sm font-medium text-[#FFFDF9] transition-colors hover:bg-[#432B1E] cursor-pointer"
                  >
                    Lanjut ke Checkout WhatsApp
                  </button>
                ) : (
                  <a
                    href={whatsappUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    onClick={handleCheckoutSubmit}
                    className="inline-flex min-h-[48px] w-full items-center justify-center gap-2 rounded-sm bg-[#2B1B12] px-5 text-sm font-medium text-[#FFFDF9] transition-colors hover:bg-[#432B1E]"
                  >
                    <span>Kirim Pesanan via WhatsApp</span>
                    <ExternalLink className="h-4 w-4" aria-hidden="true" />
                  </a>
                )}
              </div>
            )}
          </motion.aside>
        </div>
      )}
    </AnimatePresence>
  );
}
