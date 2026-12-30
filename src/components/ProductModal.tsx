import { useEffect, useState } from 'react';
import { Clock, Minus, Plus, ShoppingCart, Star, X } from 'lucide-react';
import { formatPrice } from '../data/menuData';
import { CartItem, CurrencyCode, MenuItem } from '../types/menu';
import { FoodImage } from './FoodImage';

interface ProductModalProps {
  item: MenuItem | null;
  currency: CurrencyCode;
  onClose: () => void;
  onAddCustomized: (payload: Omit<CartItem, 'cartKey'>) => void;
}

const SIZE_OPTIONS: Array<{
  label: 'Regular' | 'Large' | 'Family';
  addUsd: number;
  addPkr: number;
}> = [
  { label: 'Regular', addUsd: 0, addPkr: 0 },
  { label: 'Large', addUsd: 3.0, addPkr: 450 },
  { label: 'Family', addUsd: 6.0, addPkr: 900 },
];

const CRUST_OPTIONS: Array<{
  label: 'Classic Pan' | 'Thin Crust' | 'Cheese Stuffed';
  addUsd: number;
  addPkr: number;
}> = [
  { label: 'Classic Pan', addUsd: 0, addPkr: 0 },
  { label: 'Thin Crust', addUsd: 0, addPkr: 0 },
  { label: 'Cheese Stuffed', addUsd: 2.0, addPkr: 300 },
];

export function ProductModal({
  item,
  currency,
  onClose,
  onAddCustomized,
}: ProductModalProps) {
  const [size, setSize] = useState<'Regular' | 'Large' | 'Family'>('Large');
  const [crust, setCrust] = useState<
    'Classic Pan' | 'Thin Crust' | 'Cheese Stuffed'
  >('Classic Pan');
  const [quantity, setQuantity] = useState(1);
  const [notes, setNotes] = useState('');

  useEffect(() => {
    if (item) {
      setSize('Regular');
      setCrust('Classic Pan');
      setQuantity(1);
      setNotes('');
    }
  }, [item]);

  useEffect(() => {
    if (!item) return;
    const handleKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', handleKey);
    return () => window.removeEventListener('keydown', handleKey);
  }, [item, onClose]);

  if (!item) return null;

  const sizeExtra = item.customizable
    ? SIZE_OPTIONS.find((s) => s.label === size) ?? SIZE_OPTIONS[0]
    : { addUsd: 0, addPkr: 0 };
  const crustExtra = item.customizable
    ? CRUST_OPTIONS.find((c) => c.label === crust) ?? CRUST_OPTIONS[0]
    : { addUsd: 0, addPkr: 0 };

  const unitPriceUsd = item.priceUsd + sizeExtra.addUsd + crustExtra.addUsd;
  const unitPricePkr = item.pricePkr + sizeExtra.addPkr + crustExtra.addPkr;

  const handleConfirm = () => {
    onAddCustomized({
      item,
      quantity,
      size: item.customizable ? size : undefined,
      crust: item.customizable ? crust : undefined,
      unitPriceUsd,
      unitPricePkr,
      notes: notes.trim() || undefined,
    });
    onClose();
  };

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-[#0F0C08]/75 p-4 backdrop-blur-sm"
      role="dialog"
      aria-modal="true"
      aria-labelledby="modal-product-title"
      onClick={onClose}
    >
      <div
        className="animate-modal-in relative max-h-[90vh] w-full max-w-2xl overflow-y-auto rounded-2xl border border-[#EAE2D6] dark:border-[#F5B800]/25 bg-white dark:bg-[#17120B] shadow-2xl"
        onClick={(e) => e.stopPropagation()}
      >
        <button
          type="button"
          onClick={onClose}
          aria-label="Close product dialog"
          className="absolute right-3 top-3 z-10 flex h-9 w-9 items-center justify-center rounded-full bg-[#14100B]/80 text-white transition-colors hover:bg-[#F5B800] hover:text-[#14100B] cursor-pointer"
        >
          <X className="h-4 w-4" />
        </button>

        <div className="grid grid-cols-1 md:grid-cols-12">
          <div className="md:col-span-5 bg-[#F3EDE3] dark:bg-[#241C12]">
            <div className="aspect-[4/3] md:h-full md:aspect-auto w-full overflow-hidden">
              <FoodImage
                src={item.image}
                alt={item.name}
                className="h-full w-full object-cover"
              />
            </div>
          </div>

          <div className="p-5 sm:p-6 md:col-span-7 space-y-4">
            <div>
              <div className="flex items-center gap-2 text-xs text-[#6B6257] dark:text-stone-400">
                <span className="uppercase tracking-wider font-semibold text-[#B45309] dark:text-[#F5B800]">
                  {item.category}
                </span>
                <span aria-hidden="true">·</span>
                <span className="inline-flex items-center gap-1">
                  <Star className="h-3.5 w-3.5 fill-[#F59E0B] text-[#F59E0B]" />
                  <span className="tabular-nums font-semibold text-[#1A1510] dark:text-white">
                    {item.rating}
                  </span>
                  <span className="tabular-nums">({item.reviewCount})</span>
                </span>
                <span aria-hidden="true">·</span>
                <span className="inline-flex items-center gap-1">
                  <Clock className="h-3.5 w-3.5" />
                  <span>{item.prepTime}</span>
                </span>
              </div>

              <h2
                id="modal-product-title"
                className="mt-1 font-display text-3xl font-extrabold uppercase tracking-tight text-[#1A1510] dark:text-white"
              >
                {item.name}
              </h2>
              <p className="mt-1.5 text-sm leading-relaxed text-[#574F45] dark:text-stone-300">
                {item.description}
              </p>
            </div>

            {item.customizable && (
              <div className="space-y-3 border-t border-[#EAE2D6] dark:border-white/10 pt-3">
                <div>
                  <div className="mb-1.5 text-xs font-semibold uppercase tracking-wider text-[#6B6257] dark:text-stone-400">
                    Select Size
                  </div>
                  <div className="grid grid-cols-3 gap-2">
                    {SIZE_OPTIONS.map((opt) => (
                      <button
                        key={opt.label}
                        type="button"
                        onClick={() => setSize(opt.label)}
                        className={`rounded-lg border px-2.5 py-2 text-xs font-bold transition-colors cursor-pointer ${
                          size === opt.label
                            ? 'border-[#F5B800] bg-[#FEF3C7] dark:bg-[#F5B800]/20 text-[#14100B] dark:text-[#F5B800]'
                            : 'border-[#E5DDD0] dark:border-white/15 bg-[#FAF6F0] dark:bg-[#110D08] text-[#4A4238] dark:text-stone-300 hover:border-[#D5CAB8]'
                        }`}
                      >
                        <div>{opt.label}</div>
                        <div className="mt-0.5 text-[11px] font-medium tabular-nums text-[#6B6257] dark:text-stone-400">
                          {opt.addUsd === 0
                            ? 'Base'
                            : `+${formatPrice(opt.addUsd, opt.addPkr, currency)}`}
                        </div>
                      </button>
                    ))}
                  </div>
                </div>

                <div>
                  <div className="mb-1.5 text-xs font-semibold uppercase tracking-wider text-[#6B6257] dark:text-stone-400">
                    Choose Crust
                  </div>
                  <div className="grid grid-cols-3 gap-2">
                    {CRUST_OPTIONS.map((opt) => (
                      <button
                        key={opt.label}
                        type="button"
                        onClick={() => setCrust(opt.label)}
                        className={`rounded-lg border px-2.5 py-2 text-xs font-bold transition-colors cursor-pointer ${
                          crust === opt.label
                            ? 'border-[#F5B800] bg-[#FEF3C7] dark:bg-[#F5B800]/20 text-[#14100B] dark:text-[#F5B800]'
                            : 'border-[#E5DDD0] dark:border-white/15 bg-[#FAF6F0] dark:bg-[#110D08] text-[#4A4238] dark:text-stone-300 hover:border-[#D5CAB8]'
                        }`}
                      >
                        <div className="truncate">{opt.label}</div>
                        <div className="mt-0.5 text-[11px] font-medium tabular-nums text-[#6B6257] dark:text-stone-400">
                          {opt.addUsd === 0
                            ? 'Included'
                            : `+${formatPrice(opt.addUsd, opt.addPkr, currency)}`}
                        </div>
                      </button>
                    ))}
                  </div>
                </div>
              </div>
            )}

            <div>
              <label
                htmlFor="kitchen-notes"
                className="mb-1 block text-xs font-semibold uppercase tracking-wider text-[#6B6257] dark:text-stone-400"
              >
                Kitchen Instructions (Optional)
              </label>
              <input
                id="kitchen-notes"
                type="text"
                value={notes}
                onChange={(e) => setNotes(e.target.value)}
                placeholder="Extra ranch dip, light spice, no olives..."
                className="w-full rounded-lg border border-[#E5DDD0] dark:border-white/15 bg-[#FAF6F0] dark:bg-[#110D08] px-3 py-2 text-sm text-[#1A1510] dark:text-white placeholder:text-[#8A7F72] focus:border-[#F5B800] focus:outline-none"
              />
            </div>

            <div className="flex flex-wrap items-center justify-between gap-3 border-t border-[#EAE2D6] dark:border-white/10 pt-4">
              <div className="flex items-center gap-2 rounded-lg border border-[#E5DDD0] dark:border-white/15 bg-[#FAF6F0] dark:bg-[#110D08] p-1">
                <button
                  type="button"
                  onClick={() => setQuantity((q) => Math.max(1, q - 1))}
                  aria-label="Decrease quantity"
                  className="flex h-8 w-8 items-center justify-center rounded-md text-[#4A4238] dark:text-stone-300 hover:bg-[#EAE2D6] dark:hover:bg-white/10 cursor-pointer"
                >
                  <Minus className="h-3.5 w-3.5" />
                </button>
                <span className="w-7 text-center text-sm font-bold tabular-nums text-[#1A1510] dark:text-white">
                  {quantity}
                </span>
                <button
                  type="button"
                  onClick={() => setQuantity((q) => q + 1)}
                  aria-label="Increase quantity"
                  className="flex h-8 w-8 items-center justify-center rounded-md text-[#4A4238] dark:text-stone-300 hover:bg-[#EAE2D6] dark:hover:bg-white/10 cursor-pointer"
                >
                  <Plus className="h-3.5 w-3.5" />
                </button>
              </div>

              <button
                type="button"
                onClick={handleConfirm}
                className="btn-shimmer flex flex-1 items-center justify-center gap-2 rounded-xl bg-[#F5B800] px-5 py-3 text-xs font-bold uppercase tracking-wider text-[#14100B] transition-colors hover:bg-[#E0A800] cursor-pointer"
              >
                <ShoppingCart className="h-4 w-4" />
                <span>
                  Add ·{' '}
                  {formatPrice(
                    unitPriceUsd * quantity,
                    unitPricePkr * quantity,
                    currency
                  )}
                </span>
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
