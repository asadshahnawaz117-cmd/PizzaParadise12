import { useEffect, useState, type FormEvent } from 'react';
import {
  CheckCircle2,
  CreditCard,
  History,
  Minus,
  Plus,
  ShoppingBag,
  Tag,
  Trash2,
  Truck,
  X,
} from 'lucide-react';
import { formatPrice } from '../data/menuData';
import {
  CartItem,
  CurrencyCode,
  CustomerProfile,
  OrderRecord,
  PromoOffer,
} from '../types/menu';
import { FoodImage } from './FoodImage';

interface CartDrawerProps {
  isOpen: boolean;
  onClose: () => void;
  cart: CartItem[];
  currency: CurrencyCode;
  customer: CustomerProfile | null;
  activePromo: PromoOffer | null;
  onClearPromo: () => void;
  orderHistory: OrderRecord[];
  onUpdateQuantity: (cartKey: string, delta: number) => void;
  onRemoveItem: (cartKey: string) => void;
  onPlaceOrder: (details: {
    customerName: string;
    phone: string;
    address: string;
    paymentMethod: 'cod' | 'card';
    totalUsd: number;
    totalPkr: number;
  }) => OrderRecord;
}

export function CartDrawer({
  isOpen,
  onClose,
  cart,
  currency,
  customer,
  activePromo,
  onClearPromo,
  orderHistory,
  onUpdateQuantity,
  onRemoveItem,
  onPlaceOrder,
}: CartDrawerProps) {
  const [view, setView] = useState<'cart' | 'checkout' | 'confirmed' | 'history'>('cart');
  const [customerName, setCustomerName] = useState(customer?.name ?? '');
  const [phone, setPhone] = useState(customer?.phone ?? '');
  const [address, setAddress] = useState(customer?.address ?? '');
  const [paymentMethod, setPaymentMethod] = useState<'cod' | 'card'>('cod');
  const [formError, setFormError] = useState('');
  const [latestOrder, setLatestOrder] = useState<OrderRecord | null>(null);

  useEffect(() => {
    if (customer) {
      if (!customerName) setCustomerName(customer.name);
      if (!phone) setPhone(customer.phone);
      if (!address) setAddress(customer.address);
    }
  }, [customer, customerName, phone, address]);

  if (!isOpen) return null;

  const subtotalUsd = cart.reduce(
    (sum, entry) => sum + entry.unitPriceUsd * entry.quantity,
    0
  );
  const subtotalPkr = cart.reduce(
    (sum, entry) => sum + entry.unitPricePkr * entry.quantity,
    0
  );

  const promoEligible =
    activePromo && subtotalUsd >= activePromo.minOrderUsd;
  const discountUsd = promoEligible
    ? Number(((subtotalUsd * activePromo.discountPercent) / 100).toFixed(2))
    : 0;
  const discountPkr = promoEligible
    ? Math.round((subtotalPkr * activePromo.discountPercent) / 100)
    : 0;

  const freeDelivery = subtotalUsd >= 20;
  const deliveryUsd = cart.length === 0 || freeDelivery ? 0 : 1.99;
  const deliveryPkr = cart.length === 0 || freeDelivery ? 0 : 150;
  const totalUsd = Math.max(0, subtotalUsd - discountUsd + deliveryUsd);
  const totalPkr = Math.max(0, subtotalPkr - discountPkr + deliveryPkr);

  const handleCheckoutSubmit = (e: FormEvent) => {
    e.preventDefault();
    if (!customerName.trim() || !phone.trim() || !address.trim()) {
      setFormError('Please enter your name, phone number, and delivery address.');
      return;
    }
    setFormError('');
    const confirmed = onPlaceOrder({
      customerName: customerName.trim(),
      phone: phone.trim(),
      address: address.trim(),
      paymentMethod,
      totalUsd,
      totalPkr,
    });
    setLatestOrder(confirmed);
    setView('confirmed');
  };

  const resetAndClose = () => {
    setView('cart');
    onClose();
  };

  return (
    <div
      className="fixed inset-0 z-50 flex justify-end bg-[#0F0C08]/70 backdrop-blur-sm"
      role="dialog"
      aria-modal="true"
      aria-label="Order Cart"
      onClick={resetAndClose}
    >
      <aside
        className="animate-drawer-in flex h-full w-full max-w-md flex-col border-l border-[#EAE2D6] dark:border-[#F5B800]/25 bg-[#FAF6F0] dark:bg-[#120E09] shadow-2xl"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Header */}
        <div className="flex items-center justify-between border-b border-[#EAE2D6] dark:border-white/10 bg-[#0F0C08] px-5 py-4 text-white">
          <div className="flex items-center gap-2.5">
            <ShoppingBag className="h-5 w-5 text-[#F5B800]" />
            <h2 className="font-display text-2xl font-extrabold uppercase tracking-wide text-white">
              {view === 'checkout'
                ? 'Checkout'
                : view === 'confirmed'
                  ? 'Order Confirmed'
                  : view === 'history'
                    ? 'Recent Orders'
                    : 'Your Order'}
            </h2>
          </div>

          <div className="flex items-center gap-2">
            {orderHistory.length > 0 && (
              <button
                type="button"
                onClick={() =>
                  setView((prev) => (prev === 'history' ? 'cart' : 'history'))
                }
                aria-label="View order history"
                className={`inline-flex items-center gap-1 rounded-lg border px-2.5 py-1.5 text-xs font-semibold cursor-pointer ${
                  view === 'history'
                    ? 'border-[#F5B800] bg-[#F5B800] text-[#14100B]'
                    : 'border-white/20 text-stone-200 hover:border-[#F5B800]'
                }`}
              >
                <History className="h-3.5 w-3.5" />
                <span>Orders</span>
              </button>
            )}
            <button
              type="button"
              onClick={resetAndClose}
              aria-label="Close cart drawer"
              className="flex h-9 w-9 items-center justify-center rounded-lg border border-white/20 text-stone-200 hover:bg-[#F5B800] hover:text-[#14100B] cursor-pointer"
            >
              <X className="h-4 w-4" />
            </button>
          </div>
        </div>

        {/* Body */}
        <div className="flex-1 overflow-y-auto px-5 py-4">
          {view === 'history' && (
            <div className="space-y-3">
              {orderHistory.map((ord) => (
                <div
                  key={ord.orderId}
                  className="rounded-xl border border-[#EAE2D6] dark:border-white/15 bg-white dark:bg-[#17120B] p-4 shadow-sm"
                >
                  <div className="flex items-center justify-between">
                    <span className="font-mono text-xs font-bold text-[#B45309] dark:text-[#F5B800]">
                      #{ord.orderId}
                    </span>
                    <span className="text-xs text-[#6B6257] dark:text-stone-400">
                      {new Date(ord.createdAt).toLocaleString()}
                    </span>
                  </div>
                  <div className="mt-1.5 text-sm font-bold text-[#1A1510] dark:text-white">
                    {ord.customerName} · {ord.phone}
                  </div>
                  <div className="text-xs text-[#6B6257] dark:text-stone-400">
                    {ord.address}
                  </div>
                  <div className="mt-2 border-t border-[#EAE2D6] dark:border-white/10 pt-2 text-xs text-[#4A4238] dark:text-stone-300 space-y-1">
                    {ord.items.map((ci) => (
                      <div key={ci.cartKey} className="flex justify-between">
                        <span>
                          {ci.quantity}x {ci.item.name}
                          {ci.size ? ` (${ci.size})` : ''}
                        </span>
                        <span className="tabular-nums font-medium">
                          {formatPrice(
                            ci.unitPriceUsd * ci.quantity,
                            ci.unitPricePkr * ci.quantity,
                            ord.currency
                          )}
                        </span>
                      </div>
                    ))}
                  </div>
                  <div className="mt-2 flex justify-between border-t border-[#EAE2D6] dark:border-white/10 pt-2 text-sm font-extrabold text-[#1A1510] dark:text-white">
                    <span>Total Paid ({ord.paymentMethod.toUpperCase()})</span>
                    <span className="tabular-nums">
                      {formatPrice(ord.totalUsd, ord.totalPkr, ord.currency)}
                    </span>
                  </div>
                </div>
              ))}
            </div>
          )}

          {view === 'confirmed' && latestOrder && (
            <div className="space-y-4 py-4">
              <div className="rounded-2xl border border-emerald-200 dark:border-emerald-500/30 bg-emerald-50 dark:bg-emerald-500/10 p-5 text-center">
                <CheckCircle2 className="mx-auto h-11 w-11 text-emerald-600 dark:text-emerald-400" />
                <h3 className="mt-2 font-display text-2xl font-extrabold uppercase text-[#1A1510] dark:text-white">
                  Order #{latestOrder.orderId} Confirmed
                </h3>
                <p className="mt-1 text-xs text-[#574F45] dark:text-stone-300">
                  Our stone oven is fired up. Estimated delivery in 30–40 minutes.
                </p>
              </div>

              <div className="rounded-2xl border border-[#EAE2D6] dark:border-white/15 bg-white dark:bg-[#17120B] p-4 space-y-2 text-sm shadow-sm">
                <div className="flex justify-between text-[#6B6257] dark:text-stone-400">
                  <span>Customer</span>
                  <span className="font-semibold text-[#1A1510] dark:text-white">
                    {latestOrder.customerName}
                  </span>
                </div>
                <div className="flex justify-between text-[#6B6257] dark:text-stone-400">
                  <span>Phone</span>
                  <span className="font-semibold tabular-nums text-[#1A1510] dark:text-white">
                    {latestOrder.phone}
                  </span>
                </div>
                <div className="flex justify-between gap-4 text-[#6B6257] dark:text-stone-400">
                  <span className="shrink-0">Address</span>
                  <span className="text-right font-semibold text-[#1A1510] dark:text-white">
                    {latestOrder.address}
                  </span>
                </div>
                <div className="flex justify-between text-[#6B6257] dark:text-stone-400 border-t border-[#EAE2D6] dark:border-white/10 pt-2">
                  <span>
                    Total (
                    {latestOrder.paymentMethod === 'cod'
                      ? 'Cash on Delivery'
                      : 'Card on Arrival'}
                    )
                  </span>
                  <span className="font-extrabold tabular-nums text-[#1A1510] dark:text-[#F5B800]">
                    {formatPrice(
                      latestOrder.totalUsd,
                      latestOrder.totalPkr,
                      latestOrder.currency
                    )}
                  </span>
                </div>
              </div>

              <button
                type="button"
                onClick={resetAndClose}
                className="w-full rounded-xl bg-[#F5B800] py-3 text-xs font-bold uppercase tracking-wider text-[#14100B] hover:bg-[#E0A800] cursor-pointer"
              >
                Back to Menu
              </button>
            </div>
          )}

          {view === 'cart' && (
            <>
              {cart.length === 0 ? (
                <div className="flex h-64 flex-col items-center justify-center text-center">
                  <ShoppingBag className="h-10 w-10 text-[#C9BFB0] dark:text-stone-600" />
                  <p className="mt-3 text-sm font-bold text-[#1A1510] dark:text-white">
                    Your order bag is empty
                  </p>
                  <p className="mt-1 text-xs text-[#6B6257] dark:text-stone-400">
                    Add stone-baked pizzas, combos, or sides to get started.
                  </p>
                </div>
              ) : (
                <div className="space-y-3">
                  {/* Active Promo Banner */}
                  {activePromo && (
                    <div className="flex items-center justify-between gap-2 rounded-xl border border-emerald-300 dark:border-emerald-500/30 bg-emerald-50 dark:bg-emerald-500/10 px-3.5 py-2.5 text-xs text-emerald-800 dark:text-emerald-200">
                      <div className="flex items-center gap-2">
                        <Tag className="h-4 w-4 shrink-0" />
                        <span>
                          {promoEligible
                            ? `${activePromo.code} (${activePromo.discountPercent}% OFF) applied!`
                            : `Add ${formatPrice(
                                activePromo.minOrderUsd - subtotalUsd,
                                Math.max(0, activePromo.minOrderPkr - subtotalPkr),
                                currency
                              )} more to unlock ${activePromo.code}`}
                        </span>
                      </div>
                      <button
                        type="button"
                        onClick={onClearPromo}
                        aria-label="Remove promo code"
                        className="hover:opacity-70 cursor-pointer"
                      >
                        <X className="h-3.5 w-3.5" />
                      </button>
                    </div>
                  )}

                  {/* Free delivery indicator */}
                  <div className="rounded-xl border border-[#F5B800]/40 bg-[#FEF3C7]/60 dark:bg-[#F5B800]/10 px-3.5 py-2.5 text-xs font-medium text-[#1A1510] dark:text-stone-200 flex items-center gap-2">
                    <Truck className="h-4 w-4 shrink-0 text-[#B45309] dark:text-[#F5B800]" />
                    <span>
                      {freeDelivery
                        ? 'You unlocked Free Doorstep Delivery!'
                        : `Add ${formatPrice(
                            20 - subtotalUsd,
                            Math.max(0, 2200 - subtotalPkr),
                            currency
                          )} more for Free Delivery`}
                    </span>
                  </div>

                  {cart.map((entry) => (
                    <div
                      key={entry.cartKey}
                      className="flex gap-3 rounded-xl border border-[#EAE2D6] dark:border-white/15 bg-white dark:bg-[#17120B] p-3 shadow-sm"
                    >
                      <div className="h-16 w-16 shrink-0 overflow-hidden rounded-lg bg-[#EDE5D8] dark:bg-[#241C12]">
                        <FoodImage
                          src={entry.item.image}
                          alt={entry.item.name}
                          className="h-full w-full object-cover"
                        />
                      </div>

                      <div className="min-w-0 flex-1">
                        <div className="flex items-start justify-between gap-2">
                          <h3 className="text-sm font-bold text-[#1A1510] dark:text-white truncate">
                            {entry.item.name}
                          </h3>
                          <button
                            type="button"
                            onClick={() => onRemoveItem(entry.cartKey)}
                            aria-label={`Remove ${entry.item.name}`}
                            className="text-[#8A7F72] dark:text-stone-400 hover:text-[#C81E1E] cursor-pointer"
                          >
                            <Trash2 className="h-4 w-4" />
                          </button>
                        </div>

                        {(entry.size || entry.crust) && (
                          <p className="text-[11px] text-[#6B6257] dark:text-stone-400">
                            {[entry.size, entry.crust].filter(Boolean).join(' · ')}
                          </p>
                        )}
                        {entry.notes && (
                          <p className="mt-0.5 text-[11px] italic text-[#6B6257] dark:text-stone-400 truncate">
                            Note: {entry.notes}
                          </p>
                        )}

                        <div className="mt-2 flex items-center justify-between">
                          <span className="text-sm font-extrabold tabular-nums text-[#1A1510] dark:text-[#F5B800]">
                            {formatPrice(
                              entry.unitPriceUsd * entry.quantity,
                              entry.unitPricePkr * entry.quantity,
                              currency
                            )}
                          </span>

                          <div className="flex items-center gap-1 rounded-md border border-[#E5DDD0] dark:border-white/15 bg-[#FAF6F0] dark:bg-[#110D08] p-0.5">
                            <button
                              type="button"
                              onClick={() => onUpdateQuantity(entry.cartKey, -1)}
                              aria-label="Decrease item quantity"
                              className="flex h-6 w-6 items-center justify-center rounded text-[#4A4238] dark:text-stone-300 hover:bg-[#EAE2D6] dark:hover:bg-white/10 cursor-pointer"
                            >
                              <Minus className="h-3 w-3" />
                            </button>
                            <span className="w-6 text-center text-xs font-bold tabular-nums text-[#1A1510] dark:text-white">
                              {entry.quantity}
                            </span>
                            <button
                              type="button"
                              onClick={() => onUpdateQuantity(entry.cartKey, 1)}
                              aria-label="Increase item quantity"
                              className="flex h-6 w-6 items-center justify-center rounded text-[#4A4238] dark:text-stone-300 hover:bg-[#EAE2D6] dark:hover:bg-white/10 cursor-pointer"
                            >
                              <Plus className="h-3 w-3" />
                            </button>
                          </div>
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              )}
            </>
          )}

          {view === 'checkout' && (
            <form id="checkout-form" onSubmit={handleCheckoutSubmit} className="space-y-4">
              {formError && (
                <div className="rounded-lg border border-red-300 bg-red-50 dark:bg-red-500/10 px-3 py-2 text-xs text-red-700 dark:text-red-300">
                  {formError}
                </div>
              )}

              <div>
                <label
                  htmlFor="cust-name"
                  className="mb-1 block text-xs font-semibold uppercase tracking-wider text-[#6B6257] dark:text-stone-400"
                >
                  Full Name
                </label>
                <input
                  id="cust-name"
                  type="text"
                  required
                  value={customerName}
                  onChange={(e) => setCustomerName(e.target.value)}
                  placeholder="Ali Raza"
                  className="w-full rounded-lg border border-[#E5DDD0] dark:border-white/15 bg-white dark:bg-[#17120B] px-3.5 py-2.5 text-sm text-[#1A1510] dark:text-white placeholder:text-[#8A7F72] focus:border-[#F5B800] focus:outline-none"
                />
              </div>

              <div>
                <label
                  htmlFor="cust-phone"
                  className="mb-1 block text-xs font-semibold uppercase tracking-wider text-[#6B6257] dark:text-stone-400"
                >
                  Phone Number
                </label>
                <input
                  id="cust-phone"
                  type="tel"
                  required
                  value={phone}
                  onChange={(e) => setPhone(e.target.value)}
                  placeholder="+92 300 1234567"
                  className="w-full rounded-lg border border-[#E5DDD0] dark:border-white/15 bg-white dark:bg-[#17120B] px-3.5 py-2.5 text-sm text-[#1A1510] dark:text-white placeholder:text-[#8A7F72] focus:border-[#F5B800] focus:outline-none"
                />
              </div>

              <div>
                <label
                  htmlFor="cust-address"
                  className="mb-1 block text-xs font-semibold uppercase tracking-wider text-[#6B6257] dark:text-stone-400"
                >
                  Delivery Address
                </label>
                <textarea
                  id="cust-address"
                  rows={2}
                  required
                  value={address}
                  onChange={(e) => setAddress(e.target.value)}
                  placeholder="House #, Street, Area, Faisalabad"
                  className="w-full rounded-lg border border-[#E5DDD0] dark:border-white/15 bg-white dark:bg-[#17120B] px-3.5 py-2.5 text-sm text-[#1A1510] dark:text-white placeholder:text-[#8A7F72] focus:border-[#F5B800] focus:outline-none"
                />
              </div>

              <div>
                <div className="mb-1.5 text-xs font-semibold uppercase tracking-wider text-[#6B6257] dark:text-stone-400">
                  Payment Method
                </div>
                <div className="grid grid-cols-2 gap-2.5">
                  <button
                    type="button"
                    onClick={() => setPaymentMethod('cod')}
                    className={`flex items-center justify-center gap-2 rounded-lg border px-3 py-2.5 text-xs font-bold cursor-pointer ${
                      paymentMethod === 'cod'
                        ? 'border-[#F5B800] bg-[#FEF3C7] dark:bg-[#F5B800]/20 text-[#14100B] dark:text-[#F5B800]'
                        : 'border-[#E5DDD0] dark:border-white/15 bg-white dark:bg-[#17120B] text-[#4A4238] dark:text-stone-300'
                    }`}
                  >
                    <Truck className="h-4 w-4" />
                    <span>Cash on Delivery</span>
                  </button>
                  <button
                    type="button"
                    onClick={() => setPaymentMethod('card')}
                    className={`flex items-center justify-center gap-2 rounded-lg border px-3 py-2.5 text-xs font-bold cursor-pointer ${
                      paymentMethod === 'card'
                        ? 'border-[#F5B800] bg-[#FEF3C7] dark:bg-[#F5B800]/20 text-[#14100B] dark:text-[#F5B800]'
                        : 'border-[#E5DDD0] dark:border-white/15 bg-white dark:bg-[#17120B] text-[#4A4238] dark:text-stone-300'
                    }`}
                  >
                    <CreditCard className="h-4 w-4" />
                    <span>Card on Arrival</span>
                  </button>
                </div>
              </div>
            </form>
          )}
        </div>

        {/* Footer Summary */}
        {(view === 'cart' || view === 'checkout') && cart.length > 0 && (
          <div className="border-t border-[#EAE2D6] dark:border-white/10 bg-white dark:bg-[#17120B] px-5 py-4 space-y-3">
            <div className="space-y-1 text-xs text-[#6B6257] dark:text-stone-400">
              <div className="flex justify-between">
                <span>Subtotal</span>
                <span className="tabular-nums font-medium text-[#1A1510] dark:text-white">
                  {formatPrice(subtotalUsd, subtotalPkr, currency)}
                </span>
              </div>
              {promoEligible && (
                <div className="flex justify-between text-emerald-600 dark:text-emerald-400 font-semibold">
                  <span>Promo ({activePromo.code})</span>
                  <span className="tabular-nums">
                    -{formatPrice(discountUsd, discountPkr, currency)}
                  </span>
                </div>
              )}
              <div className="flex justify-between">
                <span>Delivery</span>
                <span className="tabular-nums font-medium text-[#1A1510] dark:text-white">
                  {deliveryUsd === 0
                    ? 'Free'
                    : formatPrice(deliveryUsd, deliveryPkr, currency)}
                </span>
              </div>
              <div className="flex justify-between border-t border-[#EAE2D6] dark:border-white/10 pt-2 text-base font-extrabold text-[#1A1510] dark:text-white">
                <span>Total</span>
                <span className="tabular-nums dark:text-[#F5B800]">
                  {formatPrice(totalUsd, totalPkr, currency)}
                </span>
              </div>
            </div>

            {view === 'cart' ? (
              <button
                type="button"
                onClick={() => setView('checkout')}
                className="btn-shimmer w-full rounded-xl bg-[#F5B800] py-3 text-xs font-bold uppercase tracking-wider text-[#14100B] transition-colors hover:bg-[#E0A800] cursor-pointer"
              >
                Proceed to Checkout
              </button>
            ) : (
              <div className="flex gap-2.5">
                <button
                  type="button"
                  onClick={() => setView('cart')}
                  className="rounded-xl border border-[#E5DDD0] dark:border-white/15 px-4 py-3 text-xs font-bold uppercase tracking-wider text-[#4A4238] dark:text-stone-300 hover:bg-[#FAF6F0] dark:hover:bg-white/5 cursor-pointer"
                >
                  Back
                </button>
                <button
                  type="submit"
                  form="checkout-form"
                  className="btn-shimmer flex-1 rounded-xl bg-[#F5B800] py-3 text-xs font-bold uppercase tracking-wider text-[#14100B] transition-colors hover:bg-[#E0A800] cursor-pointer"
                >
                  Confirm Order
                </button>
              </div>
            )}
          </div>
        )}
      </aside>
    </div>
  );
}
