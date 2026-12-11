import { describe, it, expect } from 'vitest';
import { buildLlmsTxt, buildLlmsFull, type LlmsProduct } from '../../src/lib/llms';
import { produkKeys, slugId } from '../../src/lib/content-pure';

const site = new URL('https://coverbanserep.com');
const mk = (locale: 'id' | 'en'): LlmsProduct[] =>
  produkKeys.map((k) => ({
    nama: `Nama ${k}`,
    ringkasan: `Ringkasan ${k}`,
    path: locale === 'id' ? `/produk/${slugId[k]}/` : `/en/products/${k}/`,
    aplikasi: ['A1', 'A2'],
    fitur: ['F1'],
    varian: [{ nama: 'Kecil', catatan: 'Ring 15' }, { nama: 'Besar' }],
    faq: [{ tanya: 'Q?', jawab: 'J.' }],
    body: `Isi badan ${k}.`,
  }));

describe('buildLlmsTxt', () => {
  const txt = buildLlmsTxt(site, { id: mk('id'), en: mk('en') });
  it('has heading and sections', () => {
    expect(txt.startsWith('# coverbanserep.com')).toBe(true);
    expect(txt).toContain('## Produk');
    expect(txt).toContain('## Products');
  });
  it('links every ID and EN product with absolute urls and no prices', () => {
    expect(txt.match(/\]\(https:\/\/coverbanserep\.com\/produk\//g)).toHaveLength(produkKeys.length);
    expect(txt.match(/\]\(https:\/\/coverbanserep\.com\/en\/products\//g)).toHaveLength(produkKeys.length);
    expect(txt).not.toContain('Rp ');
  });
  it('contains contact info', () => {
    for (const s of ['+62 851-8680-0193', 'wa.me/6285186800193', 'seluruh Indonesia', 'gratis ongkir Jawa & Bali']) expect(txt).toContain(s);
  });
});

describe('buildLlmsFull', () => {
  it('renders each product with size options, features and faq', () => {
    const out = buildLlmsFull(site, 'id', mk('id'));
    expect(out).toContain('# coverbanserep.com');
    expect(out.match(/^## /gm)).toHaveLength(produkKeys.length);
    expect(out).toContain('- Kecil (Ring 15)');
    expect(out).toContain('- Besar\n');
    expect(out).not.toContain('Rp ');
    expect(out).toContain('- F1');
    expect(out).toContain('Q?');
    expect(out).toContain('Isi badan spare-tire-cover.');
    expect(out).toContain('https://coverbanserep.com/produk/cover-ban-serep-premium/');
  });
});
