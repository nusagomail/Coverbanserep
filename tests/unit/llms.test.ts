import { describe, it, expect } from 'vitest';
import { buildLlmsTxt, buildLlmsFull, type LlmsProduct } from '../../src/lib/llms';
import { produkKeys, slugId } from '../../src/lib/content-pure';

const site = new URL('https://multicover.id');
const mk = (locale: 'id' | 'en'): LlmsProduct[] =>
  produkKeys.map((k) => ({
    nama: `Nama ${k}`,
    ringkasan: `Ringkasan ${k}`,
    path: locale === 'id' ? `/produk/${slugId[k]}/` : `/en/products/${k}/`,
    aplikasi: ['A1', 'A2'],
    fitur: ['F1'],
    varian: [
      { nama: 'Kecil', harga: 125000 },
      { nama: 'Besar', harga: 85000 },
    ],
    faq: [{ tanya: 'Q?', jawab: 'J.' }],
    body: `Isi badan ${k}.`,
  }));

describe('buildLlmsTxt', () => {
  const txt = buildLlmsTxt(site, { id: mk('id'), en: mk('en') });
  it('has heading and sections', () => {
    expect(txt.startsWith('# Multicover')).toBe(true);
    expect(txt).toContain('## Produk');
    expect(txt).toContain('## Products');
  });
  it('links every ID and EN product with absolute urls and its lowest price', () => {
    expect(txt.match(/\]\(https:\/\/multicover\.id\/produk\//g)).toHaveLength(produkKeys.length);
    expect(txt.match(/\]\(https:\/\/multicover\.id\/en\/products\//g)).toHaveLength(produkKeys.length);
    expect(txt).toContain('(mulai Rp 85.000)');
    expect(txt).toContain('(from Rp 85.000)');
  });
  it('contains contact info', () => {
    for (const s of ['+62 851-8680-0193', 'wa.me/6285186800193', 'seluruh Indonesia']) expect(txt).toContain(s);
  });
});

describe('buildLlmsFull', () => {
  it('renders each product with prices, features and faq', () => {
    const out = buildLlmsFull(site, 'id', mk('id'));
    expect(out).toContain('# Multicover');
    expect(out.match(/^## /gm)).toHaveLength(produkKeys.length);
    expect(out).toContain('- Kecil: Rp 125.000');
    expect(out).toContain('- F1');
    expect(out).toContain('Q?');
    expect(out).toContain('Isi badan car-cover.');
    expect(out).toContain('https://multicover.id/produk/cover-mobil/');
  });
});
