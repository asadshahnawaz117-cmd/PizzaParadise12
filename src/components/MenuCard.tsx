import { useState } from 'react';
import { Check, Heart, Plus, Star } from 'lucide-react';
import { formatPrice } from '../data/menuData';
import { CurrencyCode, MenuItem } from '../types/menu';
import { FoodImage } from './FoodImage';

interface MenuCardProps {
  item: MenuItem;
  currency: CurrencyCode;
  isFavorite?: boolean;
  onToggleFavorite?: (itemId: string) => void;
  onAddToCart: (item: MenuItem) => void;
  onSelectItem: (item: MenuItem) => void;
}

export function MenuCard({
  item,
  currency,
  isFavorite = false,
  onToggleFavorite,
  onAddToCart,
  onSelectItem,
}: MenuCardProps) {
  const [justAdded, setJustAdded] = useState(false);

  const handleQuickAdd = () => {
    onAddToCart(item);
    setJustAdded(true);
    window.setTimeout(() => setJustAdded(false), 1200);
  };

  return (
    <article className="group flex flex-col overflow-hidden rounded-2xl border border-[#EAE2D6] dark:border-[#F5B800]/20 bg-white dark:bg-[#17120B] shadow-[0_8px_24px_-12px_rgba(26,21,16,0.08)] transition-all duration-200 ease-[cubic-bezier(0.16,1,0.3,1)] hover:-translate-y-1.5 hover:border-[#F5B800] hover:shadow-[0_16px_32px_-16px_rgba(245,184,0,0.45)]">
      {/* Product Photo with subtle tag + Heart Favorite */}
      <div className="relative aspect-[4/3] w-full overflow-hidden bg-[#F3EDE3] dark:bg-[#241C12]">
        <button
          type="button"
          onClick={() => onSelectItem(item)}
          className="h-full w-full text-left cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#F5B800]"
        >
          <FoodImage
            src={item.image}
            alt={item.name}
            className={`h-full w-full object-cover transition-transform duration-300 group-hover:scale-105 ${
              item.imagePosition || 'object-center'
            }`}
          />
        </button>

        {item.badge && (
          <span className="pointer-events-none absolute left-3 top-3 rounded-full bg-[#C81E1E] px-2.5 py-0.5 text-[10px] font-extrabold tracking-wide text-white shadow-sm">
            {item.badge}
          </span>
        )}

        {onToggleFavorite && (
          <button
            type="button"
            onClick={() => onToggleFavorite(item.id)}
            aria-label={isFavorite ? `Remove ${item.name} from favorites` : `Save ${item.name} to favorites`}
            className={`absolute right-3 top-3 flex h-8 w-8 items-center justify-center rounded-full border backdrop-blur-sm transition-all cursor-pointer ${
              isFavorite
                ? 'border-[#C81E1E] bg-[#C81E1E] text-white'
                : 'border-white/25 bg-black/45 text-white hover:bg-[#F5B800] hover:text-[#14100B]'
            }`}
          >
            <Heart className={`h-3.5 w-3.5 ${isFavorite ? 'fill-current' : ''}`} />
          </button>
        )}
      </div>

      {/* Details */}
      <div className="flex flex-1 flex-col justify-between gap-2.5 p-4">
        <div>
          <button
            type="button"
            onClick={() => onSelectItem(item)}
            className="text-left cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#F5B800]"
          >
            <h3 className="text-base font-bold text-[#1A1510] dark:text-white transition-colors group-hover:text-[#B45309] dark:group-hover:text-[#F5B800] line-clamp-1">
              {item.name}
            </h3>
          </button>

          {/* Star Rating */}
          <div className="mt-1 flex items-center gap-1.5 text-xs text-[#6B6257] dark:text-stone-400">
            <div
              className="flex items-center gap-0.5 text-[#F59E0B]"
              aria-label={`Rated ${item.rating} out of 5`}
            >
              {Array.from({ length: 5 }).map((_, idx) => (
                <Star key={idx} className="h-3.5 w-3.5 fill-[#F59E0B]" />
              ))}
            </div>
            <span className="tabular-nums">({item.reviewCount})</span>
            <span aria-hidden="true">·</span>
            <span>{item.prepTime}</span>
          </div>

          <p className="mt-1.5 text-xs leading-relaxed text-[#6B6257] dark:text-stone-300 line-clamp-2">
            {item.description}
          </p>
        </div>

        {/* Bottom Price Left + Golden Add + Right matching Video */}
        <div className="flex items-center justify-between gap-3 border-t border-[#EAE2D6]/70 dark:border-white/10 pt-3">
          <div className="text-lg font-extrabold tabular-nums text-[#1A1510] dark:text-[#F5B800]">
            {formatPrice(item.priceUsd, item.pricePkr, currency)}
          </div>

          <button
            type="button"
            onClick={handleQuickAdd}
            className={`btn-shimmer inline-flex items-center gap-1 rounded-full px-4 py-2 text-xs font-extrabold transition-all duration-150 active:scale-[0.97] whitespace-nowrap shrink-0 cursor-pointer ${
              justAdded
                ? 'bg-emerald-600 text-white'
                : 'bg-[#F5B800] text-[#14100B] hover:bg-[#E0A800]'
            }`}
          >
            <span>{justAdded ? 'Added' : 'Add'}</span>
            {justAdded ? (
              <Check className="h-3.5 w-3.5 shrink-0" />
            ) : (
              <Plus className="h-3.5 w-3.5 shrink-0" />
            )}
          </button>
        </div>
      </div>
    </article>
  );
}
