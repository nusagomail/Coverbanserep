import { describe, it, expect } from 'vitest';
import { buildLlmsTxt, buildLlmsFull, type LlmsProduct } from '../../src/lib/llms';
import { produkKeys, slugId } from '../../src/lib/content-pure';

const site = new URL('https://coverbanserep.id');
const mk = (locale: 'id' | 'en'): LlmsProduct[] =>
  produkKeys.map((k) => ({
    nama: `Nama ${k}`,
    ringkasan: `Ringkasan ${k}`,
    path: locale === 'id' ? `/produk/${slugId[k]}/` : `/en/products/${k}/`,
    aplikasi: ['A1', 'A2'],
    fitur: ['F1'],
    hargaMulai: 799000,
    varian: [{ nama: 'Kecil', catatan: 'Ring 15', harga: 799000 }, { nama: 'Besar', harga: 999000 }],
    faq: [{ tanya: 'Q?', jawab: 'J.' }],
    body: `Isi badan ${k}.`,
  }));

describe('buildLlmsTxt', () => {
  const txt = buildLlmsTxt(site, { id: mk('id'), en: mk('en') });
  it('has heading and sections', () => {
    expect(txt.startsWith('# coverbanserep.id')).toBe(true);
    expect(txt).toContain('## Produk');
    expect(txt).toContain('## Products');
  });
  it('links every ID and EN product with absolute urls and its starting price', () => {
    expect(txt.match(/\]\(https:\/\/coverbanserep\.id\/produk\//g)).toHaveLength(produkKeys.length);
    expect(txt.match(/\]\(https:\/\/coverbanserep\.id\/en\/products\//g)).toHaveLength(produkKeys.length);
    expect(txt).toContain('(mulai Rp 799.000)');
    expect(txt).toContain('(from Rp 799.000)');
  });
  it('contains contact info', () => {
    for (const s of ['+62 851-8680-0193', 'wa.me/6285186800193', 'seluruh Indonesia', 'gratis ongkir Jawa & Bali']) expect(txt).toContain(s);
  });
});

describe('buildLlmsFull', () => {
  it('renders each product with size options, features and faq', () => {
    const out = buildLlmsFull(site, 'id', mk('id'));
    expect(out).toContain('# coverbanserep.id');
    expect(out.match(/^## /gm)).toHaveLength(produkKeys.length);
    expect(out).toContain('- Kecil: Rp 799.000 (Ring 15)');
    expect(out).toContain('- Besar: Rp 999.000\n');
    expect(out).toContain('- F1');
    expect(out).toContain('Q?');
    expect(out).toContain('Isi badan spare-tire-cover.');
    expect(out).toContain('https://coverbanserep.id/produk/cover-ban-serep-premium/');
  });
});
