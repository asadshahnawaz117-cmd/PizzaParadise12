import { useState, type FormEvent } from 'react';
import {
  CheckCircle2,
  Download,
  LogOut,
  Search,
  User,
  X,
} from 'lucide-react';
import { formatPrice, MENU_ITEMS } from '../data/menuData';
import { CurrencyCode, CustomerProfile, MenuItem } from '../types/menu';
import { FoodImage } from './FoodImage';

interface SearchModalProps {
  isOpen: boolean;
  onClose: () => void;
  currency: CurrencyCode;
  onSelectItem: (item: MenuItem) => void;
}

export function QuickSearchModal({
  isOpen,
  onClose,
  currency,
  onSelectItem,
}: SearchModalProps) {
  const [query, setQuery] = useState('');

  if (!isOpen) return null;

  const q = query.trim().toLowerCase();
  const matches = MENU_ITEMS.filter(
    (item) =>
      !q ||
      item.name.toLowerCase().includes(q) ||
      item.category.toLowerCase().includes(q) ||
      item.description.toLowerCase().includes(q)
  ).slice(0, 8);

  return (
    <div
      className="fixed inset-0 z-50 flex items-start justify-center bg-[#0F0C08]/75 p-4 pt-16 backdrop-blur-sm"
      role="dialog"
      aria-modal="true"
      aria-label="Search Menu"
      onClick={onClose}
    >
      <div
        className="animate-modal-in w-full max-w-xl overflow-hidden rounded-2xl border border-[#EAE2D6] dark:border-[#F5B800]/25 bg-white dark:bg-[#17120B] shadow-2xl"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex items-center gap-3 border-b border-[#EAE2D6] dark:border-white/10 px-4 py-3.5">
          <Search className="h-5 w-5 text-[#B45309] dark:text-[#F5B800]" />
          <input
            type="search"
            autoFocus
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Search Special Ranch, Crown Burger, Lasagna, Wraps..."
            className="flex-1 bg-transparent text-sm text-[#1A1510] dark:text-white placeholder:text-[#8A7F72] dark:placeholder:text-stone-400 focus:outline-none"
          />
          <button
            type="button"
            onClick={onClose}
            aria-label="Close search"
            className="flex h-8 w-8 items-center justify-center rounded-lg bg-[#FAF6F0] dark:bg-[#241C12] text-[#1A1510] dark:text-white hover:bg-[#F5B800] hover:text-[#14100B] cursor-pointer"
          >
            <X className="h-4 w-4" />
          </button>
        </div>

        <div className="max-h-[60vh] overflow-y-auto p-3 space-y-1.5">
          {matches.length === 0 ? (
            <div className="py-10 text-center text-sm text-[#6B6257] dark:text-stone-400">
              No dishes found for &ldquo;{query}&rdquo;.
            </div>
          ) : (
            matches.map((item) => (
              <button
                key={item.id}
                type="button"
                onClick={() => {
                  onClose();
                  onSelectItem(item);
                }}
                className="flex w-full items-center gap-3 rounded-xl p-2 text-left transition-colors hover:bg-[#FAF6F0] dark:hover:bg-[#221A10] cursor-pointer"
              >
                <div className="h-12 w-12 shrink-0 overflow-hidden rounded-lg bg-[#EDE5D8] dark:bg-[#241C12]">
                  <FoodImage
                    src={item.image}
                    alt={item.name}
                    className="h-full w-full object-cover"
                  />
                </div>
                <div className="min-w-0 flex-1">
                  <div className="text-sm font-bold text-[#1A1510] dark:text-white truncate">
                    {item.name}
                  </div>
                  <div className="text-xs text-[#6B6257] dark:text-stone-400 capitalize">
                    {item.category} · {item.prepTime}
                  </div>
                </div>
                <div className="text-sm font-extrabold tabular-nums text-[#B45309] dark:text-[#F5B800]">
                  {formatPrice(item.priceUsd, item.pricePkr, currency)}
                </div>
              </button>
            ))
          )}
        </div>
      </div>
    </div>
  );
}

interface SignInModalProps {
  isOpen: boolean;
  onClose: () => void;
  customer: CustomerProfile | null;
  onSaveCustomer: (profile: CustomerProfile) => void;
  onSignOut: () => void;
  onGoToCustomerPortal: () => void;
}

export function SignInModal({
  isOpen,
  onClose,
  customer,
  onSaveCustomer,
  onSignOut,
  onGoToCustomerPortal,
}: SignInModalProps) {
  const [name, setName] = useState(customer?.name ?? '');
  const [phone, setPhone] = useState(customer?.phone ?? '');
  const [address, setAddress] = useState(customer?.address ?? '');

  if (!isOpen) return null;

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    if (!name.trim() || !phone.trim()) return;
    onSaveCustomer({
      name: name.trim(),
      phone: phone.trim(),
      address: address.trim() || 'Faisalabad, Pakistan',
    });
    onClose();
  };

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-[#0F0C08]/75 p-4 backdrop-blur-sm"
      role="dialog"
      aria-modal="true"
      aria-label="Customer Sign In"
      onClick={onClose}
    >
      <div
        className="animate-modal-in w-full max-w-md rounded-2xl border border-[#EAE2D6] dark:border-[#F5B800]/25 bg-white dark:bg-[#17120B] p-6 shadow-2xl"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-2.5">
            <div className="flex h-9 w-9 items-center justify-center rounded-xl bg-[#FEF3C7] dark:bg-[#F5B800]/15 text-[#B45309] dark:text-[#F5B800]">
              <User className="h-5 w-5" />
            </div>
            <h2 className="font-display text-2xl font-extrabold uppercase text-[#1A1510] dark:text-white">
              {customer ? 'Customer Account' : 'Sign In to Order Faster'}
            </h2>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close sign in"
            className="flex h-8 w-8 items-center justify-center rounded-lg bg-[#FAF6F0] dark:bg-[#241C12] text-[#1A1510] dark:text-white hover:bg-[#F5B800] hover:text-[#14100B] cursor-pointer"
          >
            <X className="h-4 w-4" />
          </button>
        </div>

        <form onSubmit={handleSubmit} className="mt-4 space-y-3.5">
          <div>
            <label className="mb-1 block text-xs font-semibold uppercase tracking-wider text-[#6B6257] dark:text-stone-400">
              Full Name
            </label>
            <input
              type="text"
              required
              value={name}
              onChange={(e) => setName(e.target.value)}
              placeholder="Asad Shahnawaz"
              className="w-full rounded-lg border border-[#E5DDD0] dark:border-white/15 bg-[#FAF6F0] dark:bg-[#110D08] px-3.5 py-2.5 text-sm text-[#1A1510] dark:text-white focus:border-[#F5B800] focus:outline-none"
            />
          </div>

          <div>
            <label className="mb-1 block text-xs font-semibold uppercase tracking-wider text-[#6B6257] dark:text-stone-400">
              Mobile Number
            </label>
            <input
              type="tel"
              required
              value={phone}
              onChange={(e) => setPhone(e.target.value)}
              placeholder="+92 300 1234567"
              className="w-full rounded-lg border border-[#E5DDD0] dark:border-white/15 bg-[#FAF6F0] dark:bg-[#110D08] px-3.5 py-2.5 text-sm text-[#1A1510] dark:text-white focus:border-[#F5B800] focus:outline-none"
            />
          </div>

          <div>
            <label className="mb-1 block text-xs font-semibold uppercase tracking-wider text-[#6B6257] dark:text-stone-400">
              Default Delivery Address
            </label>
            <input
              type="text"
              value={address}
              onChange={(e) => setAddress(e.target.value)}
              placeholder="House #, Street, Area, Faisalabad"
              className="w-full rounded-lg border border-[#E5DDD0] dark:border-white/15 bg-[#FAF6F0] dark:bg-[#110D08] px-3.5 py-2.5 text-sm text-[#1A1510] dark:text-white focus:border-[#F5B800] focus:outline-none"
            />
          </div>

          <button
            type="submit"
            className="w-full rounded-xl bg-[#F5B800] py-3 text-xs font-bold uppercase tracking-wider text-[#14100B] hover:bg-[#E0A800] cursor-pointer"
          >
            {customer ? 'Update Profile' : 'Save & Sign In'}
          </button>
        </form>

        {customer && (
          <div className="mt-4 flex items-center justify-between border-t border-[#EAE2D6] dark:border-white/10 pt-3">
            <button
              type="button"
              onClick={() => {
                onClose();
                onGoToCustomerPortal();
              }}
              className="text-xs font-bold text-[#B45309] dark:text-[#F5B800] hover:underline cursor-pointer"
            >
              Open Customer Portal →
            </button>
            <button
              type="button"
              onClick={() => {
                onSignOut();
                onClose();
              }}
              className="inline-flex items-center gap-1 text-xs font-semibold text-red-600 dark:text-red-400 hover:underline cursor-pointer"
            >
              <LogOut className="h-3.5 w-3.5" />
              <span>Sign Out</span>
            </button>
          </div>
        )}
      </div>
    </div>
  );
}

interface InstallModalProps {
  isOpen: boolean;
  onClose: () => void;
  canPromptInstall: boolean;
  onTriggerNativeInstall: () => Promise<void>;
}

export function InstallAppModal({
  isOpen,
  onClose,
  canPromptInstall,
  onTriggerNativeInstall,
}: InstallModalProps) {
  const [installedNotice, setInstalledNotice] = useState(false);

  if (!isOpen) return null;

  const handleInstall = async () => {
    if (canPromptInstall) {
      await onTriggerNativeInstall();
      onClose();
    } else {
      setInstalledNotice(true);
    }
  };

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-[#0F0C08]/75 p-4 backdrop-blur-sm"
      role="dialog"
      aria-modal="true"
      aria-label="Install Pizza Paradise App"
      onClick={onClose}
    >
      <div
        className="animate-modal-in w-full max-w-md rounded-2xl border border-[#EAE2D6] dark:border-[#F5B800]/25 bg-white dark:bg-[#17120B] p-6 shadow-2xl"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-3">
            <img
              src="/pwa-192x192.png"
              alt="Pizza Paradise App Icon"
              className="h-12 w-12 shrink-0 rounded-2xl border border-[#F5B800]/45 object-cover shadow-md"
            />
            <div>
              <h2 className="font-display text-2xl font-extrabold uppercase leading-none text-[#1A1510] dark:text-white">
                Pizza Paradise
              </h2>
              <p className="mt-1 text-[11px] font-semibold uppercase tracking-wider text-[#B45309] dark:text-[#F5B800]">
                Install Home Screen App
              </p>
            </div>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close install dialog"
            className="flex h-8 w-8 items-center justify-center rounded-lg bg-[#FAF6F0] dark:bg-[#241C12] text-[#1A1510] dark:text-white hover:bg-[#F5B800] hover:text-[#14100B] cursor-pointer"
          >
            <X className="h-4 w-4" />
          </button>
        </div>

        <p className="mt-4 text-sm leading-relaxed text-[#574F45] dark:text-stone-300">
          Add Pizza Paradise directly to your phone or desktop home screen with the official Pizza Paradise app icon for 1-tap ordering.
        </p>

        <div className="mt-4 space-y-2 rounded-xl border border-[#EAE2D6] dark:border-white/10 bg-[#FAF6F0] dark:bg-[#110D08] p-3.5 text-xs text-[#4A4238] dark:text-stone-300">
          <div>1. On Android/Chrome: Tap the browser menu and select &ldquo;Install app&rdquo; or &ldquo;Add to Home screen&rdquo;.</div>
          <div>2. On iPhone/Safari: Tap the Share icon and choose &ldquo;Add to Home Screen&rdquo;.</div>
          <div>3. On Desktop Chrome/Edge: Click the Install icon in the address bar.</div>
        </div>

        {installedNotice ? (
          <div className="mt-4 flex items-center gap-2 rounded-xl border border-emerald-300 dark:border-emerald-500/30 bg-emerald-50 dark:bg-emerald-500/10 p-3 text-xs font-semibold text-emerald-700 dark:text-emerald-300">
            <CheckCircle2 className="h-4 w-4 shrink-0" />
            <span>Follow the quick browser step above to install Pizza Paradise!</span>
          </div>
        ) : (
          <button
            type="button"
            onClick={handleInstall}
            className="mt-4 flex w-full items-center justify-center gap-2 rounded-xl bg-[#F5B800] py-3 text-xs font-bold uppercase tracking-wider text-[#14100B] hover:bg-[#E0A800] cursor-pointer"
          >
            <Download className="h-4 w-4" />
            <span>{canPromptInstall ? 'Install Pizza Paradise App' : 'Show Install Guide'}</span>
          </button>
        )}
      </div>
    </div>
  );
}
