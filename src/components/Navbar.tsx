import { useEffect, useRef, useState } from 'react';
import {
  ChevronDown,
  Download,
  Menu,
  Moon,
  Search,
  ShoppingCart,
  Sun,
  User,
  X,
} from 'lucide-react';
import { CustomerProfile, PageId } from '../types/menu';

interface NavbarProps {
  activePage: PageId;
  onNavigate: (page: PageId) => void;
  cartCount: number;
  isDark: boolean;
  onToggleTheme: () => void;
  onOpenSearch: () => void;
  onOpenInstall: () => void;
  onOpenCart: () => void;
  onOpenSignIn: () => void;
  onOrderNow: () => void;
  customer: CustomerProfile | null;
}

const PRIMARY_PAGES: Array<{ id: PageId; label: string }> = [
  { id: 'home', label: 'Home' },
  { id: 'menu', label: 'Menu' },
  { id: 'combos', label: 'Combos' },
  { id: 'offers', label: 'Offers' },
  { id: 'about', label: 'About Us' },
  { id: 'blog', label: 'Blog' },
  { id: 'contact', label: 'Contact' },
  { id: 'customer', label: 'Customer' },
];

const EXTRA_PAGES: Array<{ id: PageId; label: string; subtitle: string }> = [
  { id: 'gallery', label: 'Photo Gallery', subtitle: '12 Food & Hall Photos' },
  { id: 'builder', label: 'Pizza Builder', subtitle: 'Custom Crust & Toppings' },
  { id: 'pasta', label: 'Pasta & Fries', subtitle: 'Alfredo Skillets & Loaded Fries' },
  { id: 'catering', label: 'Party Catering', subtitle: 'Events & Group Boxes' },
  { id: 'reviews', label: 'Guest Reviews', subtitle: 'Verified Diner Ratings' },
  { id: 'delivery', label: 'Delivery & FAQ', subtitle: 'Faisalabad Zones & ETA' },
];

const ALL_PAGES = [
  ...PRIMARY_PAGES,
  ...EXTRA_PAGES.map(({ id, label }) => ({ id, label })),
];

export function Navbar({
  activePage,
  onNavigate,
  cartCount,
  isDark,
  onToggleTheme,
  onOpenSearch,
  onOpenInstall,
  onOpenCart,
  onOpenSignIn,
  onOrderNow,
  customer,
}: NavbarProps) {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [moreOpen, setMoreOpen] = useState(false);
  const [cartBump, setCartBump] = useState(false);
  const [scrollProgress, setScrollProgress] = useState(0);
  const moreRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const updateScroll = () => {
      const max = document.documentElement.scrollHeight - window.innerHeight;
      setScrollProgress(max > 0 ? Math.min(1, window.scrollY / max) : 0);
    };
    updateScroll();
    window.addEventListener('scroll', updateScroll, { passive: true });
    return () => window.removeEventListener('scroll', updateScroll);
  }, [activePage]);

  useEffect(() => {
    if (cartCount === 0) return;
    setCartBump(true);
    const t = window.setTimeout(() => setCartBump(false), 340);
    return () => window.clearTimeout(t);
  }, [cartCount]);

  useEffect(() => {
    const handleClickOutside = (e: MouseEvent) => {
      if (moreRef.current && !moreRef.current.contains(e.target as Node)) {
        setMoreOpen(false);
      }
    };
    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, []);

  const handlePageSelect = (page: PageId) => {
    setMobileMenuOpen(false);
    setMoreOpen(false);
    onNavigate(page);
  };

  const isExtraActive = EXTRA_PAGES.some((p) => p.id === activePage);
  const activeExtraLabel =
    EXTRA_PAGES.find((p) => p.id === activePage)?.label ?? 'More';

  return (
    <header className="sticky top-0 z-40 border-b border-[#F5B800]/20 bg-[#0F0C08]/95 backdrop-blur-md">
      <div
        aria-hidden="true"
        style={{ transform: `scaleX(${scrollProgress})` }}
        className="pointer-events-none absolute bottom-0 left-0 right-0 h-[2px] origin-left bg-gradient-to-r from-[#F5B800] via-[#F97316] to-[#DC2626] transition-transform duration-75"
      />

      <div className="mx-auto flex max-w-[1440px] items-center justify-between gap-2 px-3 py-2.5 sm:px-5 lg:px-6">
        {/* Left: Brand Logo */}
        <button
          type="button"
          onClick={() => handlePageSelect('home')}
          className="group flex items-center gap-2 text-left text-white whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#F5B800]"
        >
          <img
            src="/assets/aistudio/image_57402800.png"
            alt="Pizza Paradise logo"
            className="h-9 w-9 shrink-0 rounded-full object-cover ring-1 ring-[#F5B800]/50 shadow-md transition-transform duration-300 group-hover:scale-105"
          />
          <span className="font-display text-xl font-extrabold uppercase tracking-wide text-[#F5B800] sm:text-2xl">
            Pizza <span className="text-white">Paradise</span>
          </span>
        </button>

        {/* Center: 8 Primary Page Links + More Dropdown (14 Pages Total) */}
        <nav
          aria-label="Main pages"
          className="hidden xl:flex items-center gap-0.5"
        >
          {PRIMARY_PAGES.map((page) => {
            const isActive = activePage === page.id;
            return (
              <button
                key={page.id}
                type="button"
                onClick={() => handlePageSelect(page.id)}
                aria-current={isActive ? 'page' : undefined}
                className={`rounded-full px-2.5 py-1.5 text-[13px] font-semibold transition-all duration-150 whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#F5B800] ${
                  isActive
                    ? 'bg-[#F5B800] text-[#14100B] font-bold shadow-[0_0_16px_rgba(245,184,0,0.45)]'
                    : 'text-stone-200 hover:bg-white/10 hover:text-[#F5B800]'
                }`}
              >
                {page.label}
              </button>
            );
          })}

          {/* More Pages Dropdown */}
          <div className="relative" ref={moreRef}>
            <button
              type="button"
              onClick={() => setMoreOpen((prev) => !prev)}
              aria-expanded={moreOpen}
              className={`inline-flex items-center gap-1 rounded-full px-2.5 py-1.5 text-[13px] font-semibold transition-all duration-150 whitespace-nowrap shrink-0 cursor-pointer ${
                isExtraActive
                  ? 'bg-[#F5B800] text-[#14100B] font-bold shadow-[0_0_16px_rgba(245,184,0,0.45)]'
                  : 'text-stone-200 hover:bg-white/10 hover:text-[#F5B800]'
              }`}
            >
              <span>{isExtraActive ? activeExtraLabel : 'More'}</span>
              <ChevronDown
                className={`h-3.5 w-3.5 transition-transform duration-150 ${
                  moreOpen ? 'rotate-180' : ''
                }`}
              />
            </button>

            {moreOpen && (
              <div className="animate-modal-in absolute right-0 top-full mt-2 w-64 rounded-2xl border border-[#F5B800]/30 bg-[#14100B] p-2 shadow-2xl">
                {EXTRA_PAGES.map((item) => {
                  const active = activePage === item.id;
                  return (
                    <button
                      key={item.id}
                      type="button"
                      onClick={() => handlePageSelect(item.id)}
                      className={`flex w-full flex-col rounded-xl px-3.5 py-2.5 text-left transition-colors cursor-pointer ${
                        active
                          ? 'bg-[#F5B800] text-[#14100B]'
                          : 'text-stone-200 hover:bg-white/10 hover:text-[#F5B800]'
                      }`}
                    >
                      <span className="text-xs font-bold">{item.label}</span>
                      <span
                        className={`text-[11px] ${
                          active ? 'text-[#14100B]/80' : 'text-stone-400'
                        }`}
                      >
                        {item.subtitle}
                      </span>
                    </button>
                  );
                })}
              </div>
            )}
          </div>
        </nav>

        {/* Right: Grouped Golden Action Bar */}
        <div className="flex items-center gap-2 shrink-0">
          <div className="hidden sm:flex items-center gap-1.5 rounded-full border border-[#F5B800]/30 bg-[#17120B]/90 p-1">
            <button
              type="button"
              onClick={onOpenSearch}
              aria-label="Search menu"
              title="Search menu"
              className="flex h-8 w-8 items-center justify-center rounded-full border border-[#F5B800]/30 bg-[#221A10] text-[#F5B800] transition-colors hover:bg-[#F5B800] hover:text-[#14100B] cursor-pointer"
            >
              <Search className="h-3.5 w-3.5" />
            </button>

            <button
              type="button"
              onClick={onToggleTheme}
              aria-label={isDark ? 'Switch to light theme' : 'Switch to dark theme'}
              title={isDark ? 'Light mode' : 'Dark mode'}
              className="flex h-8 w-8 items-center justify-center rounded-full border border-[#F5B800]/30 bg-[#221A10] text-[#F5B800] transition-colors hover:bg-[#F5B800] hover:text-[#14100B] cursor-pointer"
            >
              {isDark ? <Sun className="h-3.5 w-3.5" /> : <Moon className="h-3.5 w-3.5" />}
            </button>

            <button
              type="button"
              onClick={onOpenInstall}
              className="inline-flex h-8 items-center gap-1.5 rounded-full border border-[#F5B800]/30 bg-[#221A10] px-3 text-xs font-bold text-[#F5B800] transition-colors hover:bg-[#F5B800] hover:text-[#14100B] whitespace-nowrap shrink-0 cursor-pointer"
            >
              <Download className="h-3.5 w-3.5" />
              <span>Install</span>
            </button>

            <button
              type="button"
              onClick={onOpenCart}
              aria-label={`Open cart with ${cartCount} items`}
              className={`relative flex h-8 items-center gap-1 rounded-full border border-[#F5B800]/30 bg-[#221A10] px-2.5 text-[#F5B800] transition-colors hover:bg-[#F5B800] hover:text-[#14100B] cursor-pointer ${
                cartBump ? 'animate-cart-bump' : ''
              }`}
            >
              <ShoppingCart className="h-3.5 w-3.5 shrink-0" />
              {cartCount > 0 && (
                <span className="tabular-nums text-[11px] font-extrabold">
                  {cartCount}
                </span>
              )}
            </button>

            <button
              type="button"
              onClick={onOpenSignIn}
              className="inline-flex h-8 items-center gap-1.5 rounded-full border border-[#F5B800]/30 bg-[#221A10] px-3 text-xs font-bold text-[#F5B800] transition-colors hover:bg-[#F5B800] hover:text-[#14100B] whitespace-nowrap shrink-0 cursor-pointer"
            >
              <User className="h-3.5 w-3.5 shrink-0" />
              <span className="max-w-[84px] truncate">
                {customer ? customer.name.split(' ')[0] : 'Sign In'}
              </span>
            </button>

            <button
              type="button"
              onClick={onOrderNow}
              className="btn-shimmer inline-flex h-8 items-center rounded-full border border-[#F5B800]/50 bg-[#2A2012] px-3.5 text-xs font-extrabold text-[#F5B800] transition-colors hover:bg-[#F5B800] hover:text-[#14100B] whitespace-nowrap shrink-0 cursor-pointer"
            >
              Order Now
            </button>
          </div>

          <button
            type="button"
            onClick={onOpenCart}
            aria-label={`Open cart with ${cartCount} items`}
            className="inline-flex sm:hidden h-9 items-center gap-1.5 rounded-full border border-[#F5B800]/40 bg-[#221A10] px-3 text-xs font-bold text-[#F5B800] cursor-pointer"
          >
            <ShoppingCart className="h-4 w-4" />
            <span className="tabular-nums">{cartCount}</span>
          </button>

          <button
            type="button"
            onClick={() => setMobileMenuOpen((prev) => !prev)}
            aria-expanded={mobileMenuOpen}
            aria-label="Toggle navigation menu"
            className="inline-flex xl:hidden h-9 w-9 items-center justify-center rounded-full border border-[#F5B800]/35 bg-[#1B160F] text-[#F5B800] hover:bg-[#261F15] cursor-pointer"
          >
            {mobileMenuOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
        </div>
      </div>

      {/* Tablet / Mobile Navigation Drawer showing all 14 Pages */}
      {mobileMenuOpen && (
        <div className="border-t border-[#F5B800]/20 bg-[#14100B] px-4 py-4 xl:hidden">
          <nav aria-label="Mobile pages" className="grid grid-cols-2 gap-1.5 sm:grid-cols-4">
            {ALL_PAGES.map((page) => {
              const isActive = activePage === page.id;
              return (
                <button
                  key={page.id}
                  type="button"
                  onClick={() => handlePageSelect(page.id)}
                  className={`rounded-xl px-3 py-2 text-left text-xs font-bold transition-colors cursor-pointer ${
                    isActive
                      ? 'bg-[#F5B800] text-[#14100B]'
                      : 'bg-[#1D1710] text-stone-200 hover:text-[#F5B800]'
                  }`}
                >
                  {page.label}
                </button>
              );
            })}
          </nav>

          <div className="mt-3 grid grid-cols-4 gap-2 border-t border-white/10 pt-3 sm:hidden">
            <button
              type="button"
              onClick={() => {
                setMobileMenuOpen(false);
                onOpenSearch();
              }}
              className="flex flex-col items-center gap-1 rounded-xl bg-[#1D1710] py-2 text-[11px] font-semibold text-[#F5B800] cursor-pointer"
            >
              <Search className="h-4 w-4" />
              <span>Search</span>
            </button>
            <button
              type="button"
              onClick={onToggleTheme}
              className="flex flex-col items-center gap-1 rounded-xl bg-[#1D1710] py-2 text-[11px] font-semibold text-[#F5B800] cursor-pointer"
            >
              {isDark ? <Sun className="h-4 w-4" /> : <Moon className="h-4 w-4" />}
              <span>{isDark ? 'Light' : 'Dark'}</span>
            </button>
            <button
              type="button"
              onClick={() => {
                setMobileMenuOpen(false);
                onOpenInstall();
              }}
              className="flex flex-col items-center gap-1 rounded-xl bg-[#1D1710] py-2 text-[11px] font-semibold text-[#F5B800] cursor-pointer"
            >
              <Download className="h-4 w-4" />
              <span>Install</span>
            </button>
            <button
              type="button"
              onClick={() => {
                setMobileMenuOpen(false);
                onOpenSignIn();
              }}
              className="flex flex-col items-center gap-1 rounded-xl bg-[#1D1710] py-2 text-[11px] font-semibold text-[#F5B800] cursor-pointer"
            >
              <User className="h-4 w-4" />
              <span>{customer ? 'Account' : 'Sign In'}</span>
            </button>
          </div>
        </div>
      )}
    </header>
  );
}
