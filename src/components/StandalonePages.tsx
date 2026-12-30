import { useState, type FormEvent } from 'react';
import {
  ArrowRight,
  Calendar,
  Check,
  CheckCircle2,
  Clock,
  Eye,
  Flame,
  Heart,
  LogIn,
  Mail,
  MapPin,
  Monitor,
  PackageCheck,
  Phone,
  RefreshCw,
  RotateCcw,
  Search,
  Send,
  ShoppingBag,
  Smartphone,
  Star,
  Tag,
  Trash2,
  User,
  Users,
  X,
} from 'lucide-react';
import {
  BLOG_POSTS,
  formatPrice,
  KITCHEN_IMAGE_FEAST,
  KITCHEN_IMAGE_OVEN,
  MENU_ITEMS,
  PROMO_OFFERS,
  RESTAURANT_INFO,
} from '../data/menuData';
import { sendContactMessageToSupabase } from '../lib/supabase';
import {
  BlogPost,
  CurrencyCode,
  CustomerProfile,
  MenuItem,
  OrderRecord,
  PromoOffer,
  SignInLogEntry,
  VisitLogEntry,
} from '../types/menu';
import { EmberBanner } from './EmberBanner';
import { FoodImage } from './FoodImage';
import { Reveal } from './Reveal';

/* -------------------- 1. COMBOS PAGE -------------------- */
interface CombosPageProps {
  currency: CurrencyCode;
  onAddToCart: (item: MenuItem) => void;
  onSelectItem: (item: MenuItem) => void;
  onGoToOffers: () => void;
}

export function CombosPage({
  currency,
  onAddToCart,
  onSelectItem,
  onGoToOffers,
}: CombosPageProps) {
  const combos = MENU_ITEMS.filter((item) => item.category === 'combos');
  const [addedId, setAddedId] = useState<string | null>(null);

  const handleAddCombo = (combo: MenuItem) => {
    onAddToCart(combo);
    setAddedId(combo.id);
    window.setTimeout(() => setAddedId(null), 1100);
  };

  return (
    <div>
      <EmberBanner
        kicker="Value Packed"
        titlePrefix="Combos &"
        titleAccent="Deals"
        subtitle="More crunch, more spice, bigger savings. Bundle stone-baked pizzas, crispy wings, stuffed wraps, crown burgers, loaded fries, and baked lasagna for solo feasts or family nights."
        backgroundImage={KITCHEN_IMAGE_FEAST}
      />

      <div className="mx-auto max-w-6xl px-4 py-10 sm:px-6 lg:px-8 sm:py-12 space-y-10">
        <Reveal>
          <div className="grid grid-cols-1 gap-6 md:grid-cols-2">
            {combos.map((combo) => {
              const isAdded = addedId === combo.id;
              return (
                <article
                  key={combo.id}
                  className="group flex flex-col overflow-hidden rounded-2xl border border-[#EAE2D6] dark:border-[#F5B800]/25 bg-white dark:bg-[#17120B] shadow-sm transition-all duration-200 hover:-translate-y-1 hover:border-[#F5B800] hover:shadow-xl"
                >
                  {/* Top Photo + Save Badge */}
                  <div className="relative aspect-[16/10] w-full overflow-hidden bg-[#EDE5D8] dark:bg-[#241C12]">
                    <button
                      type="button"
                      onClick={() => onSelectItem(combo)}
                      className="h-full w-full text-left cursor-pointer"
                    >
                      <FoodImage
                        src={combo.image}
                        alt={combo.name}
                        className="h-full w-full object-cover transition-transform duration-300 group-hover:scale-105"
                      />
                    </button>
                    {combo.discountLabel && (
                      <span className="pointer-events-none absolute left-3 top-3 rounded-lg bg-[#C81E1E] px-2.5 py-1 text-[11px] font-extrabold text-white shadow">
                        {combo.discountLabel}
                      </span>
                    )}
                  </div>

                  {/* Card Body */}
                  <div className="flex flex-1 flex-col justify-between p-5 space-y-4">
                    <div className="space-y-2">
                      <div className="flex items-center gap-1.5 text-xs text-[#6B6257] dark:text-stone-400">
                        <Star className="h-3.5 w-3.5 fill-[#F59E0B] text-[#F59E0B]" />
                        <span className="font-bold text-[#1A1510] dark:text-white tabular-nums">
                          {combo.rating.toFixed(1)}
                        </span>
                        <span className="tabular-nums">({combo.reviewCount} reviews)</span>
                      </div>

                      <h2 className="text-lg font-extrabold text-[#1A1510] dark:text-white">
                        {combo.name}
                      </h2>

                      <p className="text-xs leading-relaxed text-[#6B6257] dark:text-stone-300">
                        {combo.description}
                      </p>

                      {combo.includes && combo.includes.length > 0 && (
                        <ul className="space-y-1 pt-1">
                          {combo.includes.map((line) => (
                            <li
                              key={line}
                              className="flex items-center gap-2 text-xs text-[#4A4238] dark:text-stone-300"
                            >
                              <Check className="h-3.5 w-3.5 shrink-0 text-[#B45309] dark:text-[#F5B800]" />
                              <span>{line}</span>
                            </li>
                          ))}
                        </ul>
                      )}
                    </div>

                    <div className="flex items-end justify-between border-t border-[#EAE2D6] dark:border-white/10 pt-3.5">
                      <div>
                        {combo.originalPriceUsd && combo.originalPricePkr && (
                          <div className="text-xs line-through tabular-nums text-[#8A7F72] dark:text-stone-500">
                            {formatPrice(
                              combo.originalPriceUsd,
                              combo.originalPricePkr,
                              currency
                            )}
                          </div>
                        )}
                        <div className="text-2xl font-extrabold tabular-nums text-[#1A1510] dark:text-[#F5B800]">
                          {formatPrice(combo.priceUsd, combo.pricePkr, currency)}
                        </div>
                      </div>

                      <button
                        type="button"
                        onClick={() => handleAddCombo(combo)}
                        className={`btn-shimmer inline-flex items-center gap-1.5 rounded-full px-5 py-2.5 text-xs font-extrabold transition-colors cursor-pointer ${
                          isAdded
                            ? 'bg-emerald-600 text-white'
                            : 'bg-[#F5B800] text-[#14100B] hover:bg-[#E0A800]'
                        }`}
                      >
                        <ShoppingBag className="h-3.5 w-3.5" />
                        <span>{isAdded ? 'Added!' : 'Add Combo'}</span>
                      </button>
                    </div>
                  </div>
                </article>
              );
            })}
          </div>
        </Reveal>

        {/* Bottom Dark CTA Banner matching Video */}
        <div className="flex flex-col items-start justify-between gap-4 rounded-2xl border border-[#F5B800]/25 bg-[#120E09] p-6 text-white shadow-xl sm:flex-row sm:items-center sm:px-8">
          <div>
            <h2 className="text-lg font-extrabold text-white">
              Want extra savings on your combo?
            </h2>
            <p className="mt-0.5 text-xs text-stone-300">
              Check out active promo codes on our Special Offers page for up to 25% off.
            </p>
          </div>
          <button
            type="button"
            onClick={onGoToOffers}
            className="btn-shimmer inline-flex items-center gap-2 rounded-full bg-[#F5B800] px-5 py-2.5 text-xs font-extrabold text-[#14100B] hover:bg-[#E0A800] whitespace-nowrap shrink-0 cursor-pointer"
          >
            <span>View Offers</span>
            <ArrowRight className="h-3.5 w-3.5" />
          </button>
        </div>
      </div>
    </div>
  );
}

/* -------------------- 2. OFFERS PAGE -------------------- */
interface OffersPageProps {
  currency: CurrencyCode;
  activePromoCode: string | null;
  onApplyPromo: (offer: PromoOffer) => void;
  onOrderNow: () => void;
}

export function OffersPage({
  currency,
  activePromoCode,
  onApplyPromo,
  onOrderNow,
}: OffersPageProps) {
  const [likedIds, setLikedIds] = useState<string[]>([]);
  const welcomeOffer = PROMO_OFFERS[0];

  const toggleLike = (id: string) => {
    setLikedIds((prev) =>
      prev.includes(id) ? prev.filter((item) => item !== id) : [...prev, id]
    );
  };

  return (
    <div>
      <EmberBanner
        kicker="Limited Time Deals"
        titlePrefix="Our Special"
        titleAccent="Offers"
        subtitle="Don't miss our stone-baked Pizza, Alfredo Pasta, Wrap, and Party Combo deals!"
        backgroundImage="/src/assets/images/pepperoni_cheese_pizza_1798624715103.jpg"
        rightSlot={
          <div className="rotate-2 rounded-2xl border-2 border-[#F5B800]/75 bg-gradient-to-br from-[#C81E1E] to-[#881313] px-7 py-5 text-center text-white shadow-2xl">
            <div className="font-display text-4xl font-extrabold uppercase tracking-tight">
              20% OFF
            </div>
            <div className="text-xs font-bold text-[#FEF3C7]">
              Pizzas &amp; Combos
            </div>
            <div className="mt-2.5 inline-flex items-center gap-1.5 rounded-full bg-[#14100B]/40 px-3 py-1 text-[11px] font-bold">
              <Tag className="h-3 w-3 text-[#F5B800]" />
              <span>Use Code: {welcomeOffer.code}</span>
            </div>
          </div>
        }
      />

      <div className="mx-auto max-w-7xl px-4 py-10 sm:px-6 lg:px-8 sm:py-12 space-y-10">
        <div className="grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
          {PROMO_OFFERS.map((offer) => {
            const isApplied = activePromoCode === offer.code;
            const liked = likedIds.includes(offer.id);
            return (
              <div
                key={offer.id}
                className="group flex flex-col overflow-hidden rounded-2xl border border-[#EAE2D6] dark:border-[#F5B800]/25 bg-white dark:bg-[#17120B] shadow-sm transition-all duration-200 hover:-translate-y-1 hover:border-[#F5B800] hover:shadow-xl"
              >
                <div className="relative aspect-[16/10] w-full overflow-hidden bg-[#EDE5D8] dark:bg-[#241C12]">
                  <FoodImage
                    src={offer.image}
                    alt={offer.title}
                    className="h-full w-full object-cover transition-transform duration-300 group-hover:scale-105"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/15 to-transparent" />
                  <button
                    type="button"
                    onClick={() => toggleLike(offer.id)}
                    aria-label="Save offer"
                    className={`absolute right-3 top-3 flex h-8 w-8 items-center justify-center rounded-full border backdrop-blur-sm transition-colors cursor-pointer ${
                      liked
                        ? 'border-[#C81E1E] bg-[#C81E1E] text-white'
                        : 'border-white/25 bg-black/45 text-white hover:bg-[#F5B800] hover:text-[#14100B]'
                    }`}
                  >
                    <Heart className={`h-3.5 w-3.5 ${liked ? 'fill-current' : ''}`} />
                  </button>
                </div>

                <div className="flex flex-1 flex-col justify-between p-5 space-y-4">
                  <div className="space-y-2">
                    <div className="flex items-start justify-between gap-2">
                      <div>
                        <h2 className="text-base font-extrabold text-[#1A1510] dark:text-white">
                          {offer.title}
                        </h2>
                        <div className="text-xs font-extrabold text-[#C81E1E] dark:text-[#F5B800]">
                          Save {offer.discountPercent}%
                        </div>
                      </div>
                    </div>

                    <p className="text-xs leading-relaxed text-[#6B6257] dark:text-stone-300">
                      {offer.subtitle}
                    </p>

                    {offer.includes && (
                      <ul className="space-y-1 pt-1">
                        {offer.includes.map((inc) => (
                          <li
                            key={inc}
                            className="flex items-center gap-2 text-xs text-[#4A4238] dark:text-stone-300"
                          >
                            <Check className="h-3.5 w-3.5 shrink-0 text-[#B45309] dark:text-[#F5B800]" />
                            <span>{inc}</span>
                          </li>
                        ))}
                      </ul>
                    )}
                  </div>

                  <div className="space-y-3 border-t border-[#EAE2D6] dark:border-white/10 pt-3">
                    <div className="flex items-end justify-between gap-3">
                      <div>
                        {offer.originalPriceUsd && offer.originalPricePkr && (
                          <div className="text-xs line-through tabular-nums text-[#8A7F72] dark:text-stone-500">
                            {formatPrice(
                              offer.originalPriceUsd,
                              offer.originalPricePkr,
                              currency
                            )}
                          </div>
                        )}
                        <div className="text-2xl font-extrabold tabular-nums text-[#1A1510] dark:text-[#F5B800]">
                          {offer.priceUsd && offer.pricePkr
                            ? formatPrice(offer.priceUsd, offer.pricePkr, currency)
                            : `${offer.discountPercent}% OFF`}
                        </div>
                      </div>

                      <button
                        type="button"
                        onClick={() => onApplyPromo(offer)}
                        className={`btn-shimmer rounded-full px-4 py-2 text-xs font-extrabold transition-colors cursor-pointer ${
                          isApplied
                            ? 'bg-emerald-600 text-white'
                            : 'bg-[#F5B800] text-[#14100B] hover:bg-[#E0A800]'
                        }`}
                      >
                        {isApplied ? 'Applied ✓' : 'Claim Offer'}
                      </button>
                    </div>

                    <div className="flex items-center justify-between border-t border-dashed border-[#EAE2D6] dark:border-white/10 pt-2.5 text-[11px] text-[#6B6257] dark:text-stone-400">
                      <span className="truncate">{offer.validUntil}</span>
                      <span className="rounded bg-[#FAF6F0] dark:bg-[#110D08] px-2 py-0.5 font-mono font-extrabold text-[#B45309] dark:text-[#F5B800] border border-[#EAE2D6] dark:border-[#F5B800]/30">
                        {offer.code}
                      </span>
                    </div>
                  </div>
                </div>
              </div>
            );
          })}
        </div>

        {/* Bottom Welcome Code Espresso Banner matching Video */}
        <div className="flex flex-col items-start justify-between gap-4 rounded-2xl border border-[#F5B800]/25 bg-[#120E09] p-6 text-white shadow-xl sm:flex-row sm:items-center sm:px-8">
          <div>
            <h3 className="text-lg font-extrabold text-white">
              First time ordering online?
            </h3>
            <p className="mt-0.5 text-xs text-stone-300">
              Apply welcome code <span className="font-mono font-bold text-[#F5B800]">{welcomeOffer.code}</span> in your cart for 20% off your pizza order, plus free delivery over $12.
            </p>
          </div>
          <div className="flex flex-wrap items-center gap-2.5">
            <button
              type="button"
              onClick={() => onApplyPromo(welcomeOffer)}
              className="btn-shimmer inline-flex items-center gap-2 rounded-full bg-[#F5B800] px-5 py-2.5 text-xs font-extrabold text-[#14100B] hover:bg-[#E0A800] whitespace-nowrap shrink-0 cursor-pointer"
            >
              <span>Apply {welcomeOffer.code} &amp; Shop</span>
              <ArrowRight className="h-3.5 w-3.5" />
            </button>
            <button
              type="button"
              onClick={onOrderNow}
              className="inline-flex items-center gap-1.5 rounded-full border border-white/25 px-4 py-2.5 text-xs font-bold text-white hover:border-[#F5B800] hover:text-[#F5B800] cursor-pointer"
            >
              <span>View Menu</span>
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}

/* -------------------- 3. BLOG PAGE WITH CATEGORY SIDEBAR -------------------- */
export function BlogPage() {
  const [selectedPost, setSelectedPost] = useState<BlogPost | null>(null);
  const [activeCategory, setActiveCategory] = useState<string>('All');

  const categories = Array.from(new Set(BLOG_POSTS.map((p) => p.category)));
  const visiblePosts =
    activeCategory === 'All'
      ? BLOG_POSTS
      : BLOG_POSTS.filter((post) => post.category === activeCategory);

  return (
    <div>
      <EmberBanner
        kicker="Food · Tips · Lifestyle"
        titlePrefix="Our"
        titleAccent="Blog"
        subtitle="Recipes, stone-oven craft, garlic ranch secrets, and celebration stories from our Main Boulevard Faisalabad kitchen."
        backgroundImage={KITCHEN_IMAGE_OVEN}
      />

      <div className="mx-auto max-w-7xl px-4 py-10 sm:px-6 lg:px-8 sm:py-12">
        <div className="grid grid-cols-1 gap-8 lg:grid-cols-12 items-start">
          {/* Left Articles Column */}
          <div className="lg:col-span-8 space-y-5">
            <div className="flex items-center justify-between">
              <h2 className="font-display text-3xl font-extrabold uppercase text-[#1A1510] dark:text-white">
                {activeCategory === 'All' ? 'Latest Articles' : activeCategory}
              </h2>
              <span className="text-xs font-semibold text-[#6B6257] dark:text-stone-400">
                {visiblePosts.length}{' '}
                {visiblePosts.length === 1 ? 'story' : 'stories'}
              </span>
            </div>

            <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
              {visiblePosts.map((post) => (
                <article
                  key={post.id}
                  className="group flex flex-col overflow-hidden rounded-2xl border border-[#EAE2D6] dark:border-[#F5B800]/20 bg-white dark:bg-[#17120B] shadow-sm transition-all duration-200 hover:-translate-y-1 hover:border-[#F5B800]"
                >
                  <div className="aspect-[16/10] w-full overflow-hidden bg-[#EDE5D8] dark:bg-[#241C12]">
                    <FoodImage
                      src={post.image}
                      alt={post.title}
                      className="h-full w-full object-cover transition-transform duration-300 group-hover:scale-105"
                    />
                  </div>
                  <div className="flex flex-1 flex-col justify-between p-4 space-y-3">
                    <div>
                      <div className="flex items-center gap-2 text-[11px] text-[#6B6257] dark:text-stone-400">
                        <span className="font-bold text-[#B45309] dark:text-[#F5B800]">
                          {post.category}
                        </span>
                        <span aria-hidden="true">·</span>
                        <span>{post.readTime}</span>
                      </div>
                      <h3 className="mt-1.5 text-base font-bold leading-snug text-[#1A1510] dark:text-white group-hover:text-[#B45309] dark:group-hover:text-[#F5B800]">
                        {post.title}
                      </h3>
                      <p className="mt-1.5 text-xs leading-relaxed text-[#6B6257] dark:text-stone-300 line-clamp-3">
                        {post.excerpt}
                      </p>
                    </div>

                    <div className="flex items-center justify-between border-t border-[#EAE2D6] dark:border-white/10 pt-2.5 text-xs">
                      <span className="text-[#8A7F72] dark:text-stone-400">
                        {post.date}
                      </span>
                      <button
                        type="button"
                        onClick={() => setSelectedPost(post)}
                        className="inline-flex items-center gap-1 font-bold text-[#B45309] dark:text-[#F5B800] hover:underline cursor-pointer"
                      >
                        <span>Read</span>
                        <ArrowRight className="h-3.5 w-3.5" />
                      </button>
                    </div>
                  </div>
                </article>
              ))}
            </div>
          </div>

          {/* Right Sticky Categories Sidebar matching Video */}
          <aside className="lg:col-span-4 lg:sticky lg:top-24 rounded-2xl border border-[#EAE2D6] dark:border-[#F5B800]/25 bg-white dark:bg-[#17120B] p-5 shadow-sm space-y-3">
            <h2 className="font-display text-2xl font-extrabold uppercase text-[#1A1510] dark:text-white">
              Categories
            </h2>

            <div className="space-y-1.5">
              <button
                type="button"
                onClick={() => setActiveCategory('All')}
                className={`flex w-full items-center justify-between rounded-xl px-3.5 py-2.5 text-xs font-bold transition-colors cursor-pointer ${
                  activeCategory === 'All'
                    ? 'bg-[#F5B800] text-[#14100B]'
                    : 'text-[#4A4238] dark:text-stone-300 hover:bg-[#FAF6F0] dark:hover:bg-[#241C12]'
                }`}
              >
                <span>All Posts</span>
                <span className="tabular-nums">{BLOG_POSTS.length}</span>
              </button>

              {categories.map((cat) => {
                const count = BLOG_POSTS.filter((p) => p.category === cat).length;
                const active = activeCategory === cat;
                return (
                  <button
                    key={cat}
                    type="button"
                    onClick={() => setActiveCategory(cat)}
                    className={`flex w-full items-center justify-between rounded-xl px-3.5 py-2.5 text-xs font-bold transition-colors cursor-pointer ${
                      active
                        ? 'bg-[#F5B800] text-[#14100B]'
                        : 'text-[#4A4238] dark:text-stone-300 hover:bg-[#FAF6F0] dark:hover:bg-[#241C12]'
                    }`}
                  >
                    <span>{cat}</span>
                    <span className="tabular-nums">{count}</span>
                  </button>
                );
              })}
            </div>
          </aside>
        </div>
      </div>

      {/* Article Reader Modal */}
      {selectedPost && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-[#0F0C08]/75 p-4 backdrop-blur-sm"
          role="dialog"
          aria-modal="true"
          onClick={() => setSelectedPost(null)}
        >
          <div
            className="animate-modal-in max-h-[88vh] w-full max-w-2xl overflow-y-auto rounded-2xl border border-[#EAE2D6] dark:border-[#F5B800]/25 bg-white dark:bg-[#17120B] shadow-2xl"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="relative aspect-[16/8] w-full overflow-hidden">
              <FoodImage
                src={selectedPost.image}
                alt={selectedPost.title}
                className="h-full w-full object-cover"
              />
              <button
                type="button"
                onClick={() => setSelectedPost(null)}
                aria-label="Close article"
                className="absolute right-3 top-3 flex h-9 w-9 items-center justify-center rounded-full bg-[#14100B]/80 text-white hover:bg-[#F5B800] hover:text-[#14100B] cursor-pointer"
              >
                <X className="h-4 w-4" />
              </button>
            </div>
            <div className="p-6 space-y-4">
              <div className="flex items-center gap-2 text-xs text-[#6B6257] dark:text-stone-400">
                <span className="font-bold text-[#B45309] dark:text-[#F5B800]">
                  {selectedPost.category}
                </span>
                <span aria-hidden="true">·</span>
                <span>{selectedPost.date}</span>
                <span aria-hidden="true">·</span>
                <span>{selectedPost.readTime}</span>
              </div>
              <h2 className="font-display text-3xl font-extrabold uppercase text-[#1A1510] dark:text-white">
                {selectedPost.title}
              </h2>
              <div className="space-y-3 text-sm leading-relaxed text-[#4A4238] dark:text-stone-300">
                {selectedPost.content.map((para, i) => (
                  <p key={i}>{para}</p>
                ))}
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}

/* -------------------- 4. CONTACT PAGE -------------------- */
export function ContactPage() {
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [phone, setPhone] = useState('');
  const [topic, setTopic] = useState('Table Reservation');
  const [message, setMessage] = useState('');
  const [submitting, setSubmitting] = useState(false);
  const [errorMsg, setErrorMsg] = useState<string | null>(null);
  const [sent, setSent] = useState(false);

  const handleSubmit = async (e: FormEvent) => {
    e.preventDefault();
    if (!name.trim() || !email.trim() || !message.trim()) return;
    setSubmitting(true);
    setErrorMsg(null);

    const res = await sendContactMessageToSupabase({
      name: name.trim(),
      email: email.trim(),
      phone: phone.trim(),
      topic,
      message: message.trim(),
    });

    setSubmitting(false);

    if (!res.ok) {
      setErrorMsg(
        res.error ||
          'Message send nahi ho saka. Supabase contact_messages insert policy check karein.'
      );
      return;
    }

    setSent(true);
    setName('');
    setEmail('');
    setPhone('');
    setMessage('');
  };

  return (
    <div className="py-10 sm:py-14">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8 space-y-10">
        <div className="text-center space-y-2">
          <div className="text-xs font-bold uppercase tracking-[0.22em] text-[#C81E1E] dark:text-[#F5B800]">
            Dine-In, Reservations &amp; Feedback
          </div>
          <h1 className="font-display text-4xl font-extrabold uppercase tracking-tight text-[#1A1510] dark:text-white sm:text-5xl">
            Contact Pizza Paradise
          </h1>
          <p className="mx-auto max-w-xl text-sm text-[#6B6257] dark:text-stone-300">
            Book a family booth, plan a birthday party, or call our Faisalabad kitchen directly.
          </p>
        </div>

        <div className="grid grid-cols-1 gap-8 lg:grid-cols-12">
          <div className="lg:col-span-5 space-y-4">
            <div className="rounded-2xl border border-[#EAE2D6] dark:border-[#F5B800]/20 bg-white dark:bg-[#17120B] p-6 space-y-5 shadow-sm">
              <div className="flex items-start gap-3.5">
                <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-[#FEF3C7] dark:bg-[#F5B800]/15 text-[#B45309] dark:text-[#F5B800]">
                  <MapPin className="h-5 w-5" />
                </div>
                <div>
                  <h2 className="text-sm font-bold text-[#1A1510] dark:text-white">
                    Restaurant Address
                  </h2>
                  <p className="mt-0.5 text-xs text-[#6B6257] dark:text-stone-300">
                    {RESTAURANT_INFO.address}
                  </p>
                </div>
              </div>

              <div className="flex items-start gap-3.5">
                <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-[#FEF3C7] dark:bg-[#F5B800]/15 text-[#B45309] dark:text-[#F5B800]">
                  <Phone className="h-5 w-5" />
                </div>
                <div>
                  <h2 className="text-sm font-bold text-[#1A1510] dark:text-white">
                    Direct Order &amp; Booking Line
                  </h2>
                  <a
                    href={`tel:${RESTAURANT_INFO.phone.replace(/\s+/g, '')}`}
                    className="mt-0.5 inline-block text-xs font-semibold tabular-nums text-[#B45309] dark:text-[#F5B800] hover:underline"
                  >
                    {RESTAURANT_INFO.phone}
                  </a>
                </div>
              </div>

              <div className="flex items-start gap-3.5">
                <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-[#FEF3C7] dark:bg-[#F5B800]/15 text-[#B45309] dark:text-[#F5B800]">
                  <Mail className="h-5 w-5" />
                </div>
                <div>
                  <h2 className="text-sm font-bold text-[#1A1510] dark:text-white">
                    Email Support
                  </h2>
                  <a
                    href={`mailto:${RESTAURANT_INFO.email}`}
                    className="mt-0.5 inline-block text-xs font-semibold text-[#B45309] dark:text-[#F5B800] hover:underline"
                  >
                    {RESTAURANT_INFO.email}
                  </a>
                </div>
              </div>

              <div className="flex items-start gap-3.5">
                <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-[#FEF3C7] dark:bg-[#F5B800]/15 text-[#B45309] dark:text-[#F5B800]">
                  <Clock className="h-5 w-5" />
                </div>
                <div>
                  <h2 className="text-sm font-bold text-[#1A1510] dark:text-white">
                    Opening Hours
                  </h2>
                  <p className="mt-0.5 text-xs text-[#6B6257] dark:text-stone-300">
                    {RESTAURANT_INFO.hours}
                  </p>
                </div>
              </div>
            </div>
          </div>

          <div className="lg:col-span-7">
            <div className="rounded-2xl border border-[#EAE2D6] dark:border-[#F5B800]/20 bg-white dark:bg-[#17120B] p-6 shadow-sm">
              {sent ? (
                <div className="py-10 text-center space-y-3">
                  <CheckCircle2 className="mx-auto h-12 w-12 text-emerald-500" />
                  <h2 className="font-display text-3xl font-extrabold uppercase text-[#1A1510] dark:text-white">
                    Message Received
                  </h2>
                  <p className="text-sm text-[#6B6257] dark:text-stone-300">
                    Our Faisalabad dining team will call you shortly to confirm your inquiry.
                  </p>
                  <button
                    type="button"
                    onClick={() => setSent(false)}
                    className="mt-2 rounded-xl bg-[#F5B800] px-5 py-2.5 text-xs font-bold uppercase tracking-wider text-[#14100B] hover:bg-[#E0A800] cursor-pointer"
                  >
                    Send Another Message
                  </button>
                </div>
              ) : (
                <form onSubmit={handleSubmit} className="space-y-4">
                  <h2 className="font-display text-2xl font-extrabold uppercase text-[#1A1510] dark:text-white">
                    Send a Message or Reserve a Table
                  </h2>

                  <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                    <div>
                      <label className="mb-1 block text-xs font-semibold uppercase tracking-wider text-[#6B6257] dark:text-stone-400">
                        Your Name
                      </label>
                      <input
                        type="text"
                        required
                        value={name}
                        onChange={(e) => setName(e.target.value)}
                        placeholder="Bilal Ahmed"
                        className="w-full rounded-lg border border-[#E5DDD0] dark:border-white/15 bg-[#FAF6F0] dark:bg-[#110D08] px-3.5 py-2.5 text-sm text-[#1A1510] dark:text-white focus:border-[#F5B800] focus:outline-none"
                      />
                    </div>
                    <div>
                      <label className="mb-1 block text-xs font-semibold uppercase tracking-wider text-[#6B6257] dark:text-stone-400">
                        Email Address
                      </label>
                      <input
                        type="email"
                        required
                        value={email}
                        onChange={(e) => setEmail(e.target.value)}
                        placeholder="you@example.com"
                        className="w-full rounded-lg border border-[#E5DDD0] dark:border-white/15 bg-[#FAF6F0] dark:bg-[#110D08] px-3.5 py-2.5 text-sm text-[#1A1510] dark:text-white focus:border-[#F5B800] focus:outline-none"
                      />
                    </div>
                  </div>

                  <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                    <div>
                      <label className="mb-1 block text-xs font-semibold uppercase tracking-wider text-[#6B6257] dark:text-stone-400">
                        Phone Number
                      </label>
                      <input
                        type="tel"
                        value={phone}
                        onChange={(e) => setPhone(e.target.value)}
                        placeholder="+92 300 1234567"
                        className="w-full rounded-lg border border-[#E5DDD0] dark:border-white/15 bg-[#FAF6F0] dark:bg-[#110D08] px-3.5 py-2.5 text-sm text-[#1A1510] dark:text-white focus:border-[#F5B800] focus:outline-none"
                      />
                    </div>
                    <div>
                      <label className="mb-1 block text-xs font-semibold uppercase tracking-wider text-[#6B6257] dark:text-stone-400">
                        Topic
                      </label>
                      <select
                        value={topic}
                        onChange={(e) => setTopic(e.target.value)}
                        className="w-full rounded-lg border border-[#E5DDD0] dark:border-white/15 bg-[#FAF6F0] dark:bg-[#110D08] px-3.5 py-2.5 text-sm text-[#1A1510] dark:text-white focus:border-[#F5B800] focus:outline-none"
                      >
                        <option value="Table Reservation">Table Reservation</option>
                        <option value="Birthday & Family Party">Birthday &amp; Family Party</option>
                        <option value="Delivery Inquiry">Delivery Inquiry</option>
                        <option value="Feedback">Feedback</option>
                      </select>
                    </div>
                  </div>

                  <div>
                    <label className="mb-1 block text-xs font-semibold uppercase tracking-wider text-[#6B6257] dark:text-stone-400">
                      Message
                    </label>
                    <textarea
                      rows={4}
                      required
                      value={message}
                      onChange={(e) => setMessage(e.target.value)}
                      placeholder="Number of guests, preferred date & time, or your message..."
                      className="w-full rounded-lg border border-[#E5DDD0] dark:border-white/15 bg-[#FAF6F0] dark:bg-[#110D08] px-3.5 py-2.5 text-sm text-[#1A1510] dark:text-white focus:border-[#F5B800] focus:outline-none"
                    />
                  </div>

                  {errorMsg && (
                    <div className="rounded-lg border border-red-300 dark:border-red-500/40 bg-red-50 dark:bg-red-500/10 px-3.5 py-2.5 text-xs font-semibold text-red-700 dark:text-red-300">
                      {errorMsg}
                    </div>
                  )}

                  <button
                    type="submit"
                    disabled={submitting}
                    className="btn-shimmer inline-flex items-center gap-2 rounded-xl bg-[#F5B800] px-6 py-3 text-xs font-bold uppercase tracking-wider text-[#14100B] hover:bg-[#E0A800] disabled:opacity-60 cursor-pointer"
                  >
                    <Send className="h-4 w-4" />
                    <span>{submitting ? 'Sending...' : 'Submit Request'}</span>
                  </button>
                </form>
              )}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

/* -------------------- 5. CUSTOMER ACTIVITY DASHBOARD PAGE -------------------- */
interface CustomerPageProps {
  customer: CustomerProfile | null;
  orderHistory: OrderRecord[];
  signInLogs: SignInLogEntry[];
  visitLogs: VisitLogEntry[];
  onOpenSignInPage: () => void;
  onDeleteSignIn: (id: string) => void;
  onDeleteVisit: (id: string) => void;
  onClearAllLogs: (tab: 'signins' | 'visits') => void;
  onReorder: (order: OrderRecord) => void;
  onBrowseMenu: () => void;
}

export function CustomerPage({
  customer,
  orderHistory,
  signInLogs,
  visitLogs,
  onOpenSignInPage,
  onDeleteSignIn,
  onDeleteVisit,
  onClearAllLogs,
  onReorder,
  onBrowseMenu,
}: CustomerPageProps) {
  const [activeTab, setActiveTab] = useState<'signins' | 'visits'>('signins');
  const [searchTerm, setSearchTerm] = useState('');
  const [spinning, setSpinning] = useState(false);

  const uniqueEmailsCount = new Set(
    signInLogs.map((s) => s.email.trim().toLowerCase()).filter(Boolean)
  ).size;

  const q = searchTerm.trim().toLowerCase();
  const filteredSignIns = signInLogs.filter(
    (s) =>
      !q ||
      s.name.toLowerCase().includes(q) ||
      s.email.toLowerCase().includes(q)
  );
  const filteredVisits = visitLogs.filter(
    (v) =>
      !q ||
      v.page.toLowerCase().includes(q) ||
      v.device.toLowerCase().includes(q)
  );

  const handleRefresh = () => {
    setSpinning(true);
    window.setTimeout(() => setSpinning(false), 500);
  };

  return (
    <div className="py-10 sm:py-12">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8 space-y-8">
        {/* Top Activity Header Row matching Video */}
        <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
          <div>
            <div className="text-xs font-bold uppercase tracking-[0.2em] text-[#B45309] dark:text-[#F5B800]">
              PIZZA PARADISE · CUSTOMER ACTIVITY
            </div>
            <h1 className="mt-0.5 font-display text-4xl font-extrabold uppercase tracking-tight text-[#1A1510] dark:text-white sm:text-5xl">
              Customer Activity
            </h1>
            <p className="mt-1 text-xs text-[#6B6257] dark:text-stone-300">
              {customer
                ? `Signed in as ${customer.name}${customer.email ? ` (${customer.email})` : ''} — Yahan aap live Website Sign-Ins aur Customer Visits dekh sakte hain.`
                : 'Yahan aap live Website Sign-Ins aur Customer Visits dekh sakte hain.'}
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-2.5 shrink-0">
            <button
              type="button"
              onClick={handleRefresh}
              className="btn-shimmer inline-flex items-center gap-1.5 rounded-full bg-[#F5B800] px-4 py-2 text-xs font-extrabold text-[#14100B] hover:bg-[#E0A800] cursor-pointer"
            >
              <RefreshCw className={`h-3.5 w-3.5 ${spinning ? 'animate-spin' : ''}`} />
              <span>Refresh</span>
            </button>
            <button
              type="button"
              onClick={onOpenSignInPage}
              className="inline-flex items-center gap-1.5 rounded-full border border-[#1A1510] dark:border-[#F5B800]/50 bg-[#14100B] px-4 py-2 text-xs font-extrabold text-white hover:bg-[#241C12] cursor-pointer"
            >
              <LogIn className="h-3.5 w-3.5 text-[#F5B800]" />
              <span>Sign In Page</span>
            </button>
          </div>
        </div>

        {/* 4 Stat Cards matching Video */}
        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
          <div className="flex items-center justify-between rounded-2xl border border-[#EAE2D6] dark:border-[#F5B800]/20 bg-white dark:bg-[#17120B] p-5 shadow-sm">
            <div>
              <div className="text-xs font-semibold text-[#6B6257] dark:text-stone-400">
                Orders
              </div>
              <div className="mt-1 text-3xl font-extrabold tabular-nums text-[#1A1510] dark:text-white">
                {orderHistory.length}
              </div>
            </div>
            <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-[#FEF3C7] dark:bg-[#F5B800]/15 text-[#B45309] dark:text-[#F5B800]">
              <ShoppingBag className="h-5 w-5" />
            </div>
          </div>

          <div className="flex items-center justify-between rounded-2xl border border-[#EAE2D6] dark:border-[#F5B800]/20 bg-white dark:bg-[#17120B] p-5 shadow-sm">
            <div>
              <div className="text-xs font-semibold text-[#6B6257] dark:text-stone-400">
                Sign-Ins
              </div>
              <div className="mt-1 text-3xl font-extrabold tabular-nums text-[#1A1510] dark:text-white">
                {signInLogs.length}
              </div>
            </div>
            <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-[#FEF3C7] dark:bg-[#F5B800]/15 text-[#B45309] dark:text-[#F5B800]">
              <Users className="h-5 w-5" />
            </div>
          </div>

          <div className="flex items-center justify-between rounded-2xl border border-[#EAE2D6] dark:border-[#F5B800]/20 bg-white dark:bg-[#17120B] p-5 shadow-sm">
            <div>
              <div className="text-xs font-semibold text-[#6B6257] dark:text-stone-400">
                Unique Emails
              </div>
              <div className="mt-1 text-3xl font-extrabold tabular-nums text-[#1A1510] dark:text-white">
                {uniqueEmailsCount}
              </div>
            </div>
            <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-[#FEF3C7] dark:bg-[#F5B800]/15 text-[#B45309] dark:text-[#F5B800]">
              <Mail className="h-5 w-5" />
            </div>
          </div>

          <div className="flex items-center justify-between rounded-2xl border border-[#EAE2D6] dark:border-[#F5B800]/20 bg-white dark:bg-[#17120B] p-5 shadow-sm">
            <div>
              <div className="text-xs font-semibold text-[#6B6257] dark:text-stone-400">
                Visits
              </div>
              <div className="mt-1 text-3xl font-extrabold tabular-nums text-[#1A1510] dark:text-white">
                {visitLogs.length}
              </div>
            </div>
            <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-[#FEF3C7] dark:bg-[#F5B800]/15 text-[#B45309] dark:text-[#F5B800]">
              <Eye className="h-5 w-5" />
            </div>
          </div>
        </div>

        {/* Sign-Ins & Visits Log Table Panel matching Video */}
        <div className="overflow-hidden rounded-2xl border border-[#EAE2D6] dark:border-[#F5B800]/20 bg-white dark:bg-[#17120B] shadow-sm">
          <div className="border-b border-[#EAE2D6] dark:border-white/10 p-4 space-y-3">
            {/* Tabs */}
            <div className="flex flex-wrap items-center gap-2">
              <button
                type="button"
                onClick={() => setActiveTab('signins')}
                className={`inline-flex items-center gap-1.5 rounded-full px-4 py-2 text-xs font-bold transition-colors cursor-pointer ${
                  activeTab === 'signins'
                    ? 'bg-[#F5B800] text-[#14100B]'
                    : 'bg-[#F1EAE0] dark:bg-[#110D08] text-[#4A4238] dark:text-stone-300'
                }`}
              >
                <Users className="h-3.5 w-3.5" />
                <span>Sign-Ins ({signInLogs.length})</span>
              </button>

              <button
                type="button"
                onClick={() => setActiveTab('visits')}
                className={`inline-flex items-center gap-1.5 rounded-full px-4 py-2 text-xs font-bold transition-colors cursor-pointer ${
                  activeTab === 'visits'
                    ? 'bg-[#F5B800] text-[#14100B]'
                    : 'bg-[#F1EAE0] dark:bg-[#110D08] text-[#4A4238] dark:text-stone-300'
                }`}
              >
                <Eye className="h-3.5 w-3.5" />
                <span>Visits ({visitLogs.length})</span>
              </button>
            </div>

            {/* Search Bar + Clear All */}
            <div className="flex flex-wrap items-center justify-between gap-3">
              <div className="relative flex-1 min-w-[200px] max-w-md">
                <Search className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-[#8A7F72]" />
                <input
                  type="search"
                  value={searchTerm}
                  onChange={(e) => setSearchTerm(e.target.value)}
                  placeholder={
                    activeTab === 'signins'
                      ? 'Search name or email...'
                      : 'Search page or device...'
                  }
                  className="w-full rounded-full border border-[#E5DDD0] dark:border-white/15 bg-[#FAF6F0] dark:bg-[#110D08] py-2 pl-9 pr-4 text-xs text-[#1A1510] dark:text-white focus:border-[#F5B800] focus:outline-none"
                />
              </div>

              <button
                type="button"
                onClick={() => onClearAllLogs(activeTab)}
                className="inline-flex items-center gap-1.5 rounded-full border border-[#E5DDD0] dark:border-white/15 px-3.5 py-1.5 text-xs font-semibold text-[#574F45] dark:text-stone-300 hover:border-red-400 hover:text-red-500 cursor-pointer"
              >
                <Trash2 className="h-3.5 w-3.5" />
                <span>Clear All</span>
              </button>
            </div>
          </div>

          {activeTab === 'signins' ? (
            filteredSignIns.length === 0 ? (
              <div className="py-12 text-center space-y-2">
                <User className="mx-auto h-8 w-8 text-[#8A7F72]" />
                <p className="text-xs font-medium text-[#6B6257] dark:text-stone-400">
                  Abhi koi sign-in record nahi hai. Sign In Page se login karein.
                </p>
              </div>
            ) : (
              <div className="overflow-x-auto">
                <table className="w-full text-left text-xs">
                  <thead className="border-b border-[#EAE2D6] dark:border-white/10 bg-[#FAF6F0]/70 dark:bg-[#110D08] text-[10px] font-bold uppercase tracking-wider text-[#8A7F72] dark:text-stone-400">
                    <tr>
                      <th className="px-5 py-3">Customer Name</th>
                      <th className="px-5 py-3">Email Address</th>
                      <th className="px-5 py-3">Device</th>
                      <th className="px-5 py-3">Signed In Time</th>
                      <th className="px-5 py-3 text-right">Action</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-[#EAE2D6]/70 dark:divide-white/10">
                    {filteredSignIns.map((entry) => (
                      <tr
                        key={entry.id}
                        className="hover:bg-[#FAF6F0]/60 dark:hover:bg-[#221A10]/60"
                      >
                        <td className="px-5 py-3.5">
                          <div className="flex items-center gap-2.5">
                            <span className="flex h-7 w-7 shrink-0 items-center justify-center rounded-full bg-[#F5B800] text-xs font-extrabold text-[#14100B] uppercase">
                              {entry.name.charAt(0)}
                            </span>
                            <span className="font-bold text-[#1A1510] dark:text-white">
                              {entry.name}
                            </span>
                          </div>
                        </td>
                        <td className="px-5 py-3.5 text-[#574F45] dark:text-stone-300">
                          <span className="inline-flex items-center gap-1.5">
                            <Mail className="h-3.5 w-3.5 text-[#B45309] dark:text-[#F5B800]" />
                            {entry.email}
                          </span>
                        </td>
                        <td className="px-5 py-3.5">
                          <span className="inline-flex items-center gap-1 rounded-full border border-[#EAE2D6] dark:border-white/15 bg-[#FAF6F0] dark:bg-[#110D08] px-2.5 py-0.5 text-[11px] font-semibold text-[#1A1510] dark:text-stone-200">
                            {entry.device === 'Mobile' ? (
                              <Smartphone className="h-3 w-3 text-[#B45309] dark:text-[#F5B800]" />
                            ) : (
                              <Monitor className="h-3 w-3 text-[#B45309] dark:text-[#F5B800]" />
                            )}
                            {entry.device}
                          </span>
                        </td>
                        <td className="px-5 py-3.5 tabular-nums text-[#6B6257] dark:text-stone-400">
                          <span className="inline-flex items-center gap-1.5">
                            <Clock className="h-3.5 w-3.5" />
                            {entry.signedInAt}
                          </span>
                        </td>
                        <td className="px-5 py-3.5 text-right">
                          <button
                            type="button"
                            onClick={() => onDeleteSignIn(entry.id)}
                            className="inline-flex items-center gap-1 rounded-full border border-[#E5DDD0] dark:border-white/15 px-2.5 py-1 text-[11px] font-semibold text-[#574F45] dark:text-stone-300 hover:border-red-400 hover:text-red-500 cursor-pointer"
                          >
                            <Trash2 className="h-3 w-3" />
                            <span>Delete</span>
                          </button>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            )
          ) : filteredVisits.length === 0 ? (
            <div className="py-12 text-center space-y-2">
              <Eye className="mx-auto h-8 w-8 text-[#8A7F72]" />
              <p className="text-xs font-medium text-[#6B6257] dark:text-stone-400">
                Abhi koi visit record nahi hai.
              </p>
            </div>
          ) : (
            <div className="overflow-x-auto">
              <table className="w-full text-left text-xs">
                <thead className="border-b border-[#EAE2D6] dark:border-white/10 bg-[#FAF6F0]/70 dark:bg-[#110D08] text-[10px] font-bold uppercase tracking-wider text-[#8A7F72] dark:text-stone-400">
                  <tr>
                    <th className="px-5 py-3">Visited Page</th>
                    <th className="px-5 py-3">Device</th>
                    <th className="px-5 py-3">Time</th>
                    <th className="px-5 py-3 text-right">Action</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-[#EAE2D6]/70 dark:divide-white/10">
                  {filteredVisits.map((visit) => (
                    <tr
                      key={visit.id}
                      className="hover:bg-[#FAF6F0]/60 dark:hover:bg-[#221A10]/60"
                    >
                      <td className="px-5 py-3 font-bold text-[#1A1510] dark:text-white capitalize">
                        {visit.page}
                      </td>
                      <td className="px-5 py-3 text-[#574F45] dark:text-stone-300">
                        {visit.device}
                      </td>
                      <td className="px-5 py-3 tabular-nums text-[#6B6257] dark:text-stone-400">
                        {visit.visitedAt}
                      </td>
                      <td className="px-5 py-3 text-right">
                        <button
                          type="button"
                          onClick={() => onDeleteVisit(visit.id)}
                          className="inline-flex items-center gap-1 rounded-full border border-[#E5DDD0] dark:border-white/15 px-2.5 py-1 text-[11px] font-semibold text-[#574F45] dark:text-stone-300 hover:border-red-400 hover:text-red-500 cursor-pointer"
                        >
                          <Trash2 className="h-3 w-3" />
                          <span>Delete</span>
                        </button>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          )}
        </div>

        {/* Saved Orders & Live Tracker below */}
        <div className="grid grid-cols-1 gap-6 lg:grid-cols-12">
          <div className="lg:col-span-5 rounded-2xl border border-[#EAE2D6] dark:border-[#F5B800]/20 bg-white dark:bg-[#17120B] p-6 space-y-4 shadow-sm">
            <div className="flex items-center gap-2">
              <Flame className="h-5 w-5 text-[#F5B800]" />
              <h2 className="font-display text-2xl font-extrabold uppercase text-[#1A1510] dark:text-white">
                Latest Order Status
              </h2>
            </div>

            {orderHistory[0] ? (
              <div className="rounded-xl border border-emerald-200 dark:border-emerald-500/30 bg-emerald-50/70 dark:bg-emerald-500/10 p-4 space-y-2">
                <div className="flex items-center justify-between">
                  <span className="font-mono text-xs font-extrabold text-[#1A1510] dark:text-white">
                    #{orderHistory[0].orderId}
                  </span>
                  <span className="inline-flex items-center gap-1 text-xs font-bold text-emerald-700 dark:text-emerald-300">
                    <PackageCheck className="h-4 w-4" />
                    <span>Preparing in Stone Oven</span>
                  </span>
                </div>
                <div className="text-xs text-[#574F45] dark:text-stone-300">
                  Delivering to: {orderHistory[0].address}
                </div>
                <div className="text-xs font-bold tabular-nums text-[#1A1510] dark:text-white">
                  Estimated arrival: 30–40 min · Total:{' '}
                  {formatPrice(
                    orderHistory[0].totalUsd,
                    orderHistory[0].totalPkr,
                    orderHistory[0].currency
                  )}
                </div>
              </div>
            ) : (
              <div className="rounded-xl border border-[#EAE2D6] dark:border-white/10 bg-[#FAF6F0] dark:bg-[#110D08] p-4 text-xs text-[#6B6257] dark:text-stone-400">
                No active order found. Place an order from our menu to track it live here.
              </div>
            )}
          </div>

          <div className="lg:col-span-7 rounded-2xl border border-[#EAE2D6] dark:border-[#F5B800]/20 bg-white dark:bg-[#17120B] p-6 space-y-4 shadow-sm">
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-2">
                <Calendar className="h-5 w-5 text-[#B45309] dark:text-[#F5B800]" />
                <h2 className="font-display text-2xl font-extrabold uppercase text-[#1A1510] dark:text-white">
                  Order History
                </h2>
              </div>
              <span className="text-xs font-semibold tabular-nums text-[#6B6257] dark:text-stone-400">
                {orderHistory.length} saved
              </span>
            </div>

            {orderHistory.length === 0 ? (
              <div className="rounded-xl border border-dashed border-[#D5CAB8] dark:border-white/15 py-8 text-center space-y-3">
                <p className="text-sm font-semibold text-[#1A1510] dark:text-white">
                  You haven&apos;t placed an order yet
                </p>
                <button
                  type="button"
                  onClick={onBrowseMenu}
                  className="rounded-xl bg-[#F5B800] px-5 py-2.5 text-xs font-bold uppercase tracking-wider text-[#14100B] hover:bg-[#E0A800] cursor-pointer"
                >
                  Explore Menu
                </button>
              </div>
            ) : (
              <div className="space-y-3">
                {orderHistory.map((ord) => (
                  <div
                    key={ord.orderId}
                    className="flex flex-col gap-3 rounded-xl border border-[#EAE2D6] dark:border-white/10 bg-[#FAF6F0] dark:bg-[#110D08] p-4 sm:flex-row sm:items-center sm:justify-between"
                  >
                    <div className="space-y-1">
                      <div className="flex items-center gap-2 text-xs">
                        <span className="font-mono font-extrabold text-[#B45309] dark:text-[#F5B800]">
                          #{ord.orderId}
                        </span>
                        <span aria-hidden="true">·</span>
                        <span className="text-[#6B6257] dark:text-stone-400">
                          {new Date(ord.createdAt).toLocaleDateString()}
                        </span>
                      </div>
                      <div className="text-sm font-bold text-[#1A1510] dark:text-white">
                        {ord.items
                          .map((i) => `${i.quantity}x ${i.item.name}`)
                          .join(', ')}
                      </div>
                      <div className="text-xs font-bold tabular-nums text-[#4A4238] dark:text-stone-300">
                        Total:{' '}
                        {formatPrice(ord.totalUsd, ord.totalPkr, ord.currency)}
                      </div>
                    </div>

                    <button
                      type="button"
                      onClick={() => onReorder(ord)}
                      className="inline-flex items-center gap-1.5 self-start rounded-xl bg-[#F5B800] px-4 py-2 text-xs font-bold uppercase tracking-wider text-[#14100B] hover:bg-[#E0A800] whitespace-nowrap shrink-0 cursor-pointer"
                    >
                      <RotateCcw className="h-3.5 w-3.5" />
                      <span>Reorder</span>
                    </button>
                  </div>
                ))}
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
