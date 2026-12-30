import { useState, type FormEvent } from 'react';
import {
  ArrowRight,
  Check,
  Facebook,
  Instagram,
  Mail,
  MapPin,
  Phone,
  X,
  Youtube,
} from 'lucide-react';
import { RESTAURANT_INFO } from '../data/menuData';
import { PageId } from '../types/menu';

interface FooterProps {
  onNavigate: (page: PageId) => void;
}

type PolicyType = 'Privacy Policy' | 'Terms of Service' | 'Refund Policy' | null;

export function Footer({ onNavigate }: FooterProps) {
  const [email, setEmail] = useState('');
  const [subscribed, setSubscribed] = useState(false);
  const [activePolicy, setActivePolicy] = useState<PolicyType>(null);

  const handleSubscribe = (e: FormEvent) => {
    e.preventDefault();
    if (!email.trim()) return;
    setSubscribed(true);
    setEmail('');
  };

  return (
    <footer id="contact-footer" className="border-t border-[#F5B800]/20 bg-[#120E09] text-white">
      <div className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 gap-8 sm:grid-cols-2 lg:grid-cols-12">
          {/* Brand Column */}
          <div className="lg:col-span-2 space-y-3">
            <button
              type="button"
              onClick={() => onNavigate('home')}
              className="flex items-center gap-2.5 cursor-pointer"
            >
              <img
                src="/assets/aistudio/image_57402800.png"
                alt="Pizza Paradise logo"
                className="h-10 w-10 shrink-0 rounded-full object-cover ring-1 ring-[#F5B800]/50 shadow-md"
              />
              <span className="font-display text-2xl font-extrabold uppercase tracking-wide text-[#F5B800]">
                {RESTAURANT_INFO.name}
              </span>
            </button>
            <p className="text-xs leading-relaxed text-stone-300">
              Delicious stone-baked pizzas, loaded wraps, crispy burgers, and great vibes. Always fresh!
            </p>
          </div>

          {/* Quick Links (All 14 Pages) */}
          <div className="lg:col-span-3">
            <h3 className="text-sm font-bold tracking-wide text-[#F5B800]">
              Explore Pages
            </h3>
            <ul className="mt-3 grid grid-cols-2 gap-1.5 text-xs text-stone-300">
              {(
                [
                  { id: 'home', label: 'Home' },
                  { id: 'menu', label: 'Menu' },
                  { id: 'combos', label: 'Combos' },
                  { id: 'offers', label: 'Offers' },
                  { id: 'gallery', label: 'Photo Gallery' },
                  { id: 'builder', label: 'Pizza Builder' },
                  { id: 'pasta', label: 'Pasta & Fries' },
                  { id: 'catering', label: 'Party Catering' },
                  { id: 'reviews', label: 'Guest Reviews' },
                  { id: 'delivery', label: 'Delivery & FAQ' },
                  { id: 'about', label: 'About Us' },
                  { id: 'blog', label: 'Blog' },
                  { id: 'contact', label: 'Contact' },
                  { id: 'customer', label: 'Customer' },
                ] as const
              ).map((link) => (
                <li key={link.id}>
                  <button
                    type="button"
                    onClick={() => onNavigate(link.id)}
                    className="hover:text-[#F5B800] transition-colors cursor-pointer"
                  >
                    {link.label}
                  </button>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact Us */}
          <div className="lg:col-span-3 space-y-2.5">
            <h3 className="text-sm font-bold tracking-wide text-[#F5B800]">
              Contact Us
            </h3>
            <div className="space-y-2 text-xs text-stone-300">
              <a
                href={`tel:${RESTAURANT_INFO.phone.replace(/\s+/g, '')}`}
                className="flex items-center gap-2.5 hover:text-[#F5B800] tabular-nums"
              >
                <Phone className="h-4 w-4 shrink-0 text-[#F5B800]" />
                <span>{RESTAURANT_INFO.phone}</span>
              </a>
              <div className="flex items-center gap-2.5">
                <MapPin className="h-4 w-4 shrink-0 text-[#F5B800]" />
                <span>{RESTAURANT_INFO.address}</span>
              </div>
              <a
                href={`mailto:${RESTAURANT_INFO.email}`}
                className="flex items-center gap-2.5 hover:text-[#F5B800]"
              >
                <Mail className="h-4 w-4 shrink-0 text-[#F5B800]" />
                <span>{RESTAURANT_INFO.email}</span>
              </a>
            </div>
          </div>

          {/* Follow Us */}
          <div className="lg:col-span-2">
            <h3 className="text-sm font-bold tracking-wide text-[#F5B800]">
              Follow Us
            </h3>
            <div className="mt-3 flex items-center gap-2.5">
              <button
                type="button"
                onClick={() => onNavigate('about')}
                aria-label="Facebook"
                className="flex h-8 w-8 items-center justify-center rounded-full bg-[#1E1810] border border-[#F5B800]/30 text-[#F5B800] transition-transform hover:scale-105 hover:bg-[#F5B800] hover:text-[#14100B] cursor-pointer"
              >
                <Facebook className="h-4 w-4" />
              </button>
              <button
                type="button"
                onClick={() => onNavigate('about')}
                aria-label="Instagram"
                className="flex h-8 w-8 items-center justify-center rounded-full bg-[#1E1810] border border-[#F5B800]/30 text-[#F5B800] transition-transform hover:scale-105 hover:bg-[#F5B800] hover:text-[#14100B] cursor-pointer"
              >
                <Instagram className="h-4 w-4" />
              </button>
              <button
                type="button"
                onClick={() => onNavigate('blog')}
                aria-label="YouTube"
                className="flex h-8 w-8 items-center justify-center rounded-full bg-[#1E1810] border border-[#F5B800]/30 text-[#F5B800] transition-transform hover:scale-105 hover:bg-[#F5B800] hover:text-[#14100B] cursor-pointer"
              >
                <Youtube className="h-4 w-4" />
              </button>
            </div>
          </div>

          {/* Newsletter */}
          <div className="lg:col-span-2">
            <h3 className="text-sm font-bold tracking-wide text-[#F5B800]">
              Newsletter
            </h3>
            {subscribed ? (
              <div className="mt-3 flex items-center gap-2 rounded-lg border border-[#F5B800]/30 bg-[#1E1810] px-3 py-2.5 text-xs text-white">
                <Check className="h-4 w-4 shrink-0 text-emerald-400" />
                <span>Subscribed for weekly pizza deals!</span>
              </div>
            ) : (
              <form onSubmit={handleSubscribe} className="mt-3 flex">
                <label htmlFor="newsletter-email" className="sr-only">
                  Email address
                </label>
                <input
                  id="newsletter-email"
                  type="email"
                  required
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="Enter your email"
                  className="w-full min-w-0 rounded-l-lg border border-white/15 bg-[#1D1710] px-3 py-2 text-xs text-white placeholder:text-stone-400 focus:border-[#F5B800] focus:outline-none"
                />
                <button
                  type="submit"
                  aria-label="Subscribe to newsletter"
                  className="flex items-center justify-center rounded-r-lg bg-[#F5B800] px-3 py-2 text-[#14100B] transition-colors hover:bg-[#E0A800] cursor-pointer"
                >
                  <ArrowRight className="h-4 w-4" />
                </button>
              </form>
            )}
          </div>
        </div>
      </div>

      {/* Bottom Legal Bar */}
      <div className="bg-[#090704] px-4 py-3.5 text-xs text-stone-400 sm:px-6 lg:px-8">
        <div className="mx-auto flex max-w-7xl flex-col items-center justify-between gap-2 sm:flex-row">
          <div>
            &copy; {new Date().getFullYear()} {RESTAURANT_INFO.name}. All rights reserved.
          </div>
          <div className="flex items-center gap-3">
            {(['Privacy Policy', 'Terms of Service', 'Refund Policy'] as const).map(
              (policy, idx) => (
                <span key={policy} className="flex items-center gap-3">
                  {idx > 0 && <span className="text-[#F5B800]" aria-hidden="true">|</span>}
                  <button
                    type="button"
                    onClick={() => setActivePolicy(policy)}
                    className="hover:text-[#F5B800] cursor-pointer"
                  >
                    {policy}
                  </button>
                </span>
              )
            )}
          </div>
        </div>
      </div>

      {/* Legal Policy Modal */}
      {activePolicy && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-[#0F0C08]/75 p-4 backdrop-blur-sm"
          role="dialog"
          aria-modal="true"
          onClick={() => setActivePolicy(null)}
        >
          <div
            className="animate-modal-in w-full max-w-md rounded-2xl border border-[#EAE2D6] dark:border-[#F5B800]/25 bg-white dark:bg-[#17120B] p-6 text-[#1A1510] dark:text-white shadow-2xl"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-center justify-between">
              <h3 className="font-display text-2xl font-bold uppercase">
                {activePolicy}
              </h3>
              <button
                type="button"
                onClick={() => setActivePolicy(null)}
                aria-label="Close modal"
                className="flex h-8 w-8 items-center justify-center rounded-lg bg-[#FAF6F0] dark:bg-[#241C12] text-[#1A1510] dark:text-white hover:bg-[#F5B800] hover:text-[#14100B] cursor-pointer"
              >
                <X className="h-4 w-4" />
              </button>
            </div>
            <p className="mt-3 text-sm leading-relaxed text-[#574F45] dark:text-stone-300">
              {activePolicy === 'Privacy Policy' &&
                'Pizza Paradise uses your name, phone number, and delivery address solely to prepare and deliver your food orders promptly. We never sell or share customer details.'}
              {activePolicy === 'Terms of Service' &&
                'All pizzas and combos are stone-baked fresh to order. Delivery estimates are typically 30–40 minutes within Faisalabad service zones.'}
              {activePolicy === 'Refund Policy' &&
                'If your order arrives damaged, cold, or incorrect, call our direct kitchen line within 30 minutes for an immediate fresh replacement or full refund.'}
            </p>
          </div>
        </div>
      )}
    </footer>
  );
}
