import { useEffect, useMemo, useRef, useState, type MouseEvent } from 'react';
import { ArrowRight, Leaf, ShieldCheck, ShoppingBag, Truck } from 'lucide-react';
import { formatPrice, MENU_ITEMS, RESTAURANT_INFO } from '../data/menuData';
import { CurrencyCode, MenuItem } from '../types/menu';
import { FoodImage } from './FoodImage';

interface HeroSectionProps {
  currency: CurrencyCode;
  onOrderNow: () => void;
  onExploreMenu: () => void;
  onSelectItem: (item: MenuItem) => void;
}

const VALUE_PILLARS = [
  {
    icon: Leaf,
    title: 'Fresh Ingredients',
    description: 'Always Fresh',
    tint: 'bg-emerald-50 text-emerald-600 border-emerald-200/70',
  },
  {
    icon: ShieldCheck,
    title: 'Hygienic & Safe',
    description: '100% Stone-Baked Quality',
    tint: 'bg-amber-50 text-amber-600 border-amber-200/70',
  },
  {
    icon: Truck,
    title: 'Free Home Delivery',
    description: 'Hot & On Time',
    tint: 'bg-sky-50 text-sky-600 border-sky-200/70',
  },
  {
    icon: ShoppingBag,
    title: 'Easy Online Ordering',
    description: 'Just a Click Away',
    tint: 'bg-rose-50 text-rose-600 border-rose-200/70',
  },
];

const TICKER_ITEMS = [
  'Special Ranch Pizza',
  'Stone-Oven Pepperoni Pull',
  'Chicken Alfredo Skillet',
  'Loaded Zinger Fries',
  'Smoky Grilled BBQ Wings',
  'Crown Burger Feast',
  'Free Home Delivery · Faisalabad',
  'Cash on Delivery',
];

const SPOTLIGHT_IDS = [
  'special-ranch-pizza',
  'pepperoni-cheese-pizza',
  'creamy-alfredo-skillet',
  'loaded-zinger-fries',
  'rolls-wings-combo',
  'crown-burger-feast',
];

export function HeroSection({
  currency,
  onOrderNow,
  onExploreMenu,
  onSelectItem,
}: HeroSectionProps) {
  const spotlightItems = useMemo(
    () =>
      SPOTLIGHT_IDS.map((id) => MENU_ITEMS.find((item) => item.id === id)).filter(
        (item): item is MenuItem => Boolean(item)
      ),
    []
  );

  const [activeIdx, setActiveIdx] = useState(0);
  const [isPaused, setIsPaused] = useState(false);
  const [tilt, setTilt] = useState({ rx: 0, ry: 0 });
  const stageRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (isPaused || spotlightItems.length <= 1) return;
    const timer = window.setInterval(() => {
      setActiveIdx((prev) => (prev + 1) % spotlightItems.length);
    }, 3600);
    return () => window.clearInterval(timer);
  }, [isPaused, spotlightItems.length]);

  const handleMouseMove = (e: MouseEvent<HTMLDivElement>) => {
    if (!stageRef.current) return;
    const rect = stageRef.current.getBoundingClientRect();
    const x = (e.clientX - rect.left) / rect.width - 0.5;
    const y = (e.clientY - rect.top) / rect.height - 0.5;
    setTilt({
      rx: Number((-y * 10).toFixed(2)),
      ry: Number((x * 12).toFixed(2)),
    });
  };

  const handleMouseLeave = () => {
    setIsPaused(false);
    setTilt({ rx: 0, ry: 0 });
  };

  const total = spotlightItems.length;
  const activeItem = spotlightItems[activeIdx] ?? spotlightItems[0];
  const topLeftItem = spotlightItems[(activeIdx - 1 + total) % total];
  const topRightItem = spotlightItems[(activeIdx + 1) % total];
  const bottomRightItem = spotlightItems[(activeIdx + 2) % total];

  return (
    <section id="home" className="relative bg-[#FAF6F0] dark:bg-[#0B0805]">
      {/* Dark Espresso Hero Stage with Crisp Moody Food Backdrop */}
      <div className="relative overflow-hidden bg-[#0F0C08] pt-8 pb-20 sm:pt-12 sm:pb-24">
        {/* Background Food Photo Layer visible behind right spotlight */}
        <div aria-hidden="true" className="pointer-events-none absolute inset-0 overflow-hidden">
          <img
            src="/assets/aistudio/unnamed__4__25415244.jpg"
            alt=""
            referrerPolicy="no-referrer"
            className="h-full w-full object-cover object-right opacity-45 scale-105"
          />
          <div className="absolute inset-0 bg-gradient-to-r from-[#0F0C08] via-[#0F0C08]/88 to-[#0F0C08]/45" />
          <div className="absolute inset-0 bg-gradient-to-t from-[#0F0C08] via-transparent to-[#0F0C08]/65" />
        </div>

        {/* Warm Golden Ambient Glow */}
        <div
          aria-hidden="true"
          className="animate-ember-glow pointer-events-none absolute -top-20 right-12 h-[480px] w-[520px] rounded-full bg-[#F5B800]/18 blur-[130px]"
        />

        <div className="relative z-10 mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 items-center gap-10 lg:grid-cols-12 lg:gap-8">
            {/* Left Focal Copy */}
            <div className="lg:col-span-6 space-y-5">
              <div className="animate-hero-enter text-xs font-bold uppercase tracking-[0.22em] text-[#F5B800]">
                Hot Pizza · Happy Moments · Stone-Baked Kitchen
              </div>

              <h1 className="animate-hero-enter font-display text-5xl font-extrabold uppercase leading-[0.95] tracking-tight text-white sm:text-6xl lg:text-[4.5rem] [text-wrap:balance]">
                {RESTAURANT_INFO.heroHeadlineTop}
                <span className="block text-[#F5B800]">
                  {RESTAURANT_INFO.heroHeadlineAccent}
                </span>
              </h1>

              <p className="animate-hero-enter-delay-1 max-w-lg text-base leading-relaxed text-stone-200 sm:text-lg">
                {RESTAURANT_INFO.heroDescription}
              </p>

              {/* Category highlight bar */}
              <div className="animate-hero-enter-delay-1 inline-flex flex-wrap items-center gap-x-2.5 gap-y-1 rounded-md bg-[#F5B800] px-3.5 py-1.5 text-xs font-bold text-[#14100B]">
                <span>Pizzas</span>
                <span aria-hidden="true">·</span>
                <span>Burgers</span>
                <span aria-hidden="true">·</span>
                <span>Wraps</span>
                <span aria-hidden="true">·</span>
                <span>Baked Pasta</span>
              </div>

              <div className="animate-hero-enter-delay-2 flex flex-wrap items-center gap-3.5 pt-1">
                <button
                  type="button"
                  onClick={onOrderNow}
                  className="btn-shimmer group inline-flex items-center gap-2 rounded-full bg-[#F5B800] px-6 py-3 text-sm font-bold text-[#14100B] transition-all duration-150 hover:bg-[#E0A800] active:scale-[0.97] whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white"
                >
                  <span>Order Online</span>
                  <ArrowRight className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-1" />
                </button>

                <button
                  type="button"
                  onClick={onExploreMenu}
                  className="inline-flex items-center gap-2 rounded-full border border-white/30 bg-[#1B160F]/85 px-6 py-3 text-sm font-bold text-white transition-all duration-150 hover:border-[#F5B800] hover:text-[#F5B800] active:scale-[0.97] whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#F5B800]"
                >
                  <span>View Menu</span>
                </button>
              </div>
            </div>

            {/* Right Interactive 3D Spotlight Showcase */}
            <div className="lg:col-span-6 animate-hero-enter-delay-1">
              <div
                ref={stageRef}
                onMouseEnter={() => setIsPaused(true)}
                onMouseMove={handleMouseMove}
                onMouseLeave={handleMouseLeave}
                className="relative mx-auto max-w-[390px] py-8 sm:max-w-[430px] sm:px-6"
              >
                {/* Floating Corner Card 1: Top-Left tucked BEHIND main card */}
                {topLeftItem && (
                  <button
                    type="button"
                    onClick={() => setActiveIdx((activeIdx - 1 + total) % total)}
                    aria-label={`Show ${topLeftItem.name}`}
                    className="animate-float-corner-a hidden sm:block absolute -left-8 top-2 z-10 w-36 overflow-hidden rounded-2xl border border-[#F5B800]/35 bg-[#17120B] text-left shadow-2xl transition-all duration-200 hover:z-30 hover:scale-105 hover:border-[#F5B800] cursor-pointer"
                  >
                    <div className="relative aspect-[4/3] w-full overflow-hidden">
                      <FoodImage
                        src={topLeftItem.image}
                        alt={topLeftItem.name}
                        className="h-full w-full object-cover opacity-90"
                      />
                      <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-black/25 to-transparent" />
                      <div className="absolute bottom-1.5 left-2.5 right-2 truncate text-[11px] font-bold text-white">
                        {topLeftItem.name}
                      </div>
                    </div>
                  </button>
                )}

                {/* Floating Corner Card 2: Top-Right Horizontal Frosted Glass Card tucked BEHIND main card */}
                {topRightItem && (
                  <button
                    type="button"
                    onClick={() => setActiveIdx((activeIdx + 1) % total)}
                    aria-label={`Show ${topRightItem.name}`}
                    className="animate-float-corner-b hidden sm:flex absolute -right-10 -top-1 z-10 w-56 items-center gap-2.5 rounded-2xl border border-[#F5B800]/40 bg-[#14100B]/92 p-2 text-left shadow-2xl backdrop-blur-md transition-all duration-200 hover:z-30 hover:scale-105 hover:border-[#F5B800] cursor-pointer"
                  >
                    <div className="h-11 w-11 shrink-0 overflow-hidden rounded-xl border border-white/10">
                      <FoodImage
                        src={topRightItem.image}
                        alt={topRightItem.name}
                        className="h-full w-full object-cover"
                      />
                    </div>
                    <div className="min-w-0">
                      <div className="text-[10px] font-bold uppercase tracking-wider text-[#F5B800]">
                        {topRightItem.category}
                      </div>
                      <div className="truncate text-xs font-bold text-white">
                        {topRightItem.name}
                      </div>
                    </div>
                  </button>
                )}

                {/* Floating Corner Card 3: Bottom-Right tucked BEHIND main card */}
                {bottomRightItem && (
                  <button
                    type="button"
                    onClick={() => setActiveIdx((activeIdx + 2) % total)}
                    aria-label={`Show ${bottomRightItem.name}`}
                    className="animate-float-corner-c hidden sm:block absolute -right-6 bottom-8 z-10 w-40 overflow-hidden rounded-2xl border border-[#F5B800]/35 bg-[#17120B] text-left shadow-2xl transition-all duration-200 hover:z-30 hover:scale-105 hover:border-[#F5B800] cursor-pointer"
                  >
                    <div className="relative aspect-[16/11] w-full overflow-hidden">
                      <FoodImage
                        src={bottomRightItem.image}
                        alt={bottomRightItem.name}
                        className="h-full w-full object-cover opacity-90"
                      />
                      <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-black/25 to-transparent" />
                      <div className="absolute bottom-1.5 left-2.5 right-2 truncate text-[11px] font-bold text-white">
                        {bottomRightItem.name}
                      </div>
                    </div>
                  </button>
                )}

                {/* Main Center 3D Spotlight Card with Mouse-Follow Perspective & Gold-to-Red Border */}
                <div
                  style={{
                    transform: `perspective(1100px) rotateX(${tilt.rx}deg) rotateY(${tilt.ry}deg)`,
                  }}
                  className="relative z-20 transition-transform duration-200 ease-out"
                >
                  <div
                    onClick={() => onSelectItem(activeItem)}
                    role="button"
                    tabIndex={0}
                    onKeyDown={(e) => {
                      if (e.key === 'Enter' || e.key === ' ') {
                        e.preventDefault();
                        onSelectItem(activeItem);
                      }
                    }}
                    aria-label={`Customize ${activeItem.name}`}
                    className="group rounded-[24px] bg-gradient-to-br from-[#F5B800] via-[#E57C14] to-[#DC2626] p-[2px] shadow-[0_24px_65px_-14px_rgba(245,184,0,0.35)] cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#F5B800]"
                  >
                    <div className="relative aspect-[1/1] w-full overflow-hidden rounded-[22px] bg-[#14100B]">
                      <FoodImage
                        key={activeItem.id}
                        src={activeItem.image}
                        alt={activeItem.name}
                        className="animate-spotlight-reveal h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
                      />

                      {/* Golden-Crimson Conic Wipe Transition on Slide Change */}
                      <div
                        key={`sweep-${activeIdx}`}
                        aria-hidden="true"
                        style={{
                          background:
                            'conic-gradient(from 0deg at 50% 50%, rgba(245,184,0,0.88) 0deg, rgba(220,38,38,0.68) 120deg, transparent 230deg)',
                        }}
                        className="animate-spotlight-sweep pointer-events-none absolute -inset-12 z-10"
                      />

                      {/* Top Badges matching reference screenshot */}
                      <div className="absolute left-3.5 right-3.5 top-3.5 z-20 flex items-center justify-between">
                        <span className="rounded-full bg-[#F5B800] px-3 py-1 text-[10px] font-extrabold uppercase tracking-wider text-[#14100B] shadow-md">
                          3D Spotlight
                        </span>
                        <span className="rounded-full bg-[#DC2626] px-3 py-1 text-[10px] font-extrabold text-white shadow-md">
                          Fresh Daily
                        </span>
                      </div>

                      {/* Dark Bottom Gradient Scrim */}
                      <div
                        aria-hidden="true"
                        className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#0D0A07] via-[#0D0A07]/45 to-transparent"
                      />

                      {/* Bottom Dish Info + Price */}
                      <div className="absolute bottom-4 left-4 right-4 z-20 flex items-end justify-between gap-4">
                        <div className="min-w-0">
                          <div className="text-[11px] font-bold uppercase tracking-widest text-[#F5B800]">
                            {activeItem.category}
                          </div>
                          <div className="truncate text-lg font-extrabold text-white sm:text-xl">
                            {activeItem.name}
                          </div>
                        </div>
                        <div className="shrink-0 text-xl font-extrabold tabular-nums text-[#F5B800]">
                          {formatPrice(
                            activeItem.priceUsd,
                            activeItem.pricePkr,
                            currency
                          )}
                        </div>
                      </div>
                    </div>
                  </div>
                </div>

                {/* Tilted Concentric Golden Orbital Rings & Glowing Spark Particles Crossing Over */}
                <svg
                  viewBox="0 0 460 320"
                  aria-hidden="true"
                  className="pointer-events-none absolute -inset-x-10 top-6 z-30 h-[85%] w-[122%] overflow-visible"
                >
                  <ellipse
                    cx="230"
                    cy="165"
                    rx="215"
                    ry="72"
                    transform="rotate(-10 230 165)"
                    fill="none"
                    stroke="url(#orbitRing1)"
                    strokeWidth="1.25"
                    strokeDasharray="10 6"
                  />
                  <ellipse
                    cx="230"
                    cy="170"
                    rx="185"
                    ry="54"
                    transform="rotate(8 230 170)"
                    fill="none"
                    stroke="url(#orbitRing2)"
                    strokeWidth="1"
                    strokeDasharray="5 8"
                  />
                  <defs>
                    <linearGradient id="orbitRing1" x1="0%" y1="0%" x2="100%" y2="0%">
                      <stop offset="0%" stopColor="#F5B800" stopOpacity="0.1" />
                      <stop offset="45%" stopColor="#F5B800" stopOpacity="0.75" />
                      <stop offset="100%" stopColor="#DC2626" stopOpacity="0.2" />
                    </linearGradient>
                    <linearGradient id="orbitRing2" x1="0%" y1="0%" x2="100%" y2="0%">
                      <stop offset="0%" stopColor="#DC2626" stopOpacity="0.55" />
                      <stop offset="60%" stopColor="#F5B800" stopOpacity="0.65" />
                      <stop offset="100%" stopColor="#F5B800" stopOpacity="0.1" />
                    </linearGradient>
                  </defs>
                </svg>

                {/* Glowing Ember Spark Dots */}
                <span
                  aria-hidden="true"
                  className="animate-spark pointer-events-none absolute left-2 top-24 z-30 h-2.5 w-2.5 rounded-full bg-[#F5B800] shadow-[0_0_12px_4px_rgba(245,184,0,0.85)]"
                />
                <span
                  aria-hidden="true"
                  style={{ animationDelay: '0.9s' }}
                  className="animate-spark pointer-events-none absolute right-2 top-36 z-30 h-2 w-2 rounded-full bg-[#F97316] shadow-[0_0_10px_3px_rgba(249,115,22,0.85)]"
                />
                <span
                  aria-hidden="true"
                  style={{ animationDelay: '1.6s' }}
                  className="animate-spark pointer-events-none absolute left-14 bottom-16 z-30 h-2 w-2 rounded-full bg-[#F5B800] shadow-[0_0_10px_3px_rgba(245,184,0,0.8)]"
                />

                {/* Pagination Dots */}
                <div className="relative z-30 mt-5 flex items-center justify-center gap-2">
                  {spotlightItems.map((item, idx) => {
                    const isActive = idx === activeIdx;
                    return (
                      <button
                        key={item.id}
                        type="button"
                        onClick={() => setActiveIdx(idx)}
                        aria-label={`View ${item.name}`}
                        aria-current={isActive ? 'true' : undefined}
                        className={`h-1.5 rounded-full transition-all duration-300 cursor-pointer ${
                          isActive
                            ? 'w-7 bg-[#F5B800]'
                            : 'w-2 bg-white/35 hover:bg-white/65'
                        }`}
                      />
                    );
                  })}
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Elevated Crisp White 4-Pillar Trust Bar Overlapping Seam */}
      <div className="relative z-20 mx-auto -mt-12 max-w-6xl px-4 sm:px-6 lg:px-8">
        <div className="animate-hero-enter-delay-2 rounded-2xl border border-[#EAE2D6] dark:border-[#F5B800]/25 bg-white dark:bg-[#17120B] p-5 shadow-[0_18px_40px_-18px_rgba(26,21,16,0.16)] sm:p-6">
          <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {VALUE_PILLARS.map((pillar) => {
              const Icon = pillar.icon;
              return (
                <div key={pillar.title} className="group flex items-center gap-3.5">
                  <div
                    className={`flex h-11 w-11 shrink-0 items-center justify-center rounded-xl border transition-transform duration-200 group-hover:scale-105 ${pillar.tint}`}
                  >
                    <Icon className="h-5 w-5" />
                  </div>
                  <div className="min-w-0">
                    <h2 className="text-sm font-bold text-[#1A1510] dark:text-white">
                      {pillar.title}
                    </h2>
                    <p className="text-xs text-[#6B6257] dark:text-stone-400">
                      {pillar.description}
                    </p>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </div>

      {/* Sleek Espresso & Gold Menu Marquee Strip */}
      <div className="mt-8 overflow-hidden border-y border-[#F5B800]/20 bg-[#120E09] py-2.5">
        <div className="animate-marquee flex w-max items-center gap-8 whitespace-nowrap text-xs font-bold uppercase tracking-widest">
          {[...TICKER_ITEMS, ...TICKER_ITEMS].map((label, idx) => (
            <span
              key={`${label}-${idx}`}
              className="inline-flex items-center gap-3 text-[#F5EBD9]"
            >
              <span className="text-[#F5B800]" aria-hidden="true">
                ◆
              </span>
              <span className={idx % 2 === 1 ? 'text-[#F5B800]' : 'text-[#F5EBD9]'}>
                {label}
              </span>
            </span>
          ))}
        </div>
      </div>
    </section>
  );
}
