import { describe, it, expect } from 'vitest';
import { waLink, waOrderLink, waOrderText } from '../../src/lib/whatsapp';

const text = (u: string) => new URL(u).searchParams.get('text');

describe('waLink', () => {
  it('uses the business number', () => {
    expect(waLink('id').startsWith('https://wa.me/6285186800193?text=')).toBe(true);
  });
  it('id messages', () => {
    expect(text(waLink('id'))).toBe('Halo coverbanserep.id, saya ingin bertanya tentang cover ban serep.');
    expect(text(waLink('id', 'Cover Ban Serep Premium'))).toBe(
      'Halo coverbanserep.id, saya tertarik dengan *Cover Ban Serep Premium*. Mohon info lebih lanjut.',
    );
  });
  it('en messages', () => {
    expect(text(waLink('en'))).toBe('Hello coverbanserep.id, I would like to ask about your spare tire covers.');
    expect(text(waLink('en', 'Premium Spare Tire Cover'))).toBe(
      "Hello coverbanserep.id, I'm interested in *Premium Spare Tire Cover*. Please send more information.",
    );
  });
});

describe('waOrderText', () => {
  const order = { product: 'Cover Ban Serep Premium', variant: 'Ring 17–18', from: 799000, color: 'Grafit', qty: 2 };

  it('lists product with starting price, size, colour, quantity and asks for the car and tire size (id)', () => {
    expect(waOrderText('id', order)).toBe(
      [
        'Halo coverbanserep.id, saya ingin memesan *Cover Ban Serep Premium* (mulai Rp 799.000).',
        '- Ukuran: Ring 17–18',
        '- Warna: Grafit',
        '- Jumlah: 2',
        '- Mobil dan ukuran ban (mis. Jimny 2023, 195/80 R15): ',
        'Mohon info harga final dan ongkos kirim ke alamat saya. Terima kasih.',
      ].join('\n'),
    );
  });

  it('english message and custom-print note', () => {
    const msg = waOrderText('en', { ...order, product: 'Custom Printed Spare Tire Cover', color: undefined, qty: 1, custom: true });
    expect(msg).toContain('I would like to order *Custom Printed Spare Tire Cover* (from Rp 799.000).');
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
