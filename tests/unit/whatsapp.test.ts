import { describe, it, expect } from 'vitest';
import { waLink, waOrderLink, waOrderText } from '../../src/lib/whatsapp';

const text = (u: string) => new URL(u).searchParams.get('text');

describe('waLink', () => {
  it('uses the business number', () => {
    expect(waLink('id').startsWith('https://wa.me/6285186800193?text=')).toBe(true);
  });
  it('id messages', () => {
    expect(text(waLink('id'))).toBe('Halo Multicover, saya ingin bertanya tentang cover kendaraan.');
    expect(text(waLink('id', 'Cover Mobil'))).toBe(
      'Halo Multicover, saya tertarik dengan *Cover Mobil*. Mohon info lebih lanjut.',
    );
  });
  it('en messages', () => {
    expect(text(waLink('en'))).toBe('Hello Multicover, I would like to ask about vehicle covers.');
    expect(text(waLink('en', 'Car Cover'))).toBe(
      "Hello Multicover, I'm interested in *Car Cover*. Please send more information.",
    );
  });
});

describe('waOrderText', () => {
  const order = { product: 'Cover Mobil', variant: 'MPV / SUV – Standar', price: 245000, color: 'Hitam', qty: 2 };

  it('lists product, variant with price, colour, quantity and subtotal (id)', () => {
    expect(waOrderText('id', order)).toBe(
      [
        'Halo Multicover, saya ingin memesan *Cover Mobil*.',
        '- Varian: MPV / SUV – Standar (Rp 245.000)',
        '- Warna: Hitam',
        '- Jumlah: 2',
        '- Estimasi subtotal: Rp 490.000',
        'Mohon info ketersediaan dan ongkos kirim ke alamat saya. Terima kasih.',
      ].join('\n'),
    );
  });

  it('english message and custom-print note', () => {
    const msg = waOrderText('en', { ...order, product: 'Custom Printed Spare Tire Cover', color: undefined, qty: 1, custom: true });
    expect(msg).toContain('I would like to order *Custom Printed Spare Tire Cover*.');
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
