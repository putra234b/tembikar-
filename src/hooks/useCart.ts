import { useCallback, useEffect, useMemo, useState } from 'react';
import { getMenuItemById, MenuItem } from '../data/menu';

const CART_STORAGE_KEY = 'tembikar_cart_v1';

export interface CartEntry {
  key: string;
  itemId: string;
  variantId?: string;
  selectedOptions?: Record<string, string>;
  quantity: number;
  note: string;
}

export interface HydratedCartItem extends CartEntry {
  menuItem: MenuItem;
  unitPrice: number;
  subtotal: number;
  variantLabel?: string;
  optionsSummary?: string;
}

export function buildCartKey(
  itemId: string,
  variantId?: string,
  selectedOptions?: Record<string, string>
): string {
  const opts = selectedOptions
    ? Object.keys(selectedOptions)
        .sort()
        .map((k) => `${k}:${selectedOptions[k]}`)
        .join('|')
    : '';
  return [itemId, variantId || '', opts].join('__');
}

function sanitizeStoredCart(raw: unknown): CartEntry[] {
  if (!Array.isArray(raw)) return [];
  const valid: CartEntry[] = [];
  const seenKeys = new Set<string>();

  for (const entry of raw) {
    if (!entry || typeof entry !== 'object') continue;
    const candidate = entry as Record<string, unknown>;
    const itemId = typeof candidate.itemId === 'string' ? candidate.itemId : '';
    const menuItem = getMenuItemById(itemId);
    if (!menuItem) continue; // Abaikan item yang sudah tidak ada di menu

    // Validasi varian harga jika item punya variants
    let variantId: string | undefined;
    if (menuItem.variants && menuItem.variants.length > 0) {
      const requested =
        typeof candidate.variantId === 'string' ? candidate.variantId : '';
      const matched = menuItem.variants.find((v) => v.id === requested);
      variantId = matched ? matched.id : menuItem.variants[0].id;
    }

    // Validasi pilihan opsi (mis. Hot/Ice, saus, rasa)
    const selectedOptions: Record<string, string> = {};
    if (menuItem.optionGroups && menuItem.optionGroups.length > 0) {
      const storedOpts =
        candidate.selectedOptions &&
        typeof candidate.selectedOptions === 'object' &&
        !Array.isArray(candidate.selectedOptions)
          ? (candidate.selectedOptions as Record<string, unknown>)
          : {};
      for (const group of menuItem.optionGroups) {
        const reqOpt =
          typeof storedOpts[group.name] === 'string'
            ? (storedOpts[group.name] as string)
            : '';
        const matched = group.options.find((o) => o.id === reqOpt);
        selectedOptions[group.name] = matched ? matched.id : group.options[0].id;
      }
    }

    const quantityNum = Number(candidate.quantity);
    const quantity =
      Number.isFinite(quantityNum) && quantityNum >= 1
        ? Math.min(99, Math.floor(quantityNum))
        : 1;
    const note = typeof candidate.note === 'string' ? candidate.note.slice(0, 200) : '';

    const key = buildCartKey(itemId, variantId, selectedOptions);
    if (seenKeys.has(key)) {
      const existing = valid.find((v) => v.key === key);
      if (existing) {
        existing.quantity = Math.min(99, existing.quantity + quantity);
        if (!existing.note && note) existing.note = note;
      }
      continue;
    }
    seenKeys.add(key);

    valid.push({
      key,
      itemId,
      variantId,
      selectedOptions: Object.keys(selectedOptions).length > 0 ? selectedOptions : undefined,
      quantity,
      note,
    });
  }

  return valid;
}

function readInitialCart(): CartEntry[] {
  if (typeof window === 'undefined') return [];
  try {
    const raw = window.localStorage.getItem(CART_STORAGE_KEY);
    if (!raw) return [];
    const parsed = JSON.parse(raw);
    return sanitizeStoredCart(parsed);
  } catch {
    try {
      window.localStorage.removeItem(CART_STORAGE_KEY);
    } catch {
      // Abaikan bila localStorage diblokir browser
    }
    return [];
  }
}

export function useCart() {
  const [entries, setEntries] = useState<CartEntry[]>(readInitialCart);

  useEffect(() => {
    try {
      window.localStorage.setItem(CART_STORAGE_KEY, JSON.stringify(entries));
    } catch {
      // Abaikan error kuota penyimpanan
    }
  }, [entries]);

  const addItem = useCallback(
    (
      item: MenuItem,
      options?: {
        variantId?: string;
        selectedOptions?: Record<string, string>;
        quantity?: number;
        note?: string;
      }
    ) => {
      const qty = Math.max(1, Math.min(99, Math.floor(options?.quantity ?? 1)));
      const variantId =
        item.variants && item.variants.length > 0
          ? options?.variantId && item.variants.some((v) => v.id === options.variantId)
            ? options.variantId
            : item.variants[0].id
          : undefined;

      const selectedOptions: Record<string, string> = {};
      if (item.optionGroups) {
        for (const group of item.optionGroups) {
          const req = options?.selectedOptions?.[group.name];
          const found = group.options.find((o) => o.id === req);
          selectedOptions[group.name] = found ? found.id : group.options[0].id;
        }
      }
      const opts = Object.keys(selectedOptions).length > 0 ? selectedOptions : undefined;
      const key = buildCartKey(item.id, variantId, opts);
      const cleanNote = (options?.note ?? '').trim().slice(0, 200);

      setEntries((prev) => {
        const existingIdx = prev.findIndex((e) => e.key === key);
        if (existingIdx >= 0) {
          return prev.map((e, idx) =>
            idx === existingIdx
              ? {
                  ...e,
                  quantity: Math.min(99, e.quantity + qty),
                  note: cleanNote
                    ? e.note && !e.note.includes(cleanNote)
                      ? `${e.note}; ${cleanNote}`.slice(0, 200)
                      : cleanNote
                    : e.note,
                }
              : e
          );
        }
        return [
          ...prev,
          {
            key,
            itemId: item.id,
            variantId,
            selectedOptions: opts,
            quantity: qty,
            note: cleanNote,
          },
        ];
      });
    },
    []
  );

  const updateQuantity = useCallback((key: string, delta: number) => {
    setEntries((prev) =>
      prev
        .map((e) =>
          e.key === key ? { ...e, quantity: Math.min(99, e.quantity + delta) } : e
        )
        .filter((e) => e.quantity > 0)
    );
  }, []);

  const updateNote = useCallback((key: string, note: string) => {
    const clean = note.slice(0, 200);
    setEntries((prev) => prev.map((e) => (e.key === key ? { ...e, note: clean } : e)));
  }, []);

  const removeItem = useCallback((key: string) => {
    setEntries((prev) => prev.filter((e) => e.key !== key));
  }, []);

  const clearCart = useCallback(() => {
    setEntries([]);
  }, []);

  const items: HydratedCartItem[] = useMemo(() => {
    return entries.flatMap((entry) => {
      const menuItem = getMenuItemById(entry.itemId);
      if (!menuItem) return [];
      const variant = menuItem.variants?.find((v) => v.id === entry.variantId);
      const unitPrice = variant ? variant.price : menuItem.price;
      const optLabels: string[] = [];
      if (variant) optLabels.push(variant.label);
      if (menuItem.optionGroups && entry.selectedOptions) {
        for (const g of menuItem.optionGroups) {
          const picked = g.options.find((o) => o.id === entry.selectedOptions?.[g.name]);
          if (picked) optLabels.push(picked.label);
        }
      }
      return [
        {
          ...entry,
          menuItem,
          unitPrice,
          subtotal: unitPrice * entry.quantity,
          variantLabel: variant?.label,
          optionsSummary: optLabels.length > 0 ? optLabels.join(' · ') : undefined,
        },
      ];
    });
  }, [entries]);

  const totalItems = useMemo(
    () => items.reduce((sum, item) => sum + item.quantity, 0),
    [items]
  );

  const totalPrice = useMemo(
    () => items.reduce((sum, item) => sum + item.subtotal, 0),
    [items]
  );

  return {
    items,
    totalItems,
    totalPrice,
    addItem,
    updateQuantity,
    updateNote,
    removeItem,
    clearCart,
  };
}
