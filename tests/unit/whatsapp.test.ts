import { describe, it, expect } from 'vitest';
import { waLink, waOrderLink, waOrderText } from '../../src/lib/whatsapp';

const text = (u: string) => new URL(u).searchParams.get('text');

describe('waLink', () => {
  it('uses the business number', () => {
    expect(waLink('id').startsWith('https://wa.me/6285186800193?text=')).toBe(true);
  });
  it('id messages', () => {
    expect(text(waLink('id'))).toBe('Halo coverbanserep.com, saya ingin bertanya tentang cover ban serep.');
    expect(text(waLink('id', 'Cover Ban Serep Premium'))).toBe(
      'Halo coverbanserep.com, saya tertarik dengan *Cover Ban Serep Premium*. Mohon info lebih lanjut.',
    );
  });
  it('en messages', () => {
    expect(text(waLink('en'))).toBe('Hello coverbanserep.com, I would like to ask about your spare tire covers.');
    expect(text(waLink('en', 'Premium Spare Tire Cover'))).toBe(
      "Hello coverbanserep.com, I'm interested in *Premium Spare Tire Cover*. Please send more information.",
    );
  });
});

describe('waOrderText', () => {
  const order = { product: 'Cover Ban Serep Premium', variant: 'Ukuran Besar', price: 999000, color: 'Hitam' };

  it('writes a ready-to-send order for one size, with blanks for the buyer to fill in the chat (id)', () => {
    expect(waOrderText('id', order)).toBe(
      [
        'Halo coverbanserep.com, saya ingin memesan:',
        '',
        '*Cover Ban Serep Premium*',
        'Ukuran cover: Ukuran Besar',
        'Warna: Hitam',
        'Harga: Rp 999.000',
        'Jumlah: 1',
        'Cetak logo/desain (gratis): ya/tidak',
        '',
        '*Data pengiriman*',
        'Nama penerima: ',
        'No. HP: ',
        'Alamat lengkap: ',
        'Kecamatan, kota/kabupaten: ',
        'Provinsi: ',
        'Kode pos: ',
        '',
        'Mohon konfirmasi pesanan, ongkir, dan informasi pembayarannya. Terima kasih.',
      ].join('\n'),
    );
  });

  it('english message, and no price or colour when none is given', () => {
    const msg = waOrderText('en', { product: 'Premium Spare Tire Cover', variant: 'Small' });
    expect(msg.startsWith('Hello coverbanserep.com, I would like to order:\n\n*Premium Spare Tire Cover*\nCover size: Small\n')).toBe(true);
    expect(msg).toContain('Printed logo/design (free): yes/no');
    expect(msg).toContain('*Delivery details*\nRecipient name: ');
    expect(msg).not.toContain('Rp');
    expect(msg).not.toContain('Color');
    expect(waOrderText('en', { ...order, variant: 'Large', color: 'Black' })).toContain('Color: Black\nPrice: Rp 999.000');
  });

  it('builds an encoded wa.me link', () => {
    const url = waOrderLink('id', order);
    expect(url.startsWith('https://wa.me/6285186800193?text=')).toBe(true);
    expect(text(url)).toBe(waOrderText('id', order));
  });
});
