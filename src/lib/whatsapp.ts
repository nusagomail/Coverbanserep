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
  /** Cover size name, e.g. "Ukuran S". */
  variant: string;
  /** Starting price in IDR, quoted so the customer knows the reference price. */
  from: number;
  color?: string;
  qty: number;
  /** Custom-print products: the customer will send their design in the chat. */
  custom?: boolean;
  /** Car picked from the presets; left blank in the message for the customer to fill in otherwise. */
  car?: string;
  /** Tire size code, e.g. "195/80 R15". */
  tire?: string;
  /** Outer tire diameter in mm, shown next to the size code. */
  diameter?: number;
  /** The customer does not know the size and will send a photo of the sidewall. */
  tireUnknown?: boolean;
}

/** Pre-filled order message: product, car, tire, cover size, colour and quantity; the final price is confirmed in the chat. */
export function waOrderText(locale: Locale, o: OrderInput): string {
  const qty = Math.min(99, Math.max(1, Math.floor(o.qty) || 1));
  const id = locale === 'id';
  const car = o.car ? `- ${id ? 'Mobil' : 'Car'}: ${o.car}` : id ? '- Mobil (merek, tipe, tahun): ' : '- Car (make, model, year): ';
  const tire = o.tireUnknown
    ? id
      ? '- Ukuran ban: belum tahu, foto dinding ban saya kirim di chat ini'
      : "- Tire size: not sure, I'll send a photo of the sidewall in this chat"
    : o.tire
      ? `- ${id ? 'Ukuran ban' : 'Tire size'}: ${o.tire}${o.diameter ? ` (diameter ±${o.diameter} mm)` : ''}`
      : id
        ? '- Ukuran ban (mis. 195/80 R15): '
        : '- Tire size (e.g. 195/80 R15): ';
  if (id) {
    return [
      `Halo coverbanserep.id, saya ingin memesan *${o.product}* (mulai ${rupiah(o.from)}).`,
      car,
      tire,
      `- Cover: ${o.variant}`,
      ...(o.color ? [`- Warna: ${o.color}`] : []),
      `- Jumlah: ${qty}`,
      ...(o.custom ? ['Desain/logo akan saya kirim lewat chat ini.'] : []),
      'Mohon info harga final dan ongkos kirim ke alamat saya. Terima kasih.',
    ].join('\n');
  }
  return [
    `Hello coverbanserep.id, I would like to order *${o.product}* (from ${rupiah(o.from)}).`,
    car,
    tire,
    `- Cover: ${o.variant}`,
    ...(o.color ? [`- Colour: ${o.color}`] : []),
    `- Quantity: ${qty}`,
    ...(o.custom ? ['I will send my design/logo in this chat.'] : []),
    'Please let me know the final price and shipping cost to my address. Thank you.',
  ].join('\n');
}

export const waOrderLink = (locale: Locale, o: OrderInput): string => waUrl(waOrderText(locale, o));
