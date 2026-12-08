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
  const order = { product: 'Cover Ban Serep Premium', variant: 'Ukuran Besar', price: 999000, color: 'Hitam', qty: 2 };

  it('leaves car and tire size blank for the customer when not chosen (id)', () => {
    expect(waOrderText('id', order)).toBe(
      [
        'Halo coverbanserep.id, saya ingin memesan *Cover Ban Serep Premium*.',
        '- Mobil (merek, tipe, tahun): ',
        '- Ukuran ban (mis. 195/80 R15): ',
        '- Cover: Ukuran Besar (Rp 999.000)',
        '- Warna: Hitam',
        '- Jumlah: 2',
        'Mohon konfirmasi pesanan dan total pembayarannya. Terima kasih.',
      ].join('\n'),
    );
  });

  it('includes the chosen car, tire code and diameter', () => {
    const msg = waOrderText('id', { ...order, car: 'Suzuki Jimny (2018+)', tire: '195/80 R15', diameter: 693, variant: 'Ukuran Kecil', price: 799000 });
    expect(msg).toContain('- Mobil: Suzuki Jimny (2018+)\n- Ukuran ban: 195/80 R15 (diameter ±693 mm)\n- Cover: Ukuran Kecil (Rp 799.000)');
    const en = waOrderText('en', { ...order, car: 'Suzuki Jimny (2018+)', tire: '195/80 R15', diameter: 693, variant: 'Small', price: 799000 });
    expect(en).toContain('- Car: Suzuki Jimny (2018+)\n- Tire size: 195/80 R15 (diameter ±693 mm)\n- Cover: Small (Rp 799.000)');
  });

  it('asks for a sidewall photo when the tire size is unknown', () => {
    expect(waOrderText('id', { ...order, tireUnknown: true, tire: '195/80 R15' })).toContain(
      '- Ukuran ban: belum tahu, foto dinding ban saya kirim di chat ini',
    );
    expect(waOrderText('en', { ...order, tireUnknown: true })).toContain("- Tire size: not sure, I'll send a photo of the sidewall");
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
