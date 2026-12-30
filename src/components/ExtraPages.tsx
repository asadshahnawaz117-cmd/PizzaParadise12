import { useState, type FormEvent } from 'react';
import {
  ArrowRight,
  Calendar,
  Camera,
  Check,
  CheckCircle2,
  ChevronDown,
  ChevronLeft,
  ChevronRight,
  Clock,
  Flame,
  MapPin,
  PartyPopper,
  Plus,
  ShoppingBag,
  Sparkles,
  Star,
  Truck,
  Users,
  Utensils,
  X,
} from 'lucide-react';
import {
  DELIVERY_ZONES,
  FAQ_ITEMS,
  formatPrice,
  GALLERY_PHOTOS,
  KITCHEN_IMAGE_FEAST,
  KITCHEN_IMAGE_OVEN,
  MENU_ITEMS,
} from '../data/menuData';
import {
  CartItem,
  CurrencyCode,
  CustomerReview,
  GalleryCategory,
  GalleryPhoto,
  MenuItem,
} from '../types/menu';
import { FoodImage } from './FoodImage';
import { MenuCard } from './MenuCard';
import { Reveal } from './Reveal';

/* -------------------- 1. PHOTO GALLERY PAGE -------------------- */
interface GalleryPageProps {
  onGoToMenu: () => void;
}

const GALLERY_FILTERS: Array<{ id: 'all' | GalleryCategory; label: string }> = [
  { id: 'all', label: 'All Photos' },
  { id: 'pizzas', label: 'Signature Pizzas' },
  { id: 'pasta', label: 'Pasta & Fries' },
  { id: 'burgers', label: 'Burgers & Wraps' },
  { id: 'dining', label: 'Kitchen & Dining Hall' },
];

export function GalleryPage({ onGoToMenu }: GalleryPageProps) {
  const [filter, setFilter] = useState<'all' | GalleryCategory>('all');
  const [lightboxIdx, setLightboxIdx] = useState<number | null>(null);

  const visiblePhotos =
    filter === 'all'
      ? GALLERY_PHOTOS
      : GALLERY_PHOTOS.filter((photo) => photo.category === filter);

  const activePhoto: GalleryPhoto | null =
    lightboxIdx !== null ? visiblePhotos[lightboxIdx] ?? null : null;

  return (
    <div className="py-10 sm:py-14">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 space-y-10">
        <div className="flex flex-col gap-5 rounded-2xl border border-[#EAE2D6] dark:border-[#F5B800]/25 bg-gradient-to-br from-[#14100B] to-[#231A0F] p-6 sm:p-10 text-white shadow-xl lg:flex-row lg:items-center lg:justify-between">
          <div className="max-w-2xl space-y-2">
            <div className="inline-flex items-center gap-2 text-xs font-bold uppercase tracking-[0.22em] text-[#F5B800]">
              <Camera className="h-4 w-4" />
              <span>Visual Culinary Showcase</span>
            </div>
            <h1 className="font-display text-4xl font-extrabold uppercase tracking-tight sm:text-5xl">
              Pizza Paradise Gallery
            </h1>
            <p className="text-sm leading-relaxed text-stone-300">
              From bubbling stone-baked pizzas and ceramic Alfredo skillets to our Main Boulevard brick dining hall—click any photo to inspect full screen.
            </p>
          </div>
          <button
            type="button"
            onClick={onGoToMenu}
            className="btn-shimmer inline-flex items-center gap-2 self-start rounded-full bg-[#F5B800] px-6 py-3 text-xs font-bold uppercase tracking-wider text-[#14100B] hover:bg-[#E0A800] whitespace-nowrap shrink-0 cursor-pointer"
          >
            <span>Order Featured Dishes</span>
            <ArrowRight className="h-4 w-4" />
          </button>
        </div>

        {/* Category Filter Tabs */}
        <div className="flex flex-wrap items-center justify-center gap-2">
          {GALLERY_FILTERS.map((tab) => (
            <button
              key={tab.id}
              type="button"
              onClick={() => {
                setFilter(tab.id);
                setLightboxIdx(null);
              }}
              className={`rounded-full px-4 py-2 text-xs font-bold transition-all cursor-pointer ${
                filter === tab.id
                  ? 'bg-[#F5B800] text-[#14100B] shadow-md'
                  : 'bg-white dark:bg-[#17120B] border border-[#EAE2D6] dark:border-white/15 text-[#4A4238] dark:text-stone-300 hover:border-[#F5B800]'
              }`}
            >
              {tab.label}
            </button>
          ))}
        </div>

        {/* 12-Photo Animated Grid */}
        <Reveal key={filter}>
          <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {visiblePhotos.map((photo, idx) => (
              <button
                key={photo.id}
                type="button"
                onClick={() => setLightboxIdx(idx)}
                className="group flex flex-col overflow-hidden rounded-2xl border border-[#EAE2D6] dark:border-[#F5B800]/20 bg-white dark:bg-[#17120B] text-left shadow-sm transition-all duration-300 hover:-translate-y-1.5 hover:border-[#F5B800] hover:shadow-xl cursor-pointer"
              >
                <div className="relative aspect-[4/3] w-full overflow-hidden bg-[#EDE5D8] dark:bg-[#241C12]">
                  <FoodImage
                    src={photo.image}
                    alt={photo.title}
                    className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-108"
                  />
                  <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-black/75 via-transparent to-transparent opacity-0 transition-opacity duration-300 group-hover:opacity-100" />
                  <span className="pointer-events-none absolute bottom-3 right-3 rounded-full bg-[#F5B800] px-3 py-1 text-[10px] font-extrabold uppercase tracking-wider text-[#14100B] opacity-0 transition-all duration-300 translate-y-2 group-hover:opacity-100 group-hover:translate-y-0">
                    View Full Photo
                  </span>
                </div>
                <div className="p-4">
                  <div className="text-[11px] font-bold uppercase tracking-wider text-[#B45309] dark:text-[#F5B800]">
                    {photo.category}
                  </div>
                  <h2 className="mt-0.5 text-base font-bold text-[#1A1510] dark:text-white">
                    {photo.title}
                  </h2>
                  <p className="mt-1 text-xs leading-relaxed text-[#6B6257] dark:text-stone-300">
                    {photo.caption}
                  </p>
                </div>
              </button>
            ))}
          </div>
        </Reveal>
      </div>

      {/* Lightbox Modal */}
      {activePhoto && lightboxIdx !== null && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-[#090704]/90 p-4 backdrop-blur-md"
          role="dialog"
          aria-modal="true"
          onClick={() => setLightboxIdx(null)}
        >
          <div
            className="animate-modal-in relative w-full max-w-4xl overflow-hidden rounded-2xl border border-[#F5B800]/30 bg-[#14100B] text-white shadow-2xl"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="relative aspect-[16/10] w-full bg-black">
              <FoodImage
                src={activePhoto.image}
                alt={activePhoto.title}
                className="h-full w-full object-contain"
              />
              <button
                type="button"
                onClick={() => setLightboxIdx(null)}
                aria-label="Close photo"
                className="absolute right-3 top-3 flex h-10 w-10 items-center justify-center rounded-full bg-black/75 text-white hover:bg-[#F5B800] hover:text-[#14100B] cursor-pointer"
              >
                <X className="h-5 w-5" />
              </button>
              <button
                type="button"
                onClick={() =>
                  setLightboxIdx(
                    (lightboxIdx - 1 + visiblePhotos.length) % visiblePhotos.length
                  )
                }
                aria-label="Previous photo"
                className="absolute left-3 top-1/2 -translate-y-1/2 flex h-10 w-10 items-center justify-center rounded-full bg-black/70 text-white hover:bg-[#F5B800] hover:text-[#14100B] cursor-pointer"
              >
                <ChevronLeft className="h-5 w-5" />
              </button>
              <button
                type="button"
                onClick={() =>
                  setLightboxIdx((lightboxIdx + 1) % visiblePhotos.length)
                }
                aria-label="Next photo"
                className="absolute right-3 top-1/2 -translate-y-1/2 flex h-10 w-10 items-center justify-center rounded-full bg-black/70 text-white hover:bg-[#F5B800] hover:text-[#14100B] cursor-pointer"
              >
                <ChevronRight className="h-5 w-5" />
              </button>
            </div>
            <div className="flex flex-col gap-3 p-5 sm:flex-row sm:items-center sm:justify-between">
              <div>
                <div className="text-xs font-bold uppercase tracking-wider text-[#F5B800]">
                  Photo {lightboxIdx + 1} of {visiblePhotos.length} ·{' '}
                  {activePhoto.category}
                </div>
                <h3 className="font-display text-2xl font-extrabold uppercase">
                  {activePhoto.title}
                </h3>
                <p className="text-xs text-stone-300">{activePhoto.caption}</p>
              </div>
              <button
                type="button"
                onClick={() => {
                  setLightboxIdx(null);
                  onGoToMenu();
                }}
                className="btn-shimmer rounded-xl bg-[#F5B800] px-5 py-2.5 text-xs font-bold uppercase tracking-wider text-[#14100B] whitespace-nowrap shrink-0 cursor-pointer"
              >
                Order Now
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}

/* -------------------- 2. CUSTOM PIZZA BUILDER PAGE -------------------- */
interface PizzaBuilderPageProps {
  currency: CurrencyCode;
  onAddCustomized: (payload: Omit<CartItem, 'cartKey'>) => void;
  onOpenCart: () => void;
}

const SIZE_CONFIG = {
  Regular: { label: 'Regular (10")', usd: 11.49, pkr: 1290 },
  Large: { label: 'Large (13")', usd: 14.99, pkr: 1690 },
  Family: { label: 'Family (16")', usd: 18.99, pkr: 2190 },
} as const;

const CRUST_CONFIG = {
  'Classic Pan': { usd: 0, pkr: 0 },
  'Thin Crust': { usd: 0, pkr: 0 },
  'Cheese Stuffed': { usd: 1.8, pkr: 220 },
} as const;

const SAUCES = [
  'Creamy Garlic Ranch',
  'Classic Herb Tomato',
  'Smoky Hickory BBQ',
  'Spicy Tikka Masala',
];

const TOPPINGS = [
  { id: 'tikka', label: 'Tikka Chicken Cubes', usd: 1.2, pkr: 140 },
  { id: 'pepperoni', label: 'Beef Pepperoni', usd: 1.5, pkr: 170 },
  { id: 'olives', label: 'Roasted Black Olives', usd: 0.7, pkr: 80 },
  { id: 'mushrooms', label: 'Button Mushrooms', usd: 0.8, pkr: 90 },
  { id: 'jalapenos', label: 'Fresh Jalapenos', usd: 0.6, pkr: 70 },
  { id: 'mozzarella', label: 'Extra Mozzarella Pull', usd: 1.3, pkr: 150 },
];

export function PizzaBuilderPage({
  currency,
  onAddCustomized,
  onOpenCart,
}: PizzaBuilderPageProps) {
  const [size, setSize] = useState<'Regular' | 'Large' | 'Family'>('Large');
  const [crust, setCrust] = useState<
    'Classic Pan' | 'Thin Crust' | 'Cheese Stuffed'
  >('Classic Pan');
  const [sauce, setSauce] = useState(SAUCES[0]);
  const [selectedToppings, setSelectedToppings] = useState<string[]>([
    'tikka',
    'olives',
    'mozzarella',
  ]);
  const [addedBanner, setAddedBanner] = useState(false);

  const toggleTopping = (id: string) => {
    setSelectedToppings((prev) =>
      prev.includes(id) ? prev.filter((t) => t !== id) : [...prev, id]
    );
  };

  const toppingsCost = TOPPINGS.filter((t) =>
    selectedToppings.includes(t.id)
  ).reduce(
    (acc, t) => ({ usd: acc.usd + t.usd, pkr: acc.pkr + t.pkr }),
    { usd: 0, pkr: 0 }
  );

  const totalUsd =
    SIZE_CONFIG[size].usd + CRUST_CONFIG[crust].usd + toppingsCost.usd;
  const totalPkr =
    SIZE_CONFIG[size].pkr + CRUST_CONFIG[crust].pkr + toppingsCost.pkr;

  const previewImage = selectedToppings.includes('pepperoni')
    ? '/src/assets/images/pepperoni_cheese_pizza_1798624715103.jpg'
    : sauce === 'Creamy Garlic Ranch'
      ? '/assets/aistudio/unnamed__2__29121081.jpg'
      : '/assets/aistudio/unnamed__1__eec591ca.jpg';

  const handleBuildAdd = () => {
    const customPizza: MenuItem = {
      id: 'custom-paradise-pizza',
      name: 'Custom Built Paradise Pizza',
      category: 'pizzas',
      description: `${sauce} sauce with ${selectedToppings.length} toppings`,
      priceUsd: totalUsd,
      pricePkr: totalPkr,
      rating: 5.0,
      reviewCount: 45,
      image: previewImage,
      customizable: true,
      prepTime: '18 min',
    };

    const toppingLabels = TOPPINGS.filter((t) =>
      selectedToppings.includes(t.id)
    ).map((t) => t.label);

    onAddCustomized({
      item: customPizza,
      quantity: 1,
      size,
      crust,
      unitPriceUsd: totalUsd,
      unitPricePkr: totalPkr,
      notes: `${sauce} · ${toppingLabels.join(', ') || 'Cheese Only'}`,
    });

    setAddedBanner(true);
    window.setTimeout(() => setAddedBanner(false), 2400);
  };

  return (
    <div className="py-10 sm:py-14">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 space-y-10">
        <div className="text-center space-y-2">
          <div className="text-xs font-bold uppercase tracking-[0.22em] text-[#C81E1E] dark:text-[#F5B800]">
            Craft Your Own Stone-Baked Pie
          </div>
          <h1 className="font-display text-4xl font-extrabold uppercase tracking-tight text-[#1A1510] dark:text-white sm:text-5xl">
            Custom Pizza Studio
          </h1>
          <p className="mx-auto max-w-xl text-sm text-[#6B6257] dark:text-stone-300">
            Choose your size, hand-stretched crust, house sauce base, and toppings baked live in our brick oven.
          </p>
        </div>

        <div className="grid grid-cols-1 gap-8 lg:grid-cols-12 items-start">
          {/* Left Sticky Live Visual Preview */}
          <div className="lg:col-span-5 lg:sticky lg:top-24 rounded-2xl border border-[#EAE2D6] dark:border-[#F5B800]/25 bg-[#14100B] p-6 text-white shadow-xl space-y-5">
            <div className="animate-float-slow relative aspect-[4/3] w-full overflow-hidden rounded-2xl border border-[#F5B800]/35">
              <FoodImage
                key={previewImage}
                src={previewImage}
                alt="Your custom built pizza preview"
                className="animate-spotlight-reveal h-full w-full object-cover"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/85 via-transparent to-transparent" />
              <div className="absolute bottom-3 left-4 right-4 flex items-end justify-between">
                <div>
                  <div className="text-[11px] font-bold uppercase tracking-wider text-[#F5B800]">
                    {size} · {crust}
                  </div>
                  <div className="font-display text-2xl font-extrabold uppercase">
                    Your Creation
                  </div>
                </div>
                <div className="text-2xl font-extrabold tabular-nums text-[#F5B800]">
                  {formatPrice(totalUsd, totalPkr, currency)}
                </div>
              </div>
            </div>

            <div className="space-y-2 text-xs text-stone-300">
              <div className="flex justify-between border-b border-white/10 pb-2">
                <span>Sauce Base</span>
                <span className="font-bold text-white">{sauce}</span>
              </div>
              <div className="flex justify-between border-b border-white/10 pb-2">
                <span>Selected Toppings</span>
                <span className="font-bold text-[#F5B800]">
                  {selectedToppings.length} active
                </span>
              </div>
              <div className="text-[11px] text-stone-400">
                {TOPPINGS.filter((t) => selectedToppings.includes(t.id))
                  .map((t) => t.label)
                  .join(' · ') || 'Classic mozzarella cheese base'}
              </div>
            </div>

            <div className="flex flex-col gap-2.5 sm:flex-row">
              <button
                type="button"
                onClick={handleBuildAdd}
                className="btn-shimmer flex flex-1 items-center justify-center gap-2 rounded-xl bg-[#F5B800] px-5 py-3 text-xs font-extrabold uppercase tracking-wider text-[#14100B] hover:bg-[#E0A800] cursor-pointer"
              >
                <Sparkles className="h-4 w-4" />
                <span>{addedBanner ? 'Added to Cart!' : 'Bake & Add to Cart'}</span>
              </button>
              <button
                type="button"
                onClick={onOpenCart}
                className="inline-flex items-center justify-center gap-2 rounded-xl border border-white/25 bg-[#1D1710] px-4 py-3 text-xs font-bold text-white hover:border-[#F5B800] hover:text-[#F5B800] cursor-pointer"
              >
                <ShoppingBag className="h-4 w-4" />
                <span>View Cart</span>
              </button>
            </div>
          </div>

          {/* Right Builder Controls */}
          <div className="lg:col-span-7 space-y-6 rounded-2xl border border-[#EAE2D6] dark:border-[#F5B800]/20 bg-white dark:bg-[#17120B] p-6 shadow-sm">
            {/* Step 1: Size */}
            <div>
              <h2 className="font-display text-2xl font-extrabold uppercase text-[#1A1510] dark:text-white">
                01. Select Pizza Size
              </h2>
              <div className="mt-3 grid grid-cols-1 gap-3 sm:grid-cols-3">
                {(['Regular', 'Large', 'Family'] as const).map((s) => (
                  <button
                    key={s}
                    type="button"
                    onClick={() => setSize(s)}
                    className={`rounded-xl border p-3.5 text-left transition-all cursor-pointer ${
                      size === s
                        ? 'border-[#F5B800] bg-[#FEF3C7]/60 dark:bg-[#F5B800]/15'
                        : 'border-[#E5DDD0] dark:border-white/15 hover:border-[#F5B800]'
                    }`}
                  >
                    <div className="text-sm font-bold text-[#1A1510] dark:text-white">
                      {SIZE_CONFIG[s].label}
                    </div>
                    <div className="mt-1 text-xs font-bold tabular-nums text-[#B45309] dark:text-[#F5B800]">
                      {formatPrice(
                        SIZE_CONFIG[s].usd,
                        SIZE_CONFIG[s].pkr,
                        currency
                      )}
                    </div>
                  </button>
                ))}
              </div>
            </div>

            {/* Step 2: Crust */}
            <div>
              <h2 className="font-display text-2xl font-extrabold uppercase text-[#1A1510] dark:text-white">
                02. Choose Your Crust
              </h2>
              <div className="mt-3 grid grid-cols-1 gap-3 sm:grid-cols-3">
                {(
                  ['Classic Pan', 'Thin Crust', 'Cheese Stuffed'] as const
                ).map((c) => (
                  <button
                    key={c}
                    type="button"
                    onClick={() => setCrust(c)}
                    className={`rounded-xl border p-3.5 text-left transition-all cursor-pointer ${
                      crust === c
                        ? 'border-[#F5B800] bg-[#FEF3C7]/60 dark:bg-[#F5B800]/15'
                        : 'border-[#E5DDD0] dark:border-white/15 hover:border-[#F5B800]'
                    }`}
                  >
                    <div className="text-sm font-bold text-[#1A1510] dark:text-white">
                      {c}
                    </div>
                    <div className="mt-1 text-xs font-medium tabular-nums text-[#6B6257] dark:text-stone-400">
                      {CRUST_CONFIG[c].usd === 0
                        ? 'Included'
                        : `+ ${formatPrice(CRUST_CONFIG[c].usd, CRUST_CONFIG[c].pkr, currency)}`}
                    </div>
                  </button>
                ))}
              </div>
            </div>

            {/* Step 3: Sauce */}
            <div>
              <h2 className="font-display text-2xl font-extrabold uppercase text-[#1A1510] dark:text-white">
                03. Signature Sauce Base
              </h2>
              <div className="mt-3 grid grid-cols-2 gap-3">
                {SAUCES.map((s) => (
                  <button
                    key={s}
                    type="button"
                    onClick={() => setSauce(s)}
                    className={`rounded-xl border px-4 py-3 text-left text-xs font-bold transition-all cursor-pointer ${
                      sauce === s
                        ? 'border-[#F5B800] bg-[#F5B800] text-[#14100B]'
                        : 'border-[#E5DDD0] dark:border-white/15 text-[#1A1510] dark:text-white hover:border-[#F5B800]'
                    }`}
                  >
                    {s}
                  </button>
                ))}
              </div>
            </div>

            {/* Step 4: Toppings */}
            <div>
              <h2 className="font-display text-2xl font-extrabold uppercase text-[#1A1510] dark:text-white">
                04. Layer Fresh Toppings
              </h2>
              <div className="mt-3 grid grid-cols-1 gap-2.5 sm:grid-cols-2">
                {TOPPINGS.map((t) => {
                  const active = selectedToppings.includes(t.id);
                  return (
                    <button
                      key={t.id}
                      type="button"
                      onClick={() => toggleTopping(t.id)}
                      className={`flex items-center justify-between rounded-xl border px-3.5 py-3 text-left transition-all cursor-pointer ${
                        active
                          ? 'border-[#F5B800] bg-[#FEF3C7]/55 dark:bg-[#F5B800]/15'
                          : 'border-[#E5DDD0] dark:border-white/15 hover:border-[#F5B800]'
                      }`}
                    >
                      <span className="flex items-center gap-2 text-xs font-bold text-[#1A1510] dark:text-white">
                        <span
                          className={`flex h-5 w-5 items-center justify-center rounded-md ${
                            active
                              ? 'bg-[#F5B800] text-[#14100B]'
                              : 'border border-[#D5CAB8] dark:border-white/25'
                          }`}
                        >
                          {active && <Check className="h-3.5 w-3.5" />}
                        </span>
                        {t.label}
                      </span>
                      <span className="text-xs font-bold tabular-nums text-[#B45309] dark:text-[#F5B800]">
                        +{formatPrice(t.usd, t.pkr, currency)}
                      </span>
                    </button>
                  );
                })}
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

/* -------------------- 3. PASTA, FRIES & SHAKES PAGE -------------------- */
interface PastaShakesPageProps {
  currency: CurrencyCode;
  onAddToCart: (item: MenuItem) => void;
  onSelectItem: (item: MenuItem) => void;
}

export function PastaShakesPage({
  currency,
  onAddToCart,
  onSelectItem,
}: PastaShakesPageProps) {
  const featuredItems = MENU_ITEMS.filter(
    (item) => item.category === 'sides' || item.id === 'golden-french-fries'
  );

  return (
    <div className="py-10 sm:py-14">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 space-y-10">
        <div className="grid grid-cols-1 overflow-hidden rounded-2xl border border-[#EAE2D6] dark:border-[#F5B800]/25 bg-[#14100B] text-white shadow-xl lg:grid-cols-12 items-stretch">
          <div className="p-6 sm:p-10 lg:col-span-6 flex flex-col justify-center space-y-4">
            <div className="text-xs font-bold uppercase tracking-[0.22em] text-[#F5B800]">
              Oven Skillets · Cheesy Lasagna · Loaded Trays
            </div>
            <h1 className="font-display text-4xl font-extrabold uppercase tracking-tight sm:text-5xl">
              Baked Pasta &amp; Loaded Fries
            </h1>
            <p className="text-sm leading-relaxed text-stone-300">
              Complete your pizza feast with bubbling ceramic-baked Alfredo penne, cheesy lasagna, crispy zinger loaded fries, and warm garlic rolls.
            </p>
          </div>
          <div className="relative min-h-[240px] lg:col-span-6">
            <FoodImage
              src="/src/assets/images/creamy_alfredo_pasta_1798624716863.jpg"
              alt="Oven-baked Alfredo pasta skillet"
              className="h-full w-full object-cover"
            />
          </div>
        </div>

        <Reveal>
          <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {featuredItems.map((item) => (
              <MenuCard
                key={item.id}
                item={item}
                currency={currency}
                onAddToCart={onAddToCart}
                onSelectItem={onSelectItem}
              />
            ))}
          </div>
        </Reveal>
      </div>
    </div>
  );
}

/* -------------------- 4. PARTY CATERING PAGE -------------------- */
interface CateringPageProps {
  currency: CurrencyCode;
}

const PACKAGES = [
  {
    id: 'birthday',
    name: 'Birthday Celebration Box',
    guests: '10–14 Guests',
    priceUsd: 59,
    pricePkr: 6900,
    includes:
      '4 Large Stone-Baked Pizzas · 24 BBQ Wings · 2 Trays Loaded Fries · Garlic Rolls & Dips',
  },
  {
    id: 'family',
    name: 'Grand Family Reunion',
    guests: '20–25 Guests',
    priceUsd: 109,
    pricePkr: 12800,
    includes:
      '7 Large Pizzas · 3 Alfredo Pasta Skillets · 12 Stuffed Wraps · Crown Burger Platter',
  },
  {
    id: 'corporate',
    name: 'Corporate Team Feast',
    guests: '35–45 Guests',
    priceUsd: 179,
    pricePkr: 21000,
    includes:
      '12 Large Pizzas · 40 Grilled Wings · 15 Zinger Burgers · 6 Baked Lasagnas · Loaded Fries',
  },
];

export function CateringPage({ currency }: CateringPageProps) {
  const [guestCount, setGuestCount] = useState(18);
  const [eventDate, setEventDate] = useState('');
  const [phone, setPhone] = useState('');
  const [booked, setBooked] = useState(false);

  const estimatedUsd = Math.round(guestCount * 5.2);
  const estimatedPkr = Math.round(guestCount * 620);

  const handleBook = (e: FormEvent) => {
    e.preventDefault();
    if (!phone.trim()) return;
    setBooked(true);
    setPhone('');
  };

  return (
    <div className="py-10 sm:py-14">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 space-y-12">
        <div className="relative overflow-hidden rounded-2xl border border-[#EAE2D6] dark:border-[#F5B800]/25 bg-[#14100B] text-white shadow-xl">
          <div className="grid grid-cols-1 lg:grid-cols-12 items-stretch">
            <div className="p-6 sm:p-10 lg:col-span-6 space-y-4 flex flex-col justify-center">
              <div className="inline-flex items-center gap-2 text-xs font-bold uppercase tracking-[0.22em] text-[#F5B800]">
                <PartyPopper className="h-4 w-4" />
                <span>Birthdays · Family Nights · Corporate Events</span>
              </div>
              <h1 className="font-display text-4xl font-extrabold uppercase tracking-tight sm:text-5xl">
                Party &amp; Event Catering
              </h1>
              <p className="text-sm leading-relaxed text-stone-300">
                Reserve our decorated celebration dining lounge on Main Boulevard or let our kitchen cater your gathering anywhere in Faisalabad.
              </p>
            </div>
            <div className="relative min-h-[250px] lg:col-span-6">
              <FoodImage
                src={KITCHEN_IMAGE_FEAST}
                alt="Family party pizza feast spread"
                className="h-full w-full object-cover"
              />
            </div>
          </div>
        </div>

        {/* 3 Party Tiers */}
        <div className="grid grid-cols-1 gap-6 md:grid-cols-3">
          {PACKAGES.map((pkg) => (
            <div
              key={pkg.id}
              className="flex flex-col justify-between rounded-2xl border border-[#EAE2D6] dark:border-[#F5B800]/20 bg-white dark:bg-[#17120B] p-6 shadow-sm transition-transform duration-200 hover:-translate-y-1 hover:border-[#F5B800]"
            >
              <div className="space-y-3">
                <div className="inline-flex items-center gap-1.5 text-xs font-bold uppercase tracking-wider text-[#B45309] dark:text-[#F5B800]">
                  <Users className="h-4 w-4" />
                  <span>{pkg.guests}</span>
                </div>
                <h2 className="font-display text-3xl font-extrabold uppercase text-[#1A1510] dark:text-white">
                  {pkg.name}
                </h2>
                <p className="text-xs leading-relaxed text-[#6B6257] dark:text-stone-300">
                  {pkg.includes}
                </p>
              </div>
              <div className="mt-5 border-t border-[#EAE2D6] dark:border-white/10 pt-4 text-2xl font-extrabold tabular-nums text-[#B45309] dark:text-[#F5B800]">
                {formatPrice(pkg.priceUsd, pkg.pricePkr, currency)}
              </div>
            </div>
          ))}
        </div>

        {/* Interactive Quote Calculator */}
        <div className="rounded-2xl border border-[#EAE2D6] dark:border-[#F5B800]/25 bg-white dark:bg-[#17120B] p-6 sm:p-8 shadow-sm">
          {booked ? (
            <div className="py-8 text-center space-y-3">
              <CheckCircle2 className="mx-auto h-12 w-12 text-emerald-500" />
              <h2 className="font-display text-3xl font-extrabold uppercase text-[#1A1510] dark:text-white">
                Catering Request Logged
              </h2>
              <p className="text-sm text-[#6B6257] dark:text-stone-300">
                Our events manager will contact you within 30 minutes to finalize your menu for {guestCount} guests.
              </p>
              <button
                type="button"
                onClick={() => setBooked(false)}
                className="rounded-xl bg-[#F5B800] px-5 py-2.5 text-xs font-bold uppercase tracking-wider text-[#14100B] cursor-pointer"
              >
                Plan Another Event
              </button>
            </div>
          ) : (
            <form
              onSubmit={handleBook}
              className="grid grid-cols-1 gap-6 lg:grid-cols-12 items-end"
            >
              <div className="lg:col-span-5 space-y-2">
                <label className="block text-xs font-bold uppercase tracking-wider text-[#6B6257] dark:text-stone-400">
                  Guest Count: <span className="text-[#B45309] dark:text-[#F5B800]">{guestCount} Guests</span>
                </label>
                <input
                  type="range"
                  min={8}
                  max={60}
                  value={guestCount}
                  onChange={(e) => setGuestCount(Number(e.target.value))}
                  className="w-full accent-[#F5B800]"
                />
                <div className="text-sm font-bold tabular-nums text-[#1A1510] dark:text-white">
                  Estimated Custom Quote:{' '}
                  <span className="text-[#B45309] dark:text-[#F5B800]">
                    {formatPrice(estimatedUsd, estimatedPkr, currency)}
                  </span>
                </div>
              </div>

              <div className="lg:col-span-2">
                <label className="mb-1 block text-xs font-semibold uppercase tracking-wider text-[#6B6257] dark:text-stone-400">
                  Event Date
                </label>
                <input
                  type="date"
                  value={eventDate}
                  onChange={(e) => setEventDate(e.target.value)}
                  className="w-full rounded-lg border border-[#E5DDD0] dark:border-white/15 bg-[#FAF6F0] dark:bg-[#110D08] px-3 py-2.5 text-xs text-[#1A1510] dark:text-white"
                />
              </div>

              <div className="lg:col-span-3">
                <label className="mb-1 block text-xs font-semibold uppercase tracking-wider text-[#6B6257] dark:text-stone-400">
                  Contact Phone
                </label>
                <input
                  type="tel"
                  required
                  value={phone}
                  onChange={(e) => setPhone(e.target.value)}
                  placeholder="+92 300 1234567"
                  className="w-full rounded-lg border border-[#E5DDD0] dark:border-white/15 bg-[#FAF6F0] dark:bg-[#110D08] px-3 py-2.5 text-sm text-[#1A1510] dark:text-white"
                />
              </div>

              <div className="lg:col-span-2">
                <button
                  type="submit"
                  className="btn-shimmer flex w-full items-center justify-center gap-2 rounded-xl bg-[#F5B800] py-3 text-xs font-extrabold uppercase tracking-wider text-[#14100B] hover:bg-[#E0A800] cursor-pointer"
                >
                  <Calendar className="h-4 w-4" />
                  <span>Book Quote</span>
                </button>
              </div>
            </form>
          )}
        </div>
      </div>
    </div>
  );
}

/* -------------------- 5. GUEST REVIEWS PAGE -------------------- */
interface ReviewsPageProps {
  reviews: CustomerReview[];
  onAddReview: (review: CustomerReview) => void;
}

export function ReviewsPage({ reviews, onAddReview }: ReviewsPageProps) {
  const [author, setAuthor] = useState('');
  const [area, setArea] = useState('Peoples Colony, Faisalabad');
  const [dish, setDish] = useState('Special Ranch Pizza');
  const [rating, setRating] = useState(5);
  const [comment, setComment] = useState('');

  const avgRating = (
    reviews.reduce((sum, r) => sum + r.rating, 0) / Math.max(1, reviews.length)
  ).toFixed(1);

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    if (!author.trim() || !comment.trim()) return;
    onAddReview({
      id: `rev-${Date.now()}`,
      author: author.trim(),
      area,
      dish,
      rating,
      comment: comment.trim(),
      date: 'Just now',
    });
    setAuthor('');
    setComment('');
  };

  return (
    <div className="py-10 sm:py-14">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 space-y-10">
        <div className="flex flex-col gap-4 rounded-2xl border border-[#EAE2D6] dark:border-[#F5B800]/25 bg-white dark:bg-[#17120B] p-6 sm:flex-row sm:items-center sm:justify-between shadow-sm">
          <div>
            <div className="text-xs font-bold uppercase tracking-[0.2em] text-[#C81E1E] dark:text-[#F5B800]">
              Faisalabad Diner Feedback
            </div>
            <h1 className="mt-1 font-display text-4xl font-extrabold uppercase text-[#1A1510] dark:text-white">
              Verified Guest Reviews
            </h1>
          </div>
          <div className="flex items-center gap-3 rounded-xl bg-[#FAF6F0] dark:bg-[#110D08] px-5 py-3 border border-[#EAE2D6] dark:border-white/10">
            <Star className="h-7 w-7 fill-[#F5B800] text-[#F5B800]" />
            <div>
              <div className="text-2xl font-extrabold tabular-nums text-[#1A1510] dark:text-white">
                {avgRating} / 5.0
              </div>
              <div className="text-xs text-[#6B6257] dark:text-stone-400">
                Based on {reviews.length} reviews
              </div>
            </div>
          </div>
        </div>

        <div className="grid grid-cols-1 gap-8 lg:grid-cols-12">
          <div className="lg:col-span-7 grid grid-cols-1 gap-4 sm:grid-cols-2">
            {reviews.map((rev) => (
              <div
                key={rev.id}
                className="flex flex-col overflow-hidden rounded-2xl border border-[#EAE2D6] dark:border-[#F5B800]/20 bg-white dark:bg-[#17120B] shadow-sm transition-transform duration-200 hover:-translate-y-1"
              >
                {rev.image && (
                  <div className="aspect-[16/9] w-full overflow-hidden bg-[#EDE5D8]">
                    <FoodImage
                      src={rev.image}
                      alt={rev.dish}
                      className="h-full w-full object-cover"
                    />
                  </div>
                )}
                <div className="flex-1 p-5 space-y-2.5">
                  <div className="flex items-center justify-between">
                    <div className="flex items-center gap-0.5 text-[#F5B800]">
                      {Array.from({ length: rev.rating }).map((_, idx) => (
                        <Star key={idx} className="h-3.5 w-3.5 fill-current" />
                      ))}
                    </div>
                    <span className="text-[11px] text-[#6B6257] dark:text-stone-400">
                      {rev.date}
                    </span>
                  </div>
                  <p className="text-xs leading-relaxed text-[#4A4238] dark:text-stone-300">
                    &ldquo;{rev.comment}&rdquo;
                  </p>
                  <div className="pt-2 border-t border-[#EAE2D6] dark:border-white/10 text-xs">
                    <div className="font-bold text-[#1A1510] dark:text-white">
                      {rev.author}
                    </div>
                    <div className="text-[11px] text-[#6B6257] dark:text-stone-400">
                      {rev.area} · Ordered {rev.dish}
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>

          <div className="lg:col-span-5">
            <form
              onSubmit={handleSubmit}
              className="rounded-2xl border border-[#EAE2D6] dark:border-[#F5B800]/25 bg-white dark:bg-[#17120B] p-6 space-y-4 shadow-sm"
            >
              <h2 className="font-display text-2xl font-extrabold uppercase text-[#1A1510] dark:text-white">
                Write a Review
              </h2>
              <div>
                <label className="mb-1 block text-xs font-semibold uppercase tracking-wider text-[#6B6257] dark:text-stone-400">
                  Your Name
                </label>
                <input
                  type="text"
                  required
                  value={author}
                  onChange={(e) => setAuthor(e.target.value)}
                  placeholder="Ali Raza"
                  className="w-full rounded-lg border border-[#E5DDD0] dark:border-white/15 bg-[#FAF6F0] dark:bg-[#110D08] px-3.5 py-2.5 text-sm text-[#1A1510] dark:text-white"
                />
              </div>
              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="mb-1 block text-xs font-semibold uppercase tracking-wider text-[#6B6257] dark:text-stone-400">
                    Area
                  </label>
                  <input
                    type="text"
                    value={area}
                    onChange={(e) => setArea(e.target.value)}
                    className="w-full rounded-lg border border-[#E5DDD0] dark:border-white/15 bg-[#FAF6F0] dark:bg-[#110D08] px-3 py-2 text-xs text-[#1A1510] dark:text-white"
                  />
                </div>
                <div>
                  <label className="mb-1 block text-xs font-semibold uppercase tracking-wider text-[#6B6257] dark:text-stone-400">
                    Rating
                  </label>
                  <select
                    value={rating}
                    onChange={(e) => setRating(Number(e.target.value))}
                    className="w-full rounded-lg border border-[#E5DDD0] dark:border-white/15 bg-[#FAF6F0] dark:bg-[#110D08] px-3 py-2 text-xs text-[#1A1510] dark:text-white"
                  >
                    <option value={5}>5 Stars</option>
                    <option value={4}>4 Stars</option>
                    <option value={3}>3 Stars</option>
                  </select>
                </div>
              </div>
              <div>
                <label className="mb-1 block text-xs font-semibold uppercase tracking-wider text-[#6B6257] dark:text-stone-400">
                  Favorite Dish
                </label>
                <select
                  value={dish}
                  onChange={(e) => setDish(e.target.value)}
                  className="w-full rounded-lg border border-[#E5DDD0] dark:border-white/15 bg-[#FAF6F0] dark:bg-[#110D08] px-3 py-2.5 text-xs text-[#1A1510] dark:text-white"
                >
                  {MENU_ITEMS.map((item) => (
                    <option key={item.id} value={item.name}>
                      {item.name}
                    </option>
                  ))}
                </select>
              </div>
              <div>
                <label className="mb-1 block text-xs font-semibold uppercase tracking-wider text-[#6B6257] dark:text-stone-400">
                  Your Review
                </label>
                <textarea
                  rows={3}
                  required
                  value={comment}
                  onChange={(e) => setComment(e.target.value)}
                  placeholder="How was the crust, toppings, or delivery?"
                  className="w-full rounded-lg border border-[#E5DDD0] dark:border-white/15 bg-[#FAF6F0] dark:bg-[#110D08] px-3.5 py-2.5 text-sm text-[#1A1510] dark:text-white"
                />
              </div>
              <button
                type="submit"
                className="btn-shimmer flex w-full items-center justify-center gap-2 rounded-xl bg-[#F5B800] py-3 text-xs font-extrabold uppercase tracking-wider text-[#14100B] hover:bg-[#E0A800] cursor-pointer"
              >
                <Plus className="h-4 w-4" />
                <span>Publish Review</span>
              </button>
            </form>
          </div>
        </div>
      </div>
    </div>
  );
}

/* -------------------- 6. DELIVERY ZONES & FAQ PAGE -------------------- */
interface DeliveryFaqPageProps {
  currency: CurrencyCode;
  onOrderNow: () => void;
}

export function DeliveryFaqPage({
  currency,
  onOrderNow,
}: DeliveryFaqPageProps) {
  const [selectedZoneId, setSelectedZoneId] = useState(DELIVERY_ZONES[0].id);
  const [openFaqId, setOpenFaqId] = useState<string>(FAQ_ITEMS[0].id);

  const activeZone =
    DELIVERY_ZONES.find((z) => z.id === selectedZoneId) ?? DELIVERY_ZONES[0];

  return (
    <div className="py-10 sm:py-14">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 space-y-12">
        {/* Hero Kitchen Oven Card */}
        <div className="grid grid-cols-1 overflow-hidden rounded-2xl border border-[#EAE2D6] dark:border-[#F5B800]/25 bg-[#14100B] text-white shadow-xl lg:grid-cols-12 items-stretch">
          <div className="p-6 sm:p-10 lg:col-span-6 space-y-4 flex flex-col justify-center">
            <div className="inline-flex items-center gap-2 text-xs font-bold uppercase tracking-[0.22em] text-[#F5B800]">
              <Truck className="h-4 w-4" />
              <span>Faisalabad Dispatch · Until 2:00 AM</span>
            </div>
            <h1 className="font-display text-4xl font-extrabold uppercase tracking-tight sm:text-5xl">
              Delivery Zones &amp; Kitchen FAQ
            </h1>
            <p className="text-sm leading-relaxed text-stone-300">
              Select your Faisalabad area below to check real delivery ETA from our blazing stone-oven kitchen on Main Boulevard.
            </p>
            <button
              type="button"
              onClick={onOrderNow}
              className="btn-shimmer inline-flex items-center gap-2 self-start rounded-full bg-[#F5B800] px-6 py-3 text-xs font-extrabold uppercase tracking-wider text-[#14100B] cursor-pointer"
            >
              <Utensils className="h-4 w-4" />
              <span>Start Delivery Order</span>
            </button>
          </div>
          <div className="relative min-h-[240px] lg:col-span-6">
            <FoodImage
              src={KITCHEN_IMAGE_OVEN}
              alt="Pizza Paradise blazing stone brick oven kitchen"
              className="h-full w-full object-cover"
            />
          </div>
        </div>

        {/* Interactive Zone Picker */}
        <div className="grid grid-cols-1 gap-6 lg:grid-cols-12">
          <div className="lg:col-span-7 grid grid-cols-1 gap-3 sm:grid-cols-2">
            {DELIVERY_ZONES.map((zone) => {
              const selected = zone.id === activeZone.id;
              return (
                <button
                  key={zone.id}
                  type="button"
                  onClick={() => setSelectedZoneId(zone.id)}
                  className={`rounded-2xl border p-4 text-left transition-all cursor-pointer ${
                    selected
                      ? 'border-[#F5B800] bg-[#FEF3C7]/60 dark:bg-[#F5B800]/15 shadow-sm'
                      : 'border-[#EAE2D6] dark:border-white/15 bg-white dark:bg-[#17120B] hover:border-[#F5B800]'
                  }`}
                >
                  <div className="flex items-center justify-between text-xs font-bold uppercase tracking-wider text-[#B45309] dark:text-[#F5B800]">
                    <span>{zone.status}</span>
                    <span className="tabular-nums">{zone.etaMinutes}</span>
                  </div>
                  <div className="mt-1 text-sm font-bold text-[#1A1510] dark:text-white">
                    {zone.name}
                  </div>
                </button>
              );
            })}
          </div>

          <div className="lg:col-span-5 rounded-2xl border border-[#EAE2D6] dark:border-[#F5B800]/25 bg-white dark:bg-[#17120B] p-6 space-y-4 shadow-sm">
            <div className="flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-[#B45309] dark:text-[#F5B800]">
              <MapPin className="h-4 w-4" />
              <span>Zone Details</span>
            </div>
            <h2 className="font-display text-3xl font-extrabold uppercase text-[#1A1510] dark:text-white">
              {activeZone.name}
            </h2>
            <div className="space-y-2.5 text-sm text-[#4A4238] dark:text-stone-300">
              <div className="flex items-center justify-between border-b border-[#EAE2D6] dark:border-white/10 pb-2">
                <span className="flex items-center gap-2">
                  <Clock className="h-4 w-4 text-[#F5B800]" />
                  Estimated Delivery
                </span>
                <span className="font-bold tabular-nums text-[#1A1510] dark:text-white">
                  {activeZone.etaMinutes}
                </span>
              </div>
              <div className="flex items-center justify-between border-b border-[#EAE2D6] dark:border-white/10 pb-2">
                <span className="flex items-center gap-2">
                  <Flame className="h-4 w-4 text-[#F5B800]" />
                  Free Delivery Threshold
                </span>
                <span className="font-bold tabular-nums text-[#B45309] dark:text-[#F5B800]">
                  {formatPrice(
                    activeZone.freeThresholdUsd,
                    activeZone.freeThresholdPkr,
                    currency
                  )}
                </span>
              </div>
            </div>
          </div>
        </div>

        {/* FAQ Accordions */}
        <div className="space-y-4">
          <h2 className="font-display text-3xl font-extrabold uppercase text-[#1A1510] dark:text-white">
            Frequently Asked Questions
          </h2>
          <div className="space-y-3">
            {FAQ_ITEMS.map((faq) => {
              const isOpen = openFaqId === faq.id;
              return (
                <div
                  key={faq.id}
                  className="overflow-hidden rounded-2xl border border-[#EAE2D6] dark:border-[#F5B800]/20 bg-white dark:bg-[#17120B]"
                >
                  <button
                    type="button"
                    onClick={() => setOpenFaqId(isOpen ? '' : faq.id)}
                    aria-expanded={isOpen}
                    className="flex w-full items-center justify-between gap-4 px-5 py-4 text-left text-sm font-bold text-[#1A1510] dark:text-white cursor-pointer"
                  >
                    <span>{faq.question}</span>
                    <ChevronDown
                      className={`h-4 w-4 shrink-0 text-[#F5B800] transition-transform duration-200 ${
                        isOpen ? 'rotate-180' : ''
                      }`}
                    />
                  </button>
                  {isOpen && (
                    <div className="border-t border-[#EAE2D6] dark:border-white/10 px-5 py-4 text-xs leading-relaxed text-[#574F45] dark:text-stone-300">
                      {faq.answer}
                    </div>
                  )}
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </div>
  );
}
