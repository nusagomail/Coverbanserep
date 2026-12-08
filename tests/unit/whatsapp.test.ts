import { describe, it, expect } from 'vitest';
import { waLink, waOrderLink, waOrderText } from '../../src/lib/whatsapp';
import { gratisOngkir, provinsiJawaBali, provinsiLain } from '../../src/data/provinsi';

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
  const penerima = {
    nama: 'Andi Pratama',
    hp: '0812 3456 7890',
    alamat: 'Jl. Melati No. 5,\n RT 02/RW 03',
    kota: 'Gunung Sindur, Kab. Bogor',
    provinsi: 'Jawa Barat',
    kodePos: '16340',
    catatan: '',
  };

  it('writes a complete, ready-to-send order with total and delivery details (id)', () => {
    expect(
      waOrderText('id', { ...order, car: 'Jeep Wrangler JL Rubicon (2018+)', tire: '285/70 R17', diameter: 831, custom: true, penerima }),
    ).toBe(
      [
        'Halo coverbanserep.id, saya ingin memesan:',
        '',
        '*Cover Ban Serep Premium*',
        'Ukuran cover: Ukuran Besar',
        'Mobil: Jeep Wrangler JL Rubicon (2018+)',
        'Ukuran ban: 285/70 R17 (diameter ±831 mm)',
        'Warna: Hitam',
        'Cetak desain: Ya (gratis), desain/logo saya kirim di chat ini',
        'Harga: 2 × Rp 999.000',
        'Ongkir: Gratis (Jawa & Bali)',
        '*Total: Rp 1.998.000*',
        '',
        '*Data pengiriman*',
        'Nama penerima: Andi Pratama',
        'No. HP: 0812 3456 7890',
        'Alamat: Jl. Melati No. 5, RT 02/RW 03',
        'Kecamatan, kota/kabupaten: Gunung Sindur, Kab. Bogor',
        'Provinsi: Jawa Barat',
        'Kode pos: 16340',
        '',
        'Mohon konfirmasi pesanan dan informasi pembayarannya. Terima kasih.',
      ].join('\n'),
    );
  });

  it('adds shipping to the total outside Java and Bali', () => {
    const msg = waOrderText('id', { ...order, penerima: { ...penerima, provinsi: 'Sumatera Utara' } });
    expect(msg).toContain('Ongkir: Mohon diinformasikan\n*Total: Rp 1.998.000* + ongkir');
    const en = waOrderText('en', { ...order, penerima: { ...penerima, provinsi: 'Papua' } });
    expect(en).toContain('Shipping: Please let me know\n*Total: Rp 1.998.000* + shipping');
  });

  it('leaves blanks for the customer when nothing is filled in', () => {
    const msg = waOrderText('id', order);
    expect(msg).toContain('Mobil (merek, tipe, tahun): \nUkuran ban (mis. 195/80 R15): ');
    expect(msg).toContain('Nama penerima: \nNo. HP: \nAlamat: ');
    expect(msg).not.toContain('Catatan');
  });

  it('asks for a sidewall photo when the tire size is unknown', () => {
    expect(waOrderText('id', { ...order, tireUnknown: true, tire: '195/80 R15' })).toContain(
      'Ukuran ban: belum tahu, foto dinding ban saya kirim di chat ini',
    );
    expect(waOrderText('en', { ...order, tireUnknown: true })).toContain("Tire size: not sure, I'll send a photo of the sidewall");
  });

  it('english message, notes, and no prices when none is given', () => {
    const msg = waOrderText('en', { ...order, price: undefined, color: undefined, qty: 1, custom: true, penerima: { catatan: 'Call first' } });
    expect(msg.startsWith('Hello coverbanserep.id, I would like to order:\n\n*Cover Ban Serep Premium*')).toBe(true);
    expect(msg).toContain('Quantity: 1');
    expect(msg).toContain("Printed design: Yes (free), I'll send my design/logo in this chat");
    expect(msg).toContain('Notes: Call first');
    expect(msg).not.toContain('Rp');
    expect(msg).not.toContain('Colour');
  });

  it('clamps quantity to 1–99', () => {
    expect(waOrderText('id', { ...order, qty: 0 })).toContain('Harga: 1 × Rp 999.000');
    expect(waOrderText('id', { ...order, qty: 500 })).toContain('Harga: 99 × Rp 999.000');
    expect(waOrderText('id', { ...order, price: undefined, qty: Number.NaN })).toContain('Jumlah: 1');
  });

  it('builds an encoded wa.me link', () => {
    const url = waOrderLink('id', { ...order, penerima });
    expect(url.startsWith('https://wa.me/6285186800193?text=')).toBe(true);
    expect(text(url)).toBe(waOrderText('id', { ...order, penerima }));
  });
});

describe('gratisOngkir', () => {
  it('is free to Java and Bali only', () => {
    for (const p of provinsiJawaBali) expect(gratisOngkir(p), p).toBe(true);
    for (const p of provinsiLain) expect(gratisOngkir(p), p).toBe(false);
    expect(provinsiJawaBali.length + provinsiLain.length).toBe(38);
  });
});
