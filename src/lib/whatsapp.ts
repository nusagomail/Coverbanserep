import { bisnis } from '../data/bisnis';
import type { Locale } from '../i18n/ui';
import { rupiah } from './format';

export const waUrl = (text: string): string => `https://wa.me/${bisnis.waNumber}?text=${encodeURIComponent(text)}`;

/** General enquiry, or an enquiry about one product. */
export function waLink(locale: Locale, productName?: string): string {
  const text =
    locale === 'id'
      ? productName
        ? `Halo coverbanserep.com, saya tertarik dengan *${productName}*. Mohon info lebih lanjut.`
        : 'Halo coverbanserep.com, saya ingin bertanya tentang cover ban serep.'
      : productName
        ? `Hello coverbanserep.com, I'm interested in *${productName}*. Please send more information.`
        : 'Hello coverbanserep.com, I would like to ask about your spare tire covers.';
  return waUrl(text);
}

export interface OrderInput {
  product: string;
  /** Cover size name, e.g. "Ukuran Besar". */
  variant: string;
  /** Price of one cover of that size in IDR; leave out to omit the price from the message. */
  price?: number;
  color?: string;
}

/**
 * Pre-filled order message for one cover size, opened straight from a "Pesan Ukuran ... via WhatsApp" button.
 * The site has no order form: the buyer fills in quantity, print and delivery details in the chat, so those
 * lines are left blank. Shipping is free to Java and Bali; elsewhere it is subsidized and the rest is confirmed in the chat.
 */
export function waOrderText(locale: Locale, o: OrderInput): string {
  const L =
    locale === 'id'
      ? {
          hello: 'Halo coverbanserep.com, saya ingin memesan:',
          size: 'Ukuran cover', color: 'Warna', price: 'Harga', qty: 'Jumlah',
          print: 'Cetak logo/desain (gratis): ya/tidak',
          delivery: '*Data pengiriman*',
          fields: ['Nama penerima', 'No. HP', 'Alamat lengkap', 'Kecamatan, kota/kabupaten', 'Provinsi', 'Kode pos'],
          close: 'Mohon konfirmasi pesanan, ongkir, dan informasi pembayarannya. Terima kasih.',
        }
      : {
          hello: 'Hello coverbanserep.com, I would like to order:',
          size: 'Cover size', color: 'Color', price: 'Price', qty: 'Quantity',
          print: 'Printed logo/design (free): yes/no',
          delivery: '*Delivery details*',
          fields: ['Recipient name', 'Phone', 'Full address', 'District, city/regency', 'Province', 'Postcode'],
          close: 'Please confirm the order, shipping and the payment details. Thank you.',
        };
  return [
    L.hello,
    '',
    `*${o.product}*`,
    `${L.size}: ${o.variant}`,
    ...(o.color ? [`${L.color}: ${o.color}`] : []),
    ...(o.price ? [`${L.price}: ${rupiah(o.price)}`] : []),
    `${L.qty}: 1`,
    L.print,
    '',
    L.delivery,
    ...L.fields.map((f) => `${f}: `),
    '',
    L.close,
  ].join('\n');
}

export const waOrderLink = (locale: Locale, o: OrderInput): string => waUrl(waOrderText(locale, o));
