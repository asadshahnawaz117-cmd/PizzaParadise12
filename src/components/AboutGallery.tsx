import {
  ArrowRight,
  Clock,
  Heart,
  MapPin,
  Phone,
  ShieldCheck,
  Sparkles,
  Truck,
  Utensils,
} from 'lucide-react';
import {
  GALLERY_PHOTOS,
  KITCHEN_IMAGE_OVEN,
  RESTAURANT_INFO,
} from '../data/menuData';
import { FoodImage } from './FoodImage';

interface AboutGalleryProps {
  onOrderNow: () => void;
  standalone?: boolean;
}

const CORE_VALUES = [
  {
    icon: Sparkles,
    title: 'Quality Food',
    text: '48-hour cold-fermented dough, daily whisked house garlic ranch, and 100% Halal meats.',
  },
  {
    icon: Truck,
    title: 'Fast Service',
    text: 'Baked piping hot to order with prompt express delivery across Faisalabad neighborhoods.',
  },
  {
    icon: Heart,
    title: 'Customer First',
    text: 'Warm hospitality and generous portions for every dine-in guest and delivery order.',
  },
  {
    icon: ShieldCheck,
    title: 'Hygiene & Care',
    text: 'Spotless open kitchen counters, sealed delivery packaging, and fresh daily prep.',
  },
];

export function AboutGallery({ onOrderNow, standalone = false }: AboutGalleryProps) {
  return (
    <section
      id="about"
      className="border-t border-[#EAE2D6] dark:border-white/10 bg-[#F3ECE1] dark:bg-[#120E09]"
    >
      {/* Split Dark Showcase Hero when viewed as Standalone About Us Page */}
      {standalone && (
        <div className="bg-[#0F0C08] py-12 text-white sm:py-16 border-b border-[#F5B800]/20">
          <div className="mx-auto grid max-w-7xl grid-cols-1 items-center gap-8 px-4 sm:px-6 lg:grid-cols-12 lg:px-8">
            <div className="lg:col-span-6 space-y-5">
              <div className="text-xs font-bold uppercase tracking-[0.22em] text-[#F5B800]">
                Faisalabad&apos;s Stone-Baked Kitchen
              </div>
              <h1 className="font-display text-5xl font-extrabold uppercase tracking-tight sm:text-6xl">
                About <span className="text-[#F5B800]">Us</span>
              </h1>
              <p className="max-w-xl text-sm leading-relaxed text-stone-200 sm:text-base">
                At Pizza Paradise, we bring together artisan stone-baked pizzas, oven-roasted Alfredo pasta skillets, stuffed paratha wraps, crispy crown burgers, and loaded zinger fries under one roof on Main Boulevard, Faisalabad.
              </p>
              <div className="flex flex-wrap items-center gap-3 pt-1">
                <button
                  type="button"
                  onClick={onOrderNow}
                  className="btn-shimmer inline-flex items-center gap-2 rounded-full bg-[#F5B800] px-6 py-3 text-xs font-extrabold text-[#14100B] hover:bg-[#E0A800] cursor-pointer"
                >
                  <span>Explore Menu</span>
                  <ArrowRight className="h-4 w-4" />
                </button>
              </div>
            </div>

            <div className="lg:col-span-6">
              <div className="relative mx-auto max-w-lg overflow-hidden rounded-2xl border-2 border-[#F5B800]/45 shadow-2xl">
                <FoodImage
                  src={KITCHEN_IMAGE_OVEN}
                  alt="Pizza Paradise open kitchen chef with brick stone oven"
                  className="aspect-[16/10] w-full object-cover"
                />
              </div>
            </div>
          </div>
        </div>
      )}

      <div className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8 sm:py-16 space-y-10">
        {/* Our Values 4-Pillar Card matching Video */}
        {standalone && (
          <div className="space-y-5">
            <h2 className="text-center font-display text-4xl font-extrabold uppercase text-[#1A1510] dark:text-white">
              Our Values
            </h2>
            <div className="grid grid-cols-1 gap-4 rounded-2xl border border-[#EAE2D6] dark:border-[#F5B800]/20 bg-white dark:bg-[#17120B] p-6 shadow-sm sm:grid-cols-2 lg:grid-cols-4">
              {CORE_VALUES.map((val) => {
                const Icon = val.icon;
                return (
                  <div key={val.title} className="space-y-2.5 text-center sm:text-left">
                    <div className="mx-auto sm:mx-0 flex h-11 w-11 items-center justify-center rounded-full bg-[#FEF3C7] dark:bg-[#F5B800]/15 text-[#B45309] dark:text-[#F5B800]">
                      <Icon className="h-5 w-5" />
                    </div>
                    <h3 className="text-sm font-extrabold text-[#1A1510] dark:text-white">
                      {val.title}
                    </h3>
                    <p className="text-xs leading-relaxed text-[#6B6257] dark:text-stone-300">
                      {val.text}
                    </p>
                  </div>
                );
              })}
            </div>
          </div>
        )}

        <div className="flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
          <div>
            <p className="text-xs font-bold uppercase tracking-[0.2em] text-[#C81E1E] dark:text-[#F5B800]">
              Our Kitchen &amp; Dining Hall
            </p>
            <h2 className="mt-1 font-display text-3xl font-extrabold uppercase tracking-tight text-[#1A1510] dark:text-white sm:text-4xl [text-wrap:balance]">
              {standalone ? 'Inside Pizza Paradise' : 'Visit Pizza Paradise'}
            </h2>
          </div>

          <button
            type="button"
            onClick={onOrderNow}
            className="inline-flex items-center gap-2 self-start rounded-xl bg-[#14100B] dark:bg-[#F5B800] px-4 py-2.5 text-xs font-bold uppercase tracking-wider text-[#F5B800] dark:text-[#14100B] transition-colors hover:bg-[#261E14] dark:hover:bg-[#E0A800] whitespace-nowrap shrink-0 cursor-pointer"
          >
            <Utensils className="h-3.5 w-3.5" />
            <span>Order Takeaway or Delivery</span>
          </button>
        </div>

        {/* 6 Real Restaurant & Kitchen Photos */}
        <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {GALLERY_PHOTOS.slice(0, 6).map((photo) => (
            <div
              key={photo.id}
              className="group overflow-hidden rounded-2xl border border-[#EAE2D6] dark:border-[#F5B800]/20 bg-white dark:bg-[#17120B] shadow-[0_8px_24px_-12px_rgba(26,21,16,0.08)] transition-all duration-200 hover:-translate-y-1 hover:border-[#F5B800]"
            >
              <div className="aspect-[16/10] w-full overflow-hidden bg-[#EDE5D8] dark:bg-[#241C12]">
                <FoodImage
                  src={photo.image}
                  alt={photo.title}
                  className="h-full w-full object-cover transition-transform duration-300 group-hover:scale-105"
                />
              </div>
              <div className="p-4">
                <h3 className="text-sm font-bold text-[#1A1510] dark:text-white">
                  {photo.title}
                </h3>
                <p className="mt-1 text-xs leading-relaxed text-[#6B6257] dark:text-stone-300">
                  {photo.caption}
                </p>
              </div>
            </div>
          ))}
        </div>

        {/* Location & Hours Row */}
        <div className="grid grid-cols-1 gap-4 rounded-2xl border border-[#EAE2D6] dark:border-[#F5B800]/20 bg-white dark:bg-[#17120B] p-5 shadow-sm sm:grid-cols-3">
          <div className="flex items-start gap-3">
            <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-[#FEF3C7] dark:bg-[#F5B800]/15 text-[#B45309] dark:text-[#F5B800]">
              <MapPin className="h-4 w-4" />
            </div>
            <div>
              <div className="text-xs font-semibold uppercase tracking-wider text-[#6B6257] dark:text-stone-400">
                Location
              </div>
              <div className="mt-0.5 text-sm font-semibold text-[#1A1510] dark:text-white">
                {RESTAURANT_INFO.address}
              </div>
            </div>
          </div>

          <div className="flex items-start gap-3">
            <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-[#FEF3C7] dark:bg-[#F5B800]/15 text-[#B45309] dark:text-[#F5B800]">
              <Clock className="h-4 w-4" />
            </div>
            <div>
              <div className="text-xs font-semibold uppercase tracking-wider text-[#6B6257] dark:text-stone-400">
                Opening Hours
              </div>
              <div className="mt-0.5 text-sm font-semibold text-[#1A1510] dark:text-white">
                {RESTAURANT_INFO.hours}
              </div>
            </div>
          </div>

          <div className="flex items-start gap-3">
            <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-[#FEF3C7] dark:bg-[#F5B800]/15 text-[#B45309] dark:text-[#F5B800]">
              <Phone className="h-4 w-4" />
            </div>
            <div>
              <div className="text-xs font-semibold uppercase tracking-wider text-[#6B6257] dark:text-stone-400">
                Direct Order Line
              </div>
              <a
                href={`tel:${RESTAURANT_INFO.phone.replace(/\s+/g, '')}`}
                className="mt-0.5 inline-block text-sm font-semibold tabular-nums text-[#1A1510] dark:text-white hover:text-[#B45309] dark:hover:text-[#F5B800]"
              >
                {RESTAURANT_INFO.phone}
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
