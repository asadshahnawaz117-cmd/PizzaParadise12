import { createClient, type SupabaseClient } from '@supabase/supabase-js';
import type {
  CartItem,
  CustomerReview,
  OrderRecord,
  SignInLogEntry,
  VisitLogEntry,
} from '../types/menu';

const supabaseUrl =
  import.meta.env.VITE_SUPABASE_URL ||
  import.meta.env.NEXT_PUBLIC_SUPABASE_URL ||
  '';

const supabasePublishableKey =
  import.meta.env.VITE_SUPABASE_PUBLISHABLE_KEY ||
  import.meta.env.NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY ||
  '';

export function createBrowserSupabaseClient(): SupabaseClient | null {
  if (!supabaseUrl || !supabasePublishableKey) {
    return null;
  }
  return createClient(supabaseUrl, supabasePublishableKey, {
    auth: {
      persistSession: true,
      autoRefreshToken: true,
    },
  });
}

export const supabase = createBrowserSupabaseClient();

export interface ContactMessagePayload {
  name: string;
  email: string;
  phone?: string;
  topic?: string;
  message: string;
}

export async function sendContactMessageToSupabase(
  payload: ContactMessagePayload
): Promise<{ ok: boolean; error?: string }> {
  if (!supabase) {
    return { ok: false, error: 'Supabase client is not configured.' };
  }

  const formattedMessage = [
    payload.topic ? `[${payload.topic}]` : '',
    payload.phone ? `Phone: ${payload.phone}` : '',
    payload.message.trim(),
  ]
    .filter(Boolean)
    .join(' · ');

  const dateLabel = new Date().toLocaleDateString('en-US', {
    month: 'short',
    day: 'numeric',
    year: 'numeric',
  });

  try {
    const { error } = await supabase.from('contact_messages').insert({
      id: `msg-${Date.now()}`,
      name: payload.name.trim(),
      email: payload.email.trim(),
      message: formattedMessage,
      date_label: dateLabel,
    });

    if (error) {
      return { ok: false, error: error.message };
    }
    return { ok: true };
  } catch (err) {
    return {
      ok: false,
      error: err instanceof Error ? err.message : 'Failed to send message.',
    };
  }
}

export async function syncOrderToSupabase(order: OrderRecord): Promise<void> {
  if (!supabase) return;
  try {
    await supabase.from('orders').insert({
      id: order.orderId,
      customer_name: order.customerName,
      phone: order.phone,
      address: order.address,
      payment_method: order.paymentMethod,
      items: order.items,
      total: order.currency === 'PKR' ? order.totalPkr : order.totalUsd,
      status: 'pending',
      created_at: order.createdAt,
    });
  } catch {
    // Keep localStorage persistence active
  }
}

export async function syncSignInToSupabase(entry: SignInLogEntry): Promise<void> {
  if (!supabase) return;
  try {
    await supabase.from('customer_signins').insert({
      id: entry.id,
      name: entry.name,
      email: entry.email,
      device: entry.device,
      signed_in_at: new Date().toISOString(),
    });
  } catch {
    // Keep localStorage persistence active
  }
}

export async function syncVisitToSupabase(entry: VisitLogEntry): Promise<void> {
  if (!supabase) return;
  try {
    await supabase.from('page_visits').insert({
      id: entry.id,
      page: entry.page,
      device: entry.device,
      visited_at: entry.visitedAt,
    });
  } catch {
    // Keep localStorage persistence active
  }
}

export async function syncReviewToSupabase(review: CustomerReview): Promise<void> {
  if (!supabase) return;
  try {
    await supabase.from('reviews').insert({
      id: review.id,
      author: review.author,
      area: review.area,
      rating: review.rating,
      dish: review.dish,
      comment: review.comment,
      date_label: review.date,
      image: review.image ?? null,
    });
  } catch {
    // Keep localStorage persistence active
  }
}

export async function deleteSignInFromSupabase(id: string): Promise<void> {
  if (!supabase) return;
  try {
    await supabase.from('customer_signins').delete().eq('id', id);
  } catch {
    // Ignore when table or policy is absent
  }
}

export async function deleteVisitFromSupabase(id: string): Promise<void> {
  if (!supabase) return;
  try {
    await supabase.from('page_visits').delete().eq('id', id);
  } catch {
    // Ignore when table or policy is absent
  }
}

function formatIsoTime(raw: unknown): string {
  const str = String(raw ?? '');
  const parsed = Date.parse(str);
  if (!Number.isNaN(parsed) && str.includes('T')) {
    return new Date(parsed).toLocaleString('en-US', {
      month: 'short',
      day: 'numeric',
      hour: 'numeric',
      minute: '2-digit',
    });
  }
  return str;
}

export async function fetchSupabaseSnapshots(): Promise<{
  orders?: OrderRecord[];
  signIns?: SignInLogEntry[];
  visits?: VisitLogEntry[];
  reviews?: CustomerReview[];
}> {
  if (!supabase) return {};

  const out: {
    orders?: OrderRecord[];
    signIns?: SignInLogEntry[];
    visits?: VisitLogEntry[];
    reviews?: CustomerReview[];
  } = {};

  try {
    const [ordersRes, signInsRes, visitsRes, reviewsRes] = await Promise.all([
      supabase
        .from('orders')
        .select('*')
        .order('created_at', { ascending: false })
        .limit(12),
      supabase
        .from('customer_signins')
        .select('*')
        .order('signed_in_at', { ascending: false })
        .limit(30),
      supabase
        .from('page_visits')
        .select('*')
        .order('created_at', { ascending: false })
        .limit(30),
      supabase
        .from('reviews')
        .select('*')
        .order('created_at', { ascending: false })
        .limit(20),
    ]);

    if (!ordersRes.error && ordersRes.data && ordersRes.data.length > 0) {
      out.orders = ordersRes.data.map((row) => {
        const items: CartItem[] = Array.isArray(row.items) ? row.items : [];
        const itemsUsd = items.reduce(
          (sum, it) => sum + Number(it.unitPriceUsd ?? 0) * Number(it.quantity ?? 1),
          0
        );
        const itemsPkr = items.reduce(
          (sum, it) => sum + Number(it.unitPricePkr ?? 0) * Number(it.quantity ?? 1),
          0
        );
        const fallbackTotal = Number(row.total ?? 0);
        return {
          orderId: String(row.id ?? ''),
          customerName: String(row.customer_name ?? ''),
          phone: String(row.phone ?? ''),
          address: String(row.address ?? ''),
          paymentMethod: row.payment_method === 'card' ? 'card' : 'cod',
          items,
          totalUsd: itemsUsd > 0 ? itemsUsd : fallbackTotal,
          totalPkr: itemsPkr > 0 ? itemsPkr : fallbackTotal,
          currency: fallbackTotal > 150 ? 'PKR' : 'USD',
          createdAt: String(row.created_at ?? ''),
        };
      });
    }

    if (!signInsRes.error && signInsRes.data && signInsRes.data.length > 0) {
      out.signIns = signInsRes.data.map((row) => ({
        id: String(row.id),
        name: String(row.name),
        email: String(row.email),
        device: row.device === 'Mobile' ? 'Mobile' : 'Computer',
        signedInAt: formatIsoTime(row.signed_in_at),
      }));
    }

    if (!visitsRes.error && visitsRes.data && visitsRes.data.length > 0) {
      out.visits = visitsRes.data.map((row) => ({
        id: String(row.id),
        page: String(row.page),
        device: row.device === 'Mobile' ? 'Mobile' : 'Computer',
        visitedAt: String(row.visited_at),
      }));
    }

    if (!reviewsRes.error && reviewsRes.data && reviewsRes.data.length > 0) {
      out.reviews = reviewsRes.data.map((row) => ({
        id: String(row.id),
        author: String(row.author),
        area: String(row.area),
        rating: Number(row.rating),
        dish: String(row.dish),
        comment: String(row.comment),
        date: String(row.date_label),
        image: row.image ?? undefined,
      }));
    }
  } catch {
    // Gracefully keep localStorage data if a query fails
  }

  return out;
}
