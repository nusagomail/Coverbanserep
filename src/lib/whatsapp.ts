import { bisnis } from '../data/bisnis';
import type { Locale } from '../i18n/ui';
import { rupiah } from './format';

const waUrl = (text: string): string => `https://wa.me/${bisnis.waNumber}?text=${encodeURIComponent(text)}`;

/** General enquiry, or an enquiry about one product. */
export function waLink(locale: Locale, productName?: string): string {
  const text =
    locale === 'id'
      ? productName
        ? `Halo Multicover, saya tertarik dengan *${productName}*. Mohon info lebih lanjut.`
        : 'Halo Multicover, saya ingin bertanya tentang cover kendaraan.'
      : productName
        ? `Hello Multicover, I'm interested in *${productName}*. Please send more information.`
        : 'Hello Multicover, I would like to ask about vehicle covers.';
  return waUrl(text);
}

export interface OrderInput {
  product: string;
  variant: string;
  price: number;
  color?: string;
  qty: number;
  /** Custom-print products: the customer will send their design in the chat. */
  custom?: boolean;
}

/** Pre-filled order message: product, variant, colour, quantity and estimated subtotal. */
export function waOrderText(locale: Locale, o: OrderInput): string {
  const qty = Math.min(99, Math.max(1, Math.floor(o.qty) || 1));
  const total = rupiah(o.price * qty);
  if (locale === 'id') {
    return [
      `Halo Multicover, saya ingin memesan *${o.product}*.`,
      `- Varian: ${o.variant} (${rupiah(o.price)})`,
      ...(o.color ? [`- Warna: ${o.color}`] : []),
      `- Jumlah: ${qty}`,
      `- Estimasi subtotal: ${total}`,
      ...(o.custom ? ['Desain/logo akan saya kirim lewat chat ini.'] : []),
      'Mohon info ketersediaan dan ongkos kirim ke alamat saya. Terima kasih.',
    ].join('\n');
  }
  return [
    `Hello Multicover, I would like to order *${o.product}*.`,
    `- Variant: ${o.variant} (${rupiah(o.price)})`,
    ...(o.color ? [`- Colour: ${o.color}`] : []),
    `- Quantity: ${qty}`,
    `- Estimated subtotal: ${total}`,
    ...(o.custom ? ['I will send my design/logo in this chat.'] : []),
    'Please let me know availability and shipping cost to my address. Thank you.',
  ].join('\n');
}

export const waOrderLink = (locale: Locale, o: OrderInput): string => waUrl(waOrderText(locale, o));
