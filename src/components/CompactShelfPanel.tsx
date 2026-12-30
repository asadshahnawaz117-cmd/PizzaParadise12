import { useState } from 'react';
import { ArrowRight, Check, Plus } from 'lucide-react';
import { formatPrice } from '../data/menuData';
import { CurrencyCode, MenuItem } from '../types/menu';
import { FoodImage } from './FoodImage';

interface CompactShelfPanelProps {
  title: string;
  items: MenuItem[];
  currency: CurrencyCode;
  onAddToCart: (item: MenuItem) => void;
  onSelectItem: (item: MenuItem) => void;
  onViewAll: () => void;
}

export function CompactShelfPanel({
  title,
  items,
  currency,
  onAddToCart,
  onSelectItem,
  onViewAll,
}: CompactShelfPanelProps) {
  const [addedId, setAddedId] = useState<string | null>(null);

  const handleQuickAdd = (item: MenuItem) => {
    onAddToCart(item);
    setAddedId(item.id);
    window.setTimeout(() => {
      setAddedId((prev) => (prev === item.id ? null : prev));
    }, 1000);
  };

  return (
    <div className="rounded-2xl border border-[#EAE2D6] dark:border-[#F5B800]/20 bg-white dark:bg-[#17120B] p-4 shadow-[0_8px_24px_-12px_rgba(26,21,16,0.08)] sm:p-5">
      <div className="mb-4 flex items-center justify-between gap-4">
        <h2 className="font-display text-2xl font-extrabold uppercase tracking-wide text-[#1A1510] dark:text-white">
          {title}
        </h2>
        <button
          type="button"
          onClick={onViewAll}
          className="group inline-flex items-center gap-1 text-xs font-bold uppercase tracking-wider text-[#B45309] dark:text-[#F5B800] transition-colors hover:text-[#1A1510] dark:hover:text-white whitespace-nowrap shrink-0 cursor-pointer"
        >
          <span>View All</span>
          <ArrowRight className="h-3.5 w-3.5 transition-transform duration-200 group-hover:translate-x-1" />
        </button>
      </div>

      <div className="grid grid-cols-2 gap-3 sm:grid-cols-4">
        {items.map((item) => {
          const isAdded = addedId === item.id;
          return (
            <div
              key={item.id}
              className="group flex flex-col rounded-xl border border-[#EFE8DC] dark:border-white/10 bg-[#FAF6F0] dark:bg-[#110D08] p-2 transition-all duration-200 hover:-translate-y-0.5 hover:border-[#F5B800]"
            >
              <button
                type="button"
                onClick={() => onSelectItem(item)}
                className="aspect-square w-full overflow-hidden rounded-lg bg-[#EDE5D8] dark:bg-[#241C12] cursor-pointer"
              >
                <FoodImage
                  src={item.image}
                  alt={item.name}
                  className={`h-full w-full object-cover transition-transform duration-300 group-hover:scale-105 ${
                    item.imagePosition || 'object-center'
                  }`}
                />
              </button>

              <button
                type="button"
                onClick={() => onSelectItem(item)}
                className="mt-2 text-center cursor-pointer"
              >
                <div className="text-xs font-bold text-[#1A1510] dark:text-white line-clamp-1 group-hover:text-[#B45309] dark:group-hover:text-[#F5B800]">
                  {item.name}
                </div>
              </button>

              <div className="mt-1 flex items-center justify-between gap-1 pt-1">
                <span className="text-xs font-extrabold tabular-nums text-[#1A1510] dark:text-[#F5B800]">
                  {formatPrice(item.priceUsd, item.pricePkr, currency)}
                </span>
                <button
                  type="button"
                  onClick={() => handleQuickAdd(item)}
                  aria-label={`Add ${item.name} to cart`}
                  className={`inline-flex h-7 w-7 items-center justify-center rounded-md transition-colors cursor-pointer ${
                    isAdded
                      ? 'bg-emerald-600 text-white'
                      : 'bg-[#F5B800] text-[#14100B] hover:bg-[#E0A800]'
                  }`}
                >
                  {isAdded ? <Check className="h-3.5 w-3.5" /> : <Plus className="h-3.5 w-3.5" />}
                </button>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}
