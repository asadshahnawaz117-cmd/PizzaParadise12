import { useEffect, useMemo, useState } from 'react';
import { ArrowRight, Flame, Search, Sparkles, X } from 'lucide-react';
import { AboutGallery } from './components/AboutGallery';
import { CartDrawer } from './components/CartDrawer';
import { CompactShelfPanel } from './components/CompactShelfPanel';
import { EmberBanner } from './components/EmberBanner';
import {
  CateringPage,
  DeliveryFaqPage,
  GalleryPage,
  PastaShakesPage,
  PizzaBuilderPage,
  ReviewsPage,
} from './components/ExtraPages';
import { FoodImage } from './components/FoodImage';
import { Footer } from './components/Footer';
import {
  InstallAppModal,
  QuickSearchModal,
} from './components/HeaderModals';
import { HeroSection } from './components/HeroSection';
import { MenuCard } from './components/MenuCard';
import { Navbar } from './components/Navbar';
import { ProductModal } from './components/ProductModal';
import { PullStringLoginPage } from './components/PullStringLoginPage';
import { Reveal } from './components/Reveal';
import {
  BlogPage,
  CombosPage,
  ContactPage,
  CustomerPage,
  OffersPage,
} from './components/StandalonePages';
import {
  formatPrice,
  INITIAL_REVIEWS,
  KITCHEN_IMAGE_FEAST,
  MENU_ITEMS,
} from './data/menuData';
import {
  deleteSignInFromSupabase,
  deleteVisitFromSupabase,
  fetchSupabaseSnapshots,
  syncOrderToSupabase,
  syncReviewToSupabase,
  syncSignInToSupabase,
  syncVisitToSupabase,
} from './lib/supabase';
import {
  CartItem,
  CurrencyCode,
  CustomerProfile,
  CustomerReview,
  MenuItem,
  OrderRecord,
  PageId,
  PromoOffer,
  SignInLogEntry,
  VisitLogEntry,
} from './types/menu';

type FilterTab = 'all' | 'pizzas' | 'combos' | 'sides' | 'snacks';

interface BeforeInstallPromptEvent extends Event {
  prompt: () => Promise<void>;
  userChoice: Promise<{ outcome: 'accepted' | 'dismissed' }>;
}

const CART_STORAGE_KEY = 'pizza_paradise_cart_v1';
const ORDERS_STORAGE_KEY = 'pizza_paradise_orders_v1';
const CURRENCY_STORAGE_KEY = 'pizza_paradise_currency_v1';
const THEME_STORAGE_KEY = 'pizza_paradise_theme_v1';
const CUSTOMER_STORAGE_KEY = 'pizza_paradise_customer_v1';
const REVIEWS_STORAGE_KEY = 'pizza_paradise_reviews_v1';
const SIGNINS_STORAGE_KEY = 'pizza_paradise_signins_v1';
const VISITS_STORAGE_KEY = 'pizza_paradise_visits_v1';
const FAVORITES_STORAGE_KEY = 'pizza_paradise_favorites_v1';

const VALID_PAGES: PageId[] = [
  'home',
  'menu',
  'combos',
  'offers',
  'about',
  'blog',
  'contact',
  'customer',
  'login',
  'gallery',
  'builder',
  'pasta',
  'catering',
  'reviews',
  'delivery',
];

const DISCOVER_EXPERIENCES: Array<{
  page: PageId;
  title: string;
  subtitle: string;
  image: string;
}> = [
  {
    page: 'gallery',
    title: '12-Photo Gallery',
    subtitle: 'Inspect stone-baked pizzas, skillets & dining rooms',
    image: '/src/assets/images/pepperoni_cheese_pizza_1798624715103.jpg',
  },
  {
    page: 'builder',
    title: 'Custom Pizza Studio',
    subtitle: 'Pick dough, crust, sauce & fresh toppings live',
    image: '/assets/aistudio/unnamed__2__29121081.jpg',
  },
  {
    page: 'pasta',
    title: 'Pasta & Loaded Fries',
    subtitle: 'Creamy Alfredo skillets, lasagna & loaded fries',
    image: '/src/assets/images/creamy_alfredo_pasta_1798624716863.jpg',
  },
  {
    page: 'catering',
    title: 'Party Catering',
    subtitle: 'Birthday packages & group quote estimator',
    image: '/src/assets/images/party_feast_table_1798624717727.jpg',
  },
  {
    page: 'reviews',
    title: 'Guest Reviews',
    subtitle: 'Verified Faisalabad ratings & food feedback',
    image: '/src/assets/images/loaded_zinger_fries_1798624715953.jpg',
  },
  {
    page: 'delivery',
    title: 'Delivery & Kitchen FAQ',
    subtitle: 'Live neighborhood ETA across Faisalabad',
    image: '/src/assets/images/stone_brick_oven_1798624715963.jpg',
  },
];

function detectDevice(): 'Computer' | 'Mobile' {
  if (typeof window === 'undefined') return 'Computer';
  return /Mobi|Android|iPhone|iPad/i.test(window.navigator.userAgent) ||
    window.innerWidth < 768
    ? 'Mobile'
    : 'Computer';
}

function formatNowTime(): string {
  return new Date().toLocaleString('en-US', {
    month: 'short',
    day: 'numeric',
    hour: 'numeric',
    minute: '2-digit',
  });
}

function getInitialPage(): PageId {
  const hash = window.location.hash.replace('#', '') as PageId;
  return VALID_PAGES.includes(hash) ? hash : 'home';
}

export default function App() {
  const [activePage, setActivePage] = useState<PageId>(getInitialPage);
  const [activeFilter, setActiveFilter] = useState<FilterTab>('all');
  const [searchQuery, setSearchQuery] = useState('');

  const [isDark, setIsDark] = useState<boolean>(() => {
    try {
      return localStorage.getItem(THEME_STORAGE_KEY) === 'dark';
    } catch {
      return false;
    }
  });

  const [currency, setCurrency] = useState<CurrencyCode>(() => {
    try {
      const saved = localStorage.getItem(CURRENCY_STORAGE_KEY);
      return saved === 'PKR' || saved === 'USD' ? saved : 'USD';
    } catch {
      return 'USD';
    }
  });

  const [cart, setCart] = useState<CartItem[]>(() => {
    try {
      const raw = localStorage.getItem(CART_STORAGE_KEY);
      return raw ? (JSON.parse(raw) as CartItem[]) : [];
    } catch {
      return [];
    }
  });

  const [orderHistory, setOrderHistory] = useState<OrderRecord[]>(() => {
    try {
      const raw = localStorage.getItem(ORDERS_STORAGE_KEY);
      return raw ? (JSON.parse(raw) as OrderRecord[]) : [];
    } catch {
      return [];
    }
  });

  const [customer, setCustomer] = useState<CustomerProfile | null>(() => {
    try {
      const raw = localStorage.getItem(CUSTOMER_STORAGE_KEY);
      return raw ? (JSON.parse(raw) as CustomerProfile) : null;
    } catch {
      return null;
    }
  });

  const [reviews, setReviews] = useState<CustomerReview[]>(() => {
    try {
      const raw = localStorage.getItem(REVIEWS_STORAGE_KEY);
      return raw ? (JSON.parse(raw) as CustomerReview[]) : INITIAL_REVIEWS;
    } catch {
      return INITIAL_REVIEWS;
    }
  });

  const [signInLogs, setSignInLogs] = useState<SignInLogEntry[]>(() => {
    try {
      const raw = localStorage.getItem(SIGNINS_STORAGE_KEY);
      return raw ? (JSON.parse(raw) as SignInLogEntry[]) : [];
    } catch {
      return [];
    }
  });

  const [visitLogs, setVisitLogs] = useState<VisitLogEntry[]>(() => {
    try {
      const raw = localStorage.getItem(VISITS_STORAGE_KEY);
      return raw ? (JSON.parse(raw) as VisitLogEntry[]) : [];
    } catch {
      return [];
    }
  });

  const [favorites, setFavorites] = useState<string[]>(() => {
    try {
      const raw = localStorage.getItem(FAVORITES_STORAGE_KEY);
      return raw ? (JSON.parse(raw) as string[]) : [];
    } catch {
      return [];
    }
  });

  const [activePromo, setActivePromo] = useState<PromoOffer | null>(null);
  const [selectedItem, setSelectedItem] = useState<MenuItem | null>(null);
  const [isCartOpen, setIsCartOpen] = useState(false);
  const [isSearchOpen, setIsSearchOpen] = useState(false);
  const [isInstallOpen, setIsInstallOpen] = useState(false);
  const [deferredPrompt, setDeferredPrompt] =
    useState<BeforeInstallPromptEvent | null>(null);

  useEffect(() => {
    const root = document.documentElement;
    if (isDark) root.classList.add('dark');
    else root.classList.remove('dark');
    try {
      localStorage.setItem(THEME_STORAGE_KEY, isDark ? 'dark' : 'light');
    } catch {
      // Ignore storage errors
    }
  }, [isDark]);

  useEffect(() => {
    const handleHashChange = () => {
      const hash = window.location.hash.replace('#', '') as PageId;
      if (VALID_PAGES.includes(hash)) {
        setActivePage(hash);
      }
    };
    window.addEventListener('hashchange', handleHashChange);
    return () => window.removeEventListener('hashchange', handleHashChange);
  }, []);

  useEffect(() => {
    const handleBeforeInstall = (e: Event) => {
      e.preventDefault();
      setDeferredPrompt(e as BeforeInstallPromptEvent);
    };
    window.addEventListener('beforeinstallprompt', handleBeforeInstall);
    return () =>
      window.removeEventListener('beforeinstallprompt', handleBeforeInstall);
  }, []);

  useEffect(() => {
    try {
      localStorage.setItem(CART_STORAGE_KEY, JSON.stringify(cart));
    } catch {
      // Ignore storage errors
    }
  }, [cart]);

  useEffect(() => {
    try {
      localStorage.setItem(ORDERS_STORAGE_KEY, JSON.stringify(orderHistory));
    } catch {
      // Ignore storage errors
    }
  }, [orderHistory]);

  useEffect(() => {
    try {
      localStorage.setItem(CURRENCY_STORAGE_KEY, currency);
    } catch {
      // Ignore storage errors
    }
  }, [currency]);

  useEffect(() => {
    try {
      if (customer) {
        localStorage.setItem(CUSTOMER_STORAGE_KEY, JSON.stringify(customer));
      } else {
        localStorage.removeItem(CUSTOMER_STORAGE_KEY);
      }
    } catch {
      // Ignore storage errors
    }
  }, [customer]);

  useEffect(() => {
    try {
      localStorage.setItem(REVIEWS_STORAGE_KEY, JSON.stringify(reviews));
    } catch {
      // Ignore storage errors
    }
  }, [reviews]);

  useEffect(() => {
    try {
      localStorage.setItem(SIGNINS_STORAGE_KEY, JSON.stringify(signInLogs));
    } catch {
      // Ignore storage errors
    }
  }, [signInLogs]);

  useEffect(() => {
    try {
      localStorage.setItem(VISITS_STORAGE_KEY, JSON.stringify(visitLogs));
    } catch {
      // Ignore storage errors
    }
  }, [visitLogs]);

  useEffect(() => {
    try {
      localStorage.setItem(FAVORITES_STORAGE_KEY, JSON.stringify(favorites));
    } catch {
      // Ignore storage errors
    }
  }, [favorites]);

  useEffect(() => {
    let active = true;
    fetchSupabaseSnapshots().then((snap) => {
      if (!active) return;
      if (snap.orders?.length) setOrderHistory(snap.orders);
      if (snap.signIns?.length) setSignInLogs(snap.signIns);
      if (snap.visits?.length) setVisitLogs(snap.visits);
      if (snap.reviews?.length) setReviews(snap.reviews);
    });
    return () => {
      active = false;
    };
  }, []);

  const totalCartCount = useMemo(
    () => cart.reduce((sum, entry) => sum + entry.quantity, 0),
    [cart]
  );

  const navigateToPage = (page: PageId, presetFilter?: FilterTab) => {
    setActivePage(page);
    if (presetFilter) {
      setActiveFilter(presetFilter);
    } else if (page === 'menu') {
      setActiveFilter('all');
    }
    if (window.location.hash !== `#${page}`) {
      window.history.pushState(null, '', `#${page}`);
    }
    if (page !== 'customer' && page !== 'login') {
      const visitEntry: VisitLogEntry = {
        id: `vis-${Date.now()}`,
        page,
        device: detectDevice(),
        visitedAt: formatNowTime(),
      };
      setVisitLogs((prev) => [visitEntry, ...prev].slice(0, 30));
      void syncVisitToSupabase(visitEntry);
    }
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleToggleFavorite = (itemId: string) => {
    setFavorites((prev) =>
      prev.includes(itemId)
        ? prev.filter((id) => id !== itemId)
        : [...prev, itemId]
    );
  };

  const handlePullStringSignIn = ({
    name,
    email,
  }: {
    name: string;
    email: string;
  }) => {
    const entryId =
      typeof crypto !== 'undefined' && typeof crypto.randomUUID === 'function'
        ? crypto.randomUUID()
        : `00000000-0000-4000-8000-${String(Date.now()).padStart(12, '0').slice(-12)}`;
    const newEntry: SignInLogEntry = {
      id: entryId,
      name,
      email,
      device: detectDevice(),
      signedInAt: formatNowTime(),
    };
    setSignInLogs((prev) => [newEntry, ...prev].slice(0, 30));
    void syncSignInToSupabase(newEntry);
    setCustomer((prev) => ({
      name,
      email,
      phone: prev?.phone ?? '+92 300 1234567',
      address: prev?.address ?? 'Main Boulevard, Faisalabad, Pakistan',
    }));
    navigateToPage('customer');
  };

  const handleQuickAdd = (item: MenuItem) => {
    const cartKey = `${item.id}__default`;
    setCart((prev) => {
      const existing = prev.find((c) => c.cartKey === cartKey);
      if (existing) {
        return prev.map((c) =>
          c.cartKey === cartKey ? { ...c, quantity: c.quantity + 1 } : c
        );
      }
      return [
        ...prev,
        {
          cartKey,
          item,
          quantity: 1,
          size: item.customizable ? 'Regular' : undefined,
          crust: item.customizable ? 'Classic Pan' : undefined,
          unitPriceUsd: item.priceUsd,
          unitPricePkr: item.pricePkr,
        },
      ];
    });
  };

  const handleAddCustomized = (payload: Omit<CartItem, 'cartKey'>) => {
    const cartKey = [
      payload.item.id,
      payload.size || 'std',
      payload.crust || 'std',
      payload.notes || '',
    ].join('__');

    setCart((prev) => {
      const existing = prev.find((c) => c.cartKey === cartKey);
      if (existing) {
        return prev.map((c) =>
          c.cartKey === cartKey
            ? { ...c, quantity: c.quantity + payload.quantity }
            : c
        );
      }
      return [...prev, { ...payload, cartKey }];
    });
  };

  const handleUpdateQuantity = (cartKey: string, delta: number) => {
    setCart((prev) =>
      prev
        .map((c) =>
          c.cartKey === cartKey ? { ...c, quantity: c.quantity + delta } : c
        )
        .filter((c) => c.quantity > 0)
    );
  };

  const handleRemoveItem = (cartKey: string) => {
    setCart((prev) => prev.filter((c) => c.cartKey !== cartKey));
  };

  const handlePlaceOrder = (details: {
    customerName: string;
    phone: string;
    address: string;
    paymentMethod: 'cod' | 'card';
    totalUsd: number;
    totalPkr: number;
  }): OrderRecord => {
    const record: OrderRecord = {
      orderId: `PP-${Math.floor(1000 + Math.random() * 9000)}`,
      customerName: details.customerName,
      phone: details.phone,
      address: details.address,
      paymentMethod: details.paymentMethod,
      promoCode: activePromo?.code,
      discountPercent: activePromo?.discountPercent,
      items: cart,
      totalUsd: details.totalUsd,
      totalPkr: details.totalPkr,
      currency,
      createdAt: new Date().toISOString(),
    };

    setOrderHistory((prev) => [record, ...prev].slice(0, 12));
    void syncOrderToSupabase(record);
    setCart([]);
    setActivePromo(null);
    return record;
  };

  const handleReorder = (order: OrderRecord) => {
    setCart((prev) => {
      const next = [...prev];
      for (const orderItem of order.items) {
        const idx = next.findIndex((c) => c.cartKey === orderItem.cartKey);
        if (idx >= 0) {
          next[idx] = {
            ...next[idx],
            quantity: next[idx].quantity + orderItem.quantity,
          };
        } else {
          next.push({ ...orderItem });
        }
      }
      return next;
    });
    setIsCartOpen(true);
  };

  const handleTriggerNativeInstall = async () => {
    if (!deferredPrompt) return;
    await deferredPrompt.prompt();
    await deferredPrompt.userChoice;
    setDeferredPrompt(null);
  };

  const query = searchQuery.trim().toLowerCase();

  const pizzas = useMemo(
    () =>
      MENU_ITEMS.filter(
        (i) =>
          i.category === 'pizzas' &&
          (!query ||
            i.name.toLowerCase().includes(query) ||
            i.description.toLowerCase().includes(query))
      ),
    [query]
  );

  const combos = useMemo(
    () =>
      MENU_ITEMS.filter(
        (i) =>
          i.category === 'combos' &&
          (!query ||
            i.name.toLowerCase().includes(query) ||
            i.description.toLowerCase().includes(query))
      ),
    [query]
  );

  const sides = useMemo(
    () =>
      MENU_ITEMS.filter(
        (i) =>
          i.category === 'sides' &&
          (!query ||
            i.name.toLowerCase().includes(query) ||
            i.description.toLowerCase().includes(query))
      ),
    [query]
  );

  const snacks = useMemo(
    () =>
      MENU_ITEMS.filter(
        (i) =>
          i.category === 'snacks' &&
          (!query ||
            i.name.toLowerCase().includes(query) ||
            i.description.toLowerCase().includes(query))
      ),
    [query]
  );

  const filteredFlatList = useMemo(() => {
    if (activeFilter === 'pizzas') return pizzas;
    if (activeFilter === 'combos') return combos;
    if (activeFilter === 'sides') return sides;
    if (activeFilter === 'snacks') return snacks;
    return [...pizzas, ...combos, ...sides, ...snacks];
  }, [activeFilter, pizzas, combos, sides, snacks]);

  const showGroupedLayout = activeFilter === 'all' && !query;

  const sidebarCategories: Array<{
    id: FilterTab;
    label: string;
    count: number;
  }> = [
    { id: 'all', label: 'All Items', count: MENU_ITEMS.length },
    { id: 'pizzas', label: 'Classic Pizzas', count: 6 },
    { id: 'combos', label: 'Bestseller Combos', count: 4 },
    { id: 'sides', label: 'Pasta & Fries', count: 4 },
    { id: 'snacks', label: 'Burgers & Wings', count: 4 },
  ];

  const renderStandaloneMenuPage = () => (
    <div>
      <EmberBanner
        kicker="Stone-Baked Kitchen · Faisalabad"
        titlePrefix="Our Delicious"
        titleAccent="Menu"
        subtitle="Freshly stone-baked pizzas, creamy Alfredo skillets, stuffed wraps, crispy zinger burgers, and loaded fries."
        backgroundImage={KITCHEN_IMAGE_FEAST}
      />

      <div className="mx-auto max-w-7xl px-4 py-10 sm:px-6 lg:px-8 sm:py-12">
        <div className="grid grid-cols-1 gap-8 lg:grid-cols-12 items-start">
          {/* Left Sticky Sidebar matching Video */}
          <aside className="lg:col-span-3 lg:sticky lg:top-24 rounded-2xl border border-[#EAE2D6] dark:border-[#F5B800]/25 bg-white dark:bg-[#17120B] p-4 shadow-sm space-y-4">
            <h2 className="font-display text-2xl font-extrabold uppercase text-[#1A1510] dark:text-white px-1">
              Categories
            </h2>

            <div className="space-y-1">
              {sidebarCategories.map((cat) => {
                const isSelected = activeFilter === cat.id;
                return (
                  <button
                    key={cat.id}
                    type="button"
                    onClick={() => setActiveFilter(cat.id)}
                    className={`flex w-full items-center justify-between rounded-xl px-3.5 py-2.5 text-xs font-bold transition-colors cursor-pointer ${
                      isSelected
                        ? 'bg-[#F5B800] text-[#14100B]'
                        : 'text-[#4A4238] dark:text-stone-300 hover:bg-[#FAF6F0] dark:hover:bg-[#241C12]'
                    }`}
                  >
                    <span>{cat.label}</span>
                    <span className="tabular-nums opacity-85">{cat.count}</span>
                  </button>
                );
              })}
            </div>

            {/* Sidebar Filter Input */}
            <div className="relative pt-2 border-t border-[#EAE2D6] dark:border-white/10">
              <Search className="pointer-events-none absolute left-3 top-[1.35rem] h-3.5 w-3.5 text-[#8A7F72]" />
              <input
                type="search"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder="Filter menu..."
                className="w-full rounded-xl border border-[#E5DDD0] dark:border-white/15 bg-[#FAF6F0] dark:bg-[#110D08] py-2 pl-8 pr-3 text-xs text-[#1A1510] dark:text-white placeholder:text-[#8A7F72] focus:border-[#F5B800] focus:outline-none"
              />
            </div>

            {/* Currency Toggle inside Sidebar */}
            <div className="flex rounded-xl border border-[#E5DDD0] dark:border-white/15 bg-[#FAF6F0] dark:bg-[#110D08] p-1">
              {(['USD', 'PKR'] as const).map((code) => (
                <button
                  key={code}
                  type="button"
                  onClick={() => setCurrency(code)}
                  className={`flex-1 rounded-lg py-1.5 text-xs font-bold transition-colors cursor-pointer ${
                    currency === code
                      ? 'bg-[#F5B800] text-[#14100B]'
                      : 'text-[#6B6257] dark:text-stone-400'
                  }`}
                >
                  {code === 'USD' ? '$ USD' : 'Rs. PKR'}
                </button>
              ))}
            </div>
          </aside>

          {/* Right Product Grid + Bottom Promo Bar matching Video */}
          <div className="lg:col-span-9 space-y-8">
            <div className="flex flex-wrap items-end justify-between gap-3">
              <div>
                <h2 className="font-display text-3xl font-extrabold uppercase text-[#1A1510] dark:text-white">
                  {sidebarCategories.find((c) => c.id === activeFilter)?.label ??
                    'All Items'}
                </h2>
                <p className="text-xs text-[#6B6257] dark:text-stone-400">
                  Showing {filteredFlatList.length} items
                </p>
              </div>

              <button
                type="button"
                onClick={() => navigateToPage('builder')}
                className="inline-flex items-center gap-1.5 rounded-full border border-[#EAE2D6] dark:border-[#F5B800]/30 bg-white dark:bg-[#17120B] px-4 py-2 text-xs font-bold text-[#B45309] dark:text-[#F5B800] hover:border-[#F5B800] cursor-pointer"
              >
                <Sparkles className="h-3.5 w-3.5" />
                <span>Custom Pizza Studio</span>
              </button>
            </div>

            {filteredFlatList.length === 0 ? (
              <div className="rounded-2xl border border-[#EAE2D6] dark:border-white/15 bg-white dark:bg-[#17120B] p-10 text-center">
                <p className="text-sm font-bold text-[#1A1510] dark:text-white">
                  No dishes matched &ldquo;{searchQuery}&rdquo;.
                </p>
                <button
                  type="button"
                  onClick={() => {
                    setSearchQuery('');
                    setActiveFilter('all');
                  }}
                  className="mt-4 rounded-xl bg-[#F5B800] px-4 py-2 text-xs font-bold text-[#14100B] cursor-pointer"
                >
                  Reset Filter
                </button>
              </div>
            ) : (
              <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3">
                {filteredFlatList.map((item) => (
                  <MenuCard
                    key={item.id}
                    item={item}
                    currency={currency}
                    isFavorite={favorites.includes(item.id)}
                    onToggleFavorite={handleToggleFavorite}
                    onAddToCart={handleQuickAdd}
                    onSelectItem={setSelectedItem}
                  />
                ))}
              </div>
            )}

            {/* Bottom Special Combo Deal Bar matching Video */}
            <div className="flex flex-col items-start justify-between gap-4 rounded-2xl border border-[#F5B800]/30 bg-[#120E09] p-6 text-white shadow-xl sm:flex-row sm:items-center">
              <div className="flex items-center gap-3">
                <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-[#F5B800]/15 text-[#F5B800]">
                  <Flame className="h-6 w-6" />
                </div>
                <div>
                  <h3 className="text-lg font-extrabold text-white">
                    Special Combo Deal
                  </h3>
                  <p className="text-xs text-stone-300">
                    Stuffed Wraps / Pizza + Loaded Fries + Garlic Dip — bundled value
                  </p>
                </div>
              </div>

              <div className="flex items-center gap-4 self-end sm:self-center">
                <div className="text-right">
                  <div className="text-[11px] text-stone-400">Starting Only</div>
                  <div className="text-xl font-extrabold tabular-nums text-[#F5B800]">
                    {formatPrice(10.99, 1190, currency)}
                  </div>
                </div>
                <button
                  type="button"
                  onClick={() => navigateToPage('combos')}
                  className="btn-shimmer inline-flex items-center gap-1.5 rounded-full bg-[#F5B800] px-5 py-2.5 text-xs font-extrabold text-[#14100B] hover:bg-[#E0A800] whitespace-nowrap shrink-0 cursor-pointer"
                >
                  <span>Order Now</span>
                  <ArrowRight className="h-3.5 w-3.5" />
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );

  const renderHomeMenuCatalog = () => (
    <section id="menu-catalog" className="py-10 sm:py-12">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 space-y-10">
        <div className="text-center space-y-1.5">
          <div className="flex items-center justify-center gap-3 text-xs font-bold uppercase tracking-[0.22em] text-[#C81E1E] dark:text-[#F5B800]">
            <span className="h-px w-8 bg-[#C81E1E]/40 dark:bg-[#F5B800]/40" aria-hidden="true" />
            <span>Our Signature</span>
            <span className="h-px w-8 bg-[#C81E1E]/40 dark:bg-[#F5B800]/40" aria-hidden="true" />
          </div>
          <h2 className="font-display text-4xl font-extrabold uppercase tracking-tight text-[#1A1510] dark:text-white sm:text-5xl">
            Most Loved Menu
          </h2>
        </div>

        {/* Search, Filter Tabs & Currency Bar */}
        <div className="flex flex-col gap-3 rounded-2xl border border-[#EAE2D6] dark:border-[#F5B800]/20 bg-white dark:bg-[#17120B] p-3.5 shadow-sm lg:flex-row lg:items-center lg:justify-between">
          <div
            role="tablist"
            aria-label="Menu Categories"
            className="flex flex-wrap items-center gap-2"
          >
            {(
              [
                { id: 'all', label: 'All' },
                { id: 'pizzas', label: 'Classic Pizzas' },
                { id: 'combos', label: 'Bestseller Combos' },
                { id: 'sides', label: 'Pasta & Fries' },
                { id: 'snacks', label: 'Burgers & Wings' },
              ] as const
            ).map((tab) => (
              <button
                key={tab.id}
                type="button"
                role="tab"
                aria-selected={activeFilter === tab.id}
                onClick={() => setActiveFilter(tab.id)}
                className={`rounded-lg px-4 py-2 text-xs font-bold transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                  activeFilter === tab.id
                    ? 'bg-[#F5B800] text-[#14100B]'
                    : 'bg-[#F1EAE0] dark:bg-[#110D08] text-[#4A4238] dark:text-stone-300 hover:bg-[#E7DDD0] dark:hover:bg-[#241C12] hover:text-[#1A1510] dark:hover:text-white'
                }`}
              >
                {tab.label}
              </button>
            ))}
          </div>

          <div className="flex flex-wrap items-center gap-3">
            <div className="relative flex-1 sm:w-64 sm:flex-none">
              <Search className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-[#6B6257] dark:text-stone-400" />
              <input
                type="search"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder="Search pizza, alfredo, fries, burgers..."
                aria-label="Search menu items"
                className="w-full rounded-lg border border-[#E5DDD0] dark:border-white/15 bg-[#FAF6F0] dark:bg-[#110D08] py-2 pl-9 pr-8 text-xs text-[#1A1510] dark:text-white placeholder:text-[#8A7F72] dark:placeholder:text-stone-400 focus:border-[#F5B800] focus:outline-none"
              />
              {searchQuery && (
                <button
                  type="button"
                  onClick={() => setSearchQuery('')}
                  aria-label="Clear search"
                  className="absolute right-2.5 top-1/2 -translate-y-1/2 text-[#6B6257] dark:text-stone-400 hover:text-[#1A1510] dark:hover:text-white cursor-pointer"
                >
                  <X className="h-3.5 w-3.5" />
                </button>
              )}
            </div>

            <div
              className="inline-flex rounded-lg border border-[#E5DDD0] dark:border-white/15 bg-[#FAF6F0] dark:bg-[#110D08] p-0.5"
              role="group"
              aria-label="Select currency"
            >
              {(['USD', 'PKR'] as const).map((code) => (
                <button
                  key={code}
                  type="button"
                  onClick={() => setCurrency(code)}
                  className={`rounded-md px-2.5 py-1.5 text-xs font-bold transition-colors cursor-pointer ${
                    currency === code
                      ? 'bg-[#F5B800] text-[#14100B]'
                      : 'text-[#6B6257] dark:text-stone-400 hover:text-[#1A1510] dark:hover:text-white'
                  }`}
                >
                  {code === 'USD' ? '$ USD' : 'Rs. PKR'}
                </button>
              ))}
            </div>
          </div>
        </div>

        {showGroupedLayout ? (
          <>
            {/* Classic Pizzas Grid */}
            <Reveal>
              <div>
                <div className="mb-5 flex items-center justify-between gap-4">
                  <div className="flex items-center gap-2.5">
                    <span className="h-2.5 w-2.5 rotate-45 bg-[#F5B800]" aria-hidden="true" />
                    <h3 className="font-display text-3xl font-extrabold uppercase tracking-wide text-[#1A1510] dark:text-white">
                      Classic Pizzas
                    </h3>
                  </div>
                  <button
                    type="button"
                    onClick={() => navigateToPage('builder')}
                    className="group inline-flex items-center gap-1.5 text-xs font-bold uppercase tracking-wider text-[#B45309] dark:text-[#F5B800] hover:text-[#1A1510] dark:hover:text-white whitespace-nowrap shrink-0 cursor-pointer"
                  >
                    <span>Custom Pizza Builder</span>
                    <ArrowRight className="h-3.5 w-3.5 transition-transform duration-200 group-hover:translate-x-1" />
                  </button>
                </div>

                <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3">
                  {pizzas.map((item) => (
                    <MenuCard
                      key={item.id}
                      item={item}
                      currency={currency}
                      isFavorite={favorites.includes(item.id)}
                      onToggleFavorite={handleToggleFavorite}
                      onAddToCart={handleQuickAdd}
                      onSelectItem={setSelectedItem}
                    />
                  ))}
                </div>
              </div>
            </Reveal>

            {/* Bestseller Combos Grid */}
            <Reveal delayMs={80}>
              <div>
                <div className="mb-5 flex items-center justify-between gap-4">
                  <div className="flex items-center gap-2.5">
                    <span className="h-2.5 w-2.5 rotate-45 bg-[#F5B800]" aria-hidden="true" />
                    <h3 className="font-display text-3xl font-extrabold uppercase tracking-wide text-[#1A1510] dark:text-white">
                      Bestseller Combos
                    </h3>
                  </div>
                  <button
                    type="button"
                    onClick={() => navigateToPage('combos')}
                    className="group inline-flex items-center gap-1.5 text-xs font-bold uppercase tracking-wider text-[#B45309] dark:text-[#F5B800] hover:text-[#1A1510] dark:hover:text-white whitespace-nowrap shrink-0 cursor-pointer"
                  >
                    <span>Open Combos Page</span>
                    <ArrowRight className="h-3.5 w-3.5 transition-transform duration-200 group-hover:translate-x-1" />
                  </button>
                </div>

                <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4">
                  {combos.map((item) => (
                    <MenuCard
                      key={item.id}
                      item={item}
                      currency={currency}
                      isFavorite={favorites.includes(item.id)}
                      onToggleFavorite={handleToggleFavorite}
                      onAddToCart={handleQuickAdd}
                      onSelectItem={setSelectedItem}
                    />
                  ))}
                </div>
              </div>
            </Reveal>

            {/* Pasta & Sides + Burgers & Wings */}
            <Reveal delayMs={120}>
              <div className="grid grid-cols-1 gap-6 lg:grid-cols-2">
                <CompactShelfPanel
                  title="Pasta & Loaded Fries"
                  items={sides}
                  currency={currency}
                  onAddToCart={handleQuickAdd}
                  onSelectItem={setSelectedItem}
                  onViewAll={() => navigateToPage('pasta')}
                />
                <CompactShelfPanel
                  title="Burgers & Wings"
                  items={snacks}
                  currency={currency}
                  onAddToCart={handleQuickAdd}
                  onSelectItem={setSelectedItem}
                  onViewAll={() => navigateToPage('menu', 'snacks')}
                />
              </div>
            </Reveal>
          </>
        ) : (
          <div>
            <div className="mb-5 flex items-center justify-between gap-4">
              <h3 className="font-display text-3xl font-extrabold uppercase tracking-wide text-[#1A1510] dark:text-white">
                {query
                  ? `Results for "${searchQuery}"`
                  : activeFilter === 'pizzas'
                    ? 'Classic Pizzas'
                    : activeFilter === 'combos'
                      ? 'Bestseller Combos'
                      : activeFilter === 'snacks'
                        ? 'Burgers & Wings'
                        : 'Pasta & Loaded Fries'}
              </h3>
              <button
                type="button"
                onClick={() => {
                  setActiveFilter('all');
                  setSearchQuery('');
                }}
                className="text-xs font-bold uppercase tracking-wider text-[#B45309] dark:text-[#F5B800] hover:text-[#1A1510] dark:hover:text-white cursor-pointer"
              >
                Show Full Menu
              </button>
            </div>

            {filteredFlatList.length === 0 ? (
              <div className="rounded-2xl border border-[#EAE2D6] dark:border-white/15 bg-white dark:bg-[#17120B] p-10 text-center shadow-sm">
                <p className="text-sm font-semibold text-[#1A1510] dark:text-white">
                  No dishes matched &ldquo;{searchQuery}&rdquo;.
                </p>
                <p className="mt-1 text-xs text-[#6B6257] dark:text-stone-400">
                  Try searching for Pepperoni, Alfredo, Fries, Zinger, Ranch, or Wraps.
                </p>
                <button
                  type="button"
                  onClick={() => {
                    setSearchQuery('');
                    setActiveFilter('all');
                  }}
                  className="mt-4 rounded-lg bg-[#F5B800] px-4 py-2 text-xs font-bold uppercase tracking-wider text-[#14100B] hover:bg-[#E0A800] cursor-pointer"
                >
                  Reset Filters
                </button>
              </div>
            ) : (
              <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4">
                {filteredFlatList.map((item) => (
                  <MenuCard
                    key={item.id}
                    item={item}
                    currency={currency}
                    isFavorite={favorites.includes(item.id)}
                    onToggleFavorite={handleToggleFavorite}
                    onAddToCart={handleQuickAdd}
                    onSelectItem={setSelectedItem}
                  />
                ))}
              </div>
            )}
          </div>
        )}
      </div>
    </section>
  );

  const renderDiscoverDirectory = () => (
    <section className="py-10 sm:py-12 border-t border-[#EAE2D6] dark:border-white/10">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 space-y-6">
        <div className="flex flex-col gap-2 sm:flex-row sm:items-end sm:justify-between">
          <div>
            <p className="text-xs font-bold uppercase tracking-[0.2em] text-[#C81E1E] dark:text-[#F5B800]">
              Explore More Pages
            </p>
            <h2 className="font-display text-3xl font-extrabold uppercase text-[#1A1510] dark:text-white sm:text-4xl">
              Discover Pizza Paradise Experiences
            </h2>
          </div>
          <button
            type="button"
            onClick={() => navigateToPage('gallery')}
            className="inline-flex items-center gap-1.5 text-xs font-bold uppercase tracking-wider text-[#B45309] dark:text-[#F5B800] hover:underline cursor-pointer"
          >
            <span>Open Photo Gallery</span>
            <ArrowRight className="h-3.5 w-3.5" />
          </button>
        </div>

        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {DISCOVER_EXPERIENCES.map((exp) => (
            <button
              key={exp.page}
              type="button"
              onClick={() => navigateToPage(exp.page)}
              className="group relative flex h-44 overflow-hidden rounded-2xl border border-[#EAE2D6] dark:border-[#F5B800]/25 bg-[#14100B] text-left shadow-sm transition-all duration-300 hover:-translate-y-1 hover:border-[#F5B800] hover:shadow-xl cursor-pointer"
            >
              <FoodImage
                src={exp.image}
                alt={exp.title}
                className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-108"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-[#0D0A07] via-[#0D0A07]/55 to-transparent" />
              <div className="absolute bottom-4 left-4 right-4 flex items-end justify-between gap-2">
                <div>
                  <h3 className="font-display text-2xl font-extrabold uppercase text-white group-hover:text-[#F5B800] transition-colors">
                    {exp.title}
                  </h3>
                  <p className="text-xs text-stone-300">{exp.subtitle}</p>
                </div>
                <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-[#F5B800] text-[#14100B] transition-transform duration-200 group-hover:translate-x-1">
                  <ArrowRight className="h-4 w-4" />
                </span>
              </div>
            </button>
          ))}
        </div>
      </div>
    </section>
  );

  return (
    <div className="min-h-screen bg-[#FAF6F0] dark:bg-[#0B0805] text-[#1A1510] dark:text-white flex flex-col transition-colors duration-200">
      <Navbar
        activePage={activePage}
        onNavigate={(page) => navigateToPage(page)}
        cartCount={totalCartCount}
        isDark={isDark}
        onToggleTheme={() => setIsDark((d) => !d)}
        onOpenSearch={() => setIsSearchOpen(true)}
        onOpenInstall={() => setIsInstallOpen(true)}
        onOpenCart={() => setIsCartOpen(true)}
        onOpenSignIn={() => navigateToPage('login')}
        onOrderNow={() => navigateToPage('menu', 'pizzas')}
        customer={customer}
      />

      <main key={activePage} className="flex-1 animate-page-enter">
        {activePage === 'home' && (
          <>
            <HeroSection
              currency={currency}
              onOrderNow={() => navigateToPage('menu', 'pizzas')}
              onExploreMenu={() => navigateToPage('menu', 'all')}
              onSelectItem={setSelectedItem}
            />
            {renderHomeMenuCatalog()}
            <Reveal delayMs={60}>{renderDiscoverDirectory()}</Reveal>
            <Reveal delayMs={100}>
              <AboutGallery onOrderNow={() => setIsCartOpen(true)} />
            </Reveal>
          </>
        )}

        {activePage === 'menu' && renderStandaloneMenuPage()}

        {activePage === 'combos' && (
          <CombosPage
            currency={currency}
            onAddToCart={handleQuickAdd}
            onSelectItem={setSelectedItem}
            onGoToOffers={() => navigateToPage('offers')}
          />
        )}

        {activePage === 'offers' && (
          <OffersPage
            currency={currency}
            activePromoCode={activePromo?.code ?? null}
            onApplyPromo={(offer) => {
              setActivePromo(offer);
              setIsCartOpen(true);
            }}
            onOrderNow={() => navigateToPage('menu')}
          />
        )}

        {activePage === 'about' && (
          <AboutGallery standalone onOrderNow={() => navigateToPage('menu')} />
        )}

        {activePage === 'blog' && <BlogPage />}

        {activePage === 'contact' && <ContactPage />}

        {activePage === 'customer' && (
          <CustomerPage
            customer={customer}
            orderHistory={orderHistory}
            signInLogs={signInLogs}
            visitLogs={visitLogs}
            onOpenSignInPage={() => navigateToPage('login')}
            onDeleteSignIn={(id) => {
              setSignInLogs((prev) => prev.filter((s) => s.id !== id));
              void deleteSignInFromSupabase(id);
            }}
            onDeleteVisit={(id) => {
              setVisitLogs((prev) => prev.filter((v) => v.id !== id));
              void deleteVisitFromSupabase(id);
            }}
            onClearAllLogs={(tab) => {
              if (tab === 'signins') setSignInLogs([]);
              else setVisitLogs([]);
            }}
            onReorder={handleReorder}
            onBrowseMenu={() => navigateToPage('menu')}
          />
        )}

        {activePage === 'login' && (
          <PullStringLoginPage
            customer={customer}
            onSignIn={handlePullStringSignIn}
            onBack={() => navigateToPage('customer')}
          />
        )}

        {activePage === 'gallery' && (
          <GalleryPage onGoToMenu={() => navigateToPage('menu')} />
        )}

        {activePage === 'builder' && (
          <PizzaBuilderPage
            currency={currency}
            onAddCustomized={handleAddCustomized}
            onOpenCart={() => setIsCartOpen(true)}
          />
        )}

        {activePage === 'pasta' && (
          <PastaShakesPage
            currency={currency}
            onAddToCart={handleQuickAdd}
            onSelectItem={setSelectedItem}
          />
        )}

        {activePage === 'catering' && <CateringPage currency={currency} />}

        {activePage === 'reviews' && (
          <ReviewsPage
            reviews={reviews}
            onAddReview={(rev) => {
              setReviews((prev) => [rev, ...prev]);
              void syncReviewToSupabase(rev);
            }}
          />
        )}

        {activePage === 'delivery' && (
          <DeliveryFaqPage
            currency={currency}
            onOrderNow={() => navigateToPage('menu')}
          />
        )}
      </main>

      <Footer onNavigate={(page) => navigateToPage(page)} />

      <ProductModal
        item={selectedItem}
        currency={currency}
        onClose={() => setSelectedItem(null)}
        onAddCustomized={handleAddCustomized}
      />

      <CartDrawer
        isOpen={isCartOpen}
        onClose={() => setIsCartOpen(false)}
        cart={cart}
        currency={currency}
        customer={customer}
        activePromo={activePromo}
        onClearPromo={() => setActivePromo(null)}
        orderHistory={orderHistory}
        onUpdateQuantity={handleUpdateQuantity}
        onRemoveItem={handleRemoveItem}
        onPlaceOrder={handlePlaceOrder}
      />

      <QuickSearchModal
        isOpen={isSearchOpen}
        onClose={() => setIsSearchOpen(false)}
        currency={currency}
        onSelectItem={setSelectedItem}
      />

      <InstallAppModal
        isOpen={isInstallOpen}
        onClose={() => setIsInstallOpen(false)}
        canPromptInstall={Boolean(deferredPrompt)}
        onTriggerNativeInstall={handleTriggerNativeInstall}
      />
    </div>
  );
}
