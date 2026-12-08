import { bisnis } from '../data/bisnis';
import type { Locale } from '../i18n/ui';
import { rupiah } from './format';
import { gratisOngkir } from '../data/provinsi';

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

export interface Penerima {
  nama?: string;
  hp?: string;
  alamat?: string;
  kota?: string;
  provinsi?: string;
  kodePos?: string;
  catatan?: string;
}

export interface OrderInput {
  product: string;
  /** Cover size name, e.g. "Ukuran Besar". */
  variant: string;
  /** Price of one cover of that size in IDR; leave out to omit prices from the message. */
  price?: number;
  color?: string;
  qty: number;
  /** The customer wants their own design printed (free) and will send it in the chat. */
  custom?: boolean;
  /** Car picked from the presets; left blank in the message for the customer to fill in otherwise. */
  car?: string;
  /** Tire size code, e.g. "195/80 R15". */
  tire?: string;
  /** Outer tire diameter in mm, shown next to the size code. */
  diameter?: number;
  /** The customer does not know the size and will send a photo of the sidewall. */
  tireUnknown?: boolean;
  /** Delivery details; empty fields stay as blanks for the customer to fill in. */
  penerima?: Penerima;
}

const clean = (v?: string): string => (v ?? '').replace(/\s+/g, ' ').trim();

/**
 * Pre-filled, ready-to-send order message: the order (product, size, car, tire, colour, print, quantity, price
 * and total), then the delivery details. Shipping is free to Java and Bali.
 */
export function waOrderText(locale: Locale, o: OrderInput): string {
  const qty = Math.min(99, Math.max(1, Math.floor(o.qty) || 1));
  const id = locale === 'id';
  const p = o.penerima ?? {};
  const prov = clean(p.provinsi);
  const L = id
    ? {
        hello: 'Halo coverbanserep.id, saya ingin memesan:',
        size: 'Ukuran cover', car: 'Mobil', carBlank: 'Mobil (merek, tipe, tahun)', tire: 'Ukuran ban', tireBlank: 'Ukuran ban (mis. 195/80 R15)',
        tireUnknown: 'belum tahu, foto dinding ban saya kirim di chat ini', color: 'Warna',
        print: 'Cetak desain', printYes: 'Ya (gratis), desain/logo saya kirim di chat ini', qty: 'Jumlah', price: 'Harga', total: 'Total',
        ship: 'Ongkir', shipFree: 'Gratis (Jawa & Bali)', shipLater: 'Mohon diinformasikan',
        delivery: '*Data pengiriman*', name: 'Nama penerima', phone: 'No. HP', address: 'Alamat', city: 'Kecamatan, kota/kabupaten',
        prov: 'Provinsi', zip: 'Kode pos', note: 'Catatan', close: 'Mohon konfirmasi pesanan dan informasi pembayarannya. Terima kasih.',
      }
    : {
        hello: 'Hello coverbanserep.id, I would like to order:',
        size: 'Cover size', car: 'Car', carBlank: 'Car (make, model, year)', tire: 'Tire size', tireBlank: 'Tire size (e.g. 195/80 R15)',
        tireUnknown: "not sure, I'll send a photo of the sidewall in this chat", color: 'Colour',
        print: 'Printed design', printYes: "Yes (free), I'll send my design/logo in this chat", qty: 'Quantity', price: 'Price', total: 'Total',
        ship: 'Shipping', shipFree: 'Free (Java & Bali)', shipLater: 'Please let me know',
        delivery: '*Delivery details*', name: 'Recipient name', phone: 'Phone', address: 'Address', city: 'District, city/regency',
        prov: 'Province', zip: 'Postcode', note: 'Notes', close: 'Please confirm the order and the payment details. Thank you.',
      };
  const tire = o.tireUnknown
    ? `${L.tire}: ${L.tireUnknown}`
    : o.tire
      ? `${L.tire}: ${o.tire}${o.diameter ? ` (diameter ±${o.diameter} mm)` : ''}`
      : `${L.tireBlank}: `;
  const priced = o.price
    ? [
        `${L.price}: ${qty} × ${rupiah(o.price)}`,
        `${L.ship}: ${prov ? (gratisOngkir(prov) ? L.shipFree : L.shipLater) : ''}`,
        `*${L.total}: ${rupiah(o.price * qty)}*${prov && !gratisOngkir(prov) ? (id ? ' + ongkir' : ' + shipping') : ''}`,
      ]
    : [`${L.qty}: ${qty}`];
  const note = clean(p.catatan);
  return [
    L.hello,
    '',
    `*${o.product}*`,
    `${L.size}: ${o.variant}`,
    o.car ? `${L.car}: ${o.car}` : `${L.carBlank}: `,
    tire,
    ...(o.color ? [`${L.color}: ${o.color}`] : []),
    ...(o.custom ? [`${L.print}: ${L.printYes}`] : []),
    ...priced,
    '',
    L.delivery,
    `${L.name}: ${clean(p.nama)}`,
    `${L.phone}: ${clean(p.hp)}`,
    `${L.address}: ${clean(p.alamat)}`,
    `${L.city}: ${clean(p.kota)}`,
    `${L.prov}: ${prov}`,
    `${L.zip}: ${clean(p.kodePos)}`,
    ...(note ? [`${L.note}: ${note}`] : []),
    '',
    L.close,
  ].join('\n');
}

export const waOrderLink = (locale: Locale, o: OrderInput): string => waUrl(waOrderText(locale, o));
