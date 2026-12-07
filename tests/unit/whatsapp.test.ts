import { describe, it, expect } from 'vitest';
import { waLink, waOrderLink, waOrderText } from '../../src/lib/whatsapp';

const text = (u: string) => new URL(u).searchParams.get('text');

describe('waLink', () => {
  it('uses the business number', () => {
    expect(waLink('id').startsWith('https://wa.me/6285186800193?text=')).toBe(true);
  });
  it('id messages', () => {
    expect(text(waLink('id'))).toBe('Halo Multicover, saya ingin bertanya tentang cover mobil dan cover ban serep premium.');
    expect(text(waLink('id', 'Cover Mobil'))).toBe(
      'Halo Multicover, saya tertarik dengan *Cover Mobil*. Mohon info lebih lanjut.',
    );
  });
  it('en messages', () => {
    expect(text(waLink('en'))).toBe('Hello Multicover, I would like to ask about your premium car and spare tire covers.');
    expect(text(waLink('en', 'Car Cover'))).toBe(
      "Hello Multicover, I'm interested in *Car Cover*. Please send more information.",
    );
  });
});

describe('waOrderText', () => {
  const order = { product: 'Cover Mobil Premium', variant: 'SUV / MPV', from: 1399000, color: 'Graphite', qty: 2 };

  it('lists product with starting price, size, colour, quantity and asks for the car model (id)', () => {
    expect(waOrderText('id', order)).toBe(
      [
        'Halo Multicover, saya ingin memesan *Cover Mobil Premium* (mulai Rp 1.399.000).',
        '- Ukuran: SUV / MPV',
        '- Warna: Graphite',
        '- Jumlah: 2',
        '- Mobil saya (merek, tipe, tahun): ',
        'Mohon info harga final dan ongkos kirim ke alamat saya. Terima kasih.',
      ].join('\n'),
    );
  });

  it('english message and custom-print note', () => {
    const msg = waOrderText('en', { ...order, product: 'Custom Printed Spare Tire Cover', color: undefined, qty: 1, custom: true });
    expect(msg).toContain('I would like to order *Custom Printed Spare Tire Cover* (from Rp 1.399.000).');
    expect(msg).toContain('- Quantity: 1');
    expect(msg).toContain('I will send my design/logo in this chat.');
    expect(msg).not.toContain('Colour');
  });

  it('clamps quantity to 1–99', () => {
    expect(waOrderText('id', { ...order, qty: 0 })).toContain('- Jumlah: 1');
    expect(waOrderText('id', { ...order, qty: 500 })).toContain('- Jumlah: 99');
    expect(waOrderText('id', { ...order, qty: Number.NaN })).toContain('- Jumlah: 1');
  });

  it('builds an encoded wa.me link', () => {
    const url = waOrderLink('id', order);
    expect(url.startsWith('https://wa.me/6285186800193?text=')).toBe(true);
    expect(text(url)).toBe(waOrderText('id', order));
  });
});
