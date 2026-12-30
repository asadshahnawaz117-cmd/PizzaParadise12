export type PageId =
  | 'home'
  | 'menu'
  | 'combos'
  | 'offers'
  | 'about'
  | 'blog'
  | 'contact'
  | 'customer'
  | 'login'
  | 'gallery'
  | 'builder'
  | 'pasta'
  | 'catering'
  | 'reviews'
  | 'delivery';

export type MenuCategory = 'pizzas' | 'combos' | 'sides' | 'snacks';

export type CurrencyCode = 'USD' | 'PKR';

export interface MenuItem {
  id: string;
  name: string;
  category: MenuCategory;
  description: string;
  priceUsd: number;
  pricePkr: number;
  originalPriceUsd?: number;
  originalPricePkr?: number;
  discountLabel?: string;
  badge?: string;
  includes?: string[];
  rating: number;
  reviewCount: number;
  image: string;
  imagePosition?: string;
  customizable?: boolean;
  prepTime: string;
  serves?: string;
}

export interface CartItem {
  cartKey: string;
  item: MenuItem;
  quantity: number;
  size?: 'Regular' | 'Large' | 'Family';
  crust?: 'Classic Pan' | 'Thin Crust' | 'Cheese Stuffed';
  unitPriceUsd: number;
  unitPricePkr: number;
  notes?: string;
}

export interface OrderRecord {
  orderId: string;
  customerName: string;
  phone: string;
  address: string;
  paymentMethod: 'cod' | 'card';
  promoCode?: string;
  discountPercent?: number;
  items: CartItem[];
  totalUsd: number;
  totalPkr: number;
  currency: CurrencyCode;
  createdAt: string;
}

export type GalleryCategory = 'pizzas' | 'burgers' | 'pasta' | 'dining';

export interface GalleryPhoto {
  id: string;
  title: string;
  caption: string;
  image: string;
  category: GalleryCategory;
}

export interface PromoOffer {
  id: string;
  code: string;
  title: string;
  subtitle: string;
  discountPercent: number;
  minOrderUsd: number;
  minOrderPkr: number;
  validUntil: string;
  image: string;
  priceUsd?: number;
  pricePkr?: number;
  originalPriceUsd?: number;
  originalPricePkr?: number;
  includes?: string[];
}

export interface BlogPost {
  id: string;
  title: string;
  category: string;
  date: string;
  readTime: string;
  excerpt: string;
  content: string[];
  image: string;
}

export interface CustomerProfile {
  name: string;
  email?: string;
  phone: string;
  address: string;
}

export interface SignInLogEntry {
  id: string;
  name: string;
  email: string;
  device: 'Computer' | 'Mobile';
  signedInAt: string;
}

export interface VisitLogEntry {
  id: string;
  page: string;
  device: 'Computer' | 'Mobile';
  visitedAt: string;
}

export interface CustomerReview {
  id: string;
  author: string;
  area: string;
  rating: number;
  dish: string;
  comment: string;
  date: string;
  image?: string;
}

export interface DeliveryZone {
  id: string;
  name: string;
  etaMinutes: string;
  freeThresholdUsd: number;
  freeThresholdPkr: number;
  status: 'Express Active' | 'Standard Active';
}

export interface FaqItem {
  id: string;
  question: string;
  answer: string;
}
