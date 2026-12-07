import { bisnis } from '../data/bisnis';
import type { Locale } from '../i18n/ui';
import { rupiah } from './format';

const waUrl = (text: string): string => `https://wa.me/${bisnis.waNumber}?text=${encodeURIComponent(text)}`;

/** General enquiry, or an enquiry about one product. */
export function waLink(locale: Locale, productName?: string): string {
  const text =
    locale === 'id'
      ? productName
        ? `Halo coverbanserep.id, saya tertarik dengan *${productName}*. Mohon info lebih lanjut.`
        : 'Halo coverbanserep.id, saya ingin bertanya tentang cover ban serep.'
      : productName
        ? `Hello coverbanserep.id, I'm interested in *${productName}*. Please send more information.`
        : 'Hello coverbanserep.id, I would like to ask about your spare tire covers.';
  return waUrl(text);
}

export interface OrderInput {
  product: string;
  variant: string;
  /** Starting price in IDR, quoted so the customer knows the reference price. */
  from: number;
  color?: string;
  qty: number;
  /** Custom-print products: the customer will send their design in the chat. */
  custom?: boolean;
}

/** Pre-filled order message: product, size, colour and quantity; the final price is confirmed in the chat. */
export function waOrderText(locale: Locale, o: OrderInput): string {
  const qty = Math.min(99, Math.max(1, Math.floor(o.qty) || 1));
  if (locale === 'id') {
    return [
      `Halo coverbanserep.id, saya ingin memesan *${o.product}* (mulai ${rupiah(o.from)}).`,
      `- Ukuran: ${o.variant}`,
      ...(o.color ? [`- Warna: ${o.color}`] : []),
      `- Jumlah: ${qty}`,
      '- Mobil dan ukuran ban (mis. Jimny 2023, 195/80 R15): ',
      ...(o.custom ? ['Desain/logo akan saya kirim lewat chat ini.'] : []),
      'Mohon info harga final dan ongkos kirim ke alamat saya. Terima kasih.',
    ].join('\n');
  }
  return [
    `Hello coverbanserep.id, I would like to order *${o.product}* (from ${rupiah(o.from)}).`,
    `- Size: ${o.variant}`,
    ...(o.color ? [`- Colour: ${o.color}`] : []),
    `- Quantity: ${qty}`,
    '- Car and tire size (e.g. Jimny 2023, 195/80 R15): ',
    ...(o.custom ? ['I will send my design/logo in this chat.'] : []),
    'Please let me know the final price and shipping cost to my address. Thank you.',
  ].join('\n');
}

export const waOrderLink = (locale: Locale, o: OrderInput): string => waUrl(waOrderText(locale, o));
