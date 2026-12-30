export interface Product { id: string; name: string; category: string; description: string; price: number | null; photo: string; alt: string; available: boolean }
export interface CartLine { id: string; quantity: number }
export const CART_KEY = 'shay-farias-cart';
export function availableProducts(products: Product[]) { return products.filter(p => p.available); }
export function normalizeCart(value: unknown, products: Product[]): CartLine[] {
  if (!Array.isArray(value)) return [];
  const result: CartLine[] = [];
  for (const row of value) {
    if (!row || typeof row !== 'object' || typeof row.id !== 'string' || !products.some(p => p.id === row.id && p.available) || typeof row.quantity !== 'number' || !Number.isFinite(row.quantity) || row.quantity <= 0) continue;
    const quantity = Math.max(1, Math.floor(row.quantity));
    const previous = result.find(r => r.id === row.id);
    if (previous) previous.quantity += quantity; else result.push({ id: row.id, quantity });
  }
  return result;
}
export function addToCart(lines: CartLine[], id: string, products: Product[]): CartLine[] {
  if (!products.some(p => p.id === id && p.available)) return lines;
  const current = lines.find(r => r.id === id);
  return current ? lines.map(r => r.id === id ? { ...r, quantity: r.quantity + 1 } : r) : [...lines, { id, quantity: 1 }];
}
export function updateQuantity(lines: CartLine[], id: string, quantity: number): CartLine[] {
  if (!Number.isFinite(quantity) || quantity < 1) return lines;
  return lines.map(r => r.id === id ? { ...r, quantity: Math.floor(quantity) } : r);
}
export function cartTotal(lines: CartLine[], products: Product[]): number | null {
  if (!lines.length) return 0;
  let total = 0;
  for (const line of lines) {
    const product = products.find(p => p.id === line.id && p.available);
    if (!product || product.price === null || !Number.isFinite(product.price) || product.price < 0) return null;
    total += Math.round(product.price * 100) * line.quantity;
  }
  return total / 100;
}
export const currency = (value: number) => value.toLocaleString('pt-BR', { style: 'currency', currency: 'BRL' });
export function orderMessage(lines: CartLine[], products: Product[]) {
  const valid = normalizeCart(lines, products);
  if (!valid.length) return '';
  const total = cartTotal(valid, products);
  return ['Olá, Shay! Gostaria de solicitar estes itens:', '', ...valid.map(line => {
    const p = products.find(p => p.id === line.id)!;
    return `• ${line.quantity} × ${p.name}${p.price !== null ? ` — ${currency(p.price * line.quantity)}` : ' — valor a confirmar'}`;
  }), '', `Total: ${total === null ? 'valor a confirmar' : currency(total)}`, '', 'Aguardo a confirmação de disponibilidade e pagamento pela conversa.'].join('\n');
}
export const whatsappUrl = (phone: string, message: string) => `https://wa.me/${phone}?text=${encodeURIComponent(message)}`;
