// The quote shown on the customer order form travels in the link itself
// (?q=...), so nothing about a customer is stored on the website.
// The link only ever holds the quote: no address, email or phone.

export interface QuoteItem {
  description: string;
  price: number;
}

export interface OrderQuote {
  quoteNumber?: string;
  customerName?: string;
  items: QuoteItem[];
  total: number;
  notes?: string;
}

const MAX_ITEMS = 20;

function clean(value: unknown, max: number): string {
  return typeof value === 'string' ? value.trim().slice(0, max) : '';
}

export function sanitizeQuote(raw: unknown): OrderQuote | null {
  if (!raw || typeof raw !== 'object') return null;
  const r = raw as Record<string, unknown>;
  if (!Array.isArray(r.items) || r.items.length === 0) return null;

  const items: QuoteItem[] = [];
  for (const entry of r.items.slice(0, MAX_ITEMS)) {
    const e = entry as Record<string, unknown>;
    const description = clean(e?.description, 200);
    const price = Number(e?.price);
    if (!description || !Number.isFinite(price) || price < 0 || price > 100000) return null;
    items.push({ description, price });
  }

  const total = Number(r.total);
  if (!Number.isFinite(total) || total < 0 || total > 200000) return null;

  return {
    quoteNumber: clean(r.quoteNumber, 40) || undefined,
    customerName: clean(r.customerName, 80) || undefined,
    items,
    total,
    notes: clean(r.notes, 600) || undefined,
  };
}

export function decodeQuote(param: string | null | undefined): OrderQuote | null {
  if (!param) return null;
  try {
    const b64 = param.replace(/-/g, '+').replace(/_/g, '/');
    const bytes = Uint8Array.from(atob(b64), (c) => c.charCodeAt(0));
    return sanitizeQuote(JSON.parse(new TextDecoder().decode(bytes)));
  } catch {
    return null;
  }
}

export const money = (n: number) =>
  n.toLocaleString('en-US', { style: 'currency', currency: 'USD' });
