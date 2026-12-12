import { describe, it, expect } from 'vitest';
import {
  orgJsonLd, websiteJsonLd, breadcrumbJsonLd, faqJsonLd, productJsonLd, blogPostingJsonLd,
} from '../../src/lib/jsonld';

const site = new URL('https://x.com');
const rt = (x: unknown) => JSON.parse(JSON.stringify(x));

describe('jsonld', () => {
  it('org', () => {
    const o: any = orgJsonLd(site, 'id');
    expect(o['@type']).toEqual(['Organization', 'LocalBusiness']);
    expect(o['@id']).toBe('https://x.com/#organization');
    expect(o.telephone).toBe('+6285186800193');
    expect(o.openingHours).toBe('Mo-Sa 08:00-17:00');
    expect(o.logo).toBe('https://x.com/icon-512.png');
    expect(o.address.addressLocality).toBe('Karawaci');
    expect(o).not.toHaveProperty('geo');
    expect(o).not.toHaveProperty('sameAs');
    expect(rt(o)).toEqual(o);
    expect((orgJsonLd(site, 'en') as any).description).toContain('makes premium spare tire covers and custom printed spare tire covers');
  });
  it('website', () => {
    const w: any = websiteJsonLd(site, 'en');
    expect(w.inLanguage).toBe('en');
    expect(w.url).toBe('https://x.com/en/');
    expect(rt(w)).toEqual(w);
  });
  it('breadcrumb', () => {
    const b: any = breadcrumbJsonLd(site, [{ name: 'A', path: '/' }, { name: 'B', path: '/produk/' }]);
    expect(b.itemListElement.map((i: any) => i.position)).toEqual([1, 2]);
    expect(b.itemListElement[1].item).toBe('https://x.com/produk/');
    expect(rt(b)).toEqual(b);
  });
  it('faq', () => {
    const f: any = faqJsonLd([{ tanya: 'q', jawab: 'a' }]);
    expect(f.mainEntity[0].acceptedAnswer.text).toBe('a');
    expect(rt(f)).toEqual(f);
  });
  it('product', () => {
    const p: any = productJsonLd(site, { nama: 'N', ringkasan: 'R', path: '/produk/n/', gambar: ['/a.png'], locale: 'id' });
    // Without prices the product carries no offer.
    expect(p).not.toHaveProperty('offers');
    const priced: any = productJsonLd(site, { nama: 'N', ringkasan: 'R', path: '/produk/n/', gambar: ['/a.png'], locale: 'id', harga: [{ nama: 'Kecil', harga: 799000 }] });
    expect(priced.offers).toEqual([{ '@type': 'Offer', name: 'Kecil', price: 799000, priceCurrency: 'IDR', url: 'https://x.com/produk/n/', seller: { '@id': 'https://x.com/#organization' } }]);
    // A struck-through regular price goes in a StrikethroughPrice spec; the current price stays plain.
    const coret: any = productJsonLd(site, { nama: 'N', ringkasan: 'R', path: '/produk/n/', gambar: ['/a.png'], locale: 'id', harga: [{ nama: 'Kecil', harga: 429000, hargaNormal: 549000 }] });
    expect(coret.offers[0].price).toBe(429000);
    expect(coret.offers[0]).not.toHaveProperty('priceType');
    expect(coret.offers[0].priceSpecification).toEqual({
      '@type': 'UnitPriceSpecification',
      priceType: 'https://schema.org/StrikethroughPrice',
      price: 549000,
      priceCurrency: 'IDR',
    });
    expect(priced.offers[0]).not.toHaveProperty('priceSpecification');
    // The discount end date goes in priceValidUntil (Google merchant listings: sale period).
    const sampai: any = productJsonLd(site, { nama: 'N', ringkasan: 'R', path: '/produk/n/', gambar: ['/a.png'], locale: 'id', harga: [{ nama: 'Kecil', harga: 429000, hargaNormal: 549000 }], diskonSampai: new Date('2027-03-31') });
    expect(sampai.offers[0].priceValidUntil).toBe('2027-03-31');
    expect(coret.offers[0]).not.toHaveProperty('priceValidUntil');
    expect(p.brand['@id']).toBe('https://x.com/#organization');
    expect(p.url).toBe('https://x.com/produk/n/');
    expect(p.image[0]).toBe('https://x.com/a.png');
    expect(rt(p)).toEqual(p);
  });
  it('product and blog images fall back to og-default.png for SVG', () => {
    const p: any = productJsonLd(site, { nama: 'N', ringkasan: 'R', path: '/produk/n/', gambar: ['/_astro/p.abc.svg', '/a.png'], locale: 'id' });
    expect(p.image).toEqual(['https://x.com/og-default.png', 'https://x.com/a.png']);
    const b: any = blogPostingJsonLd(site, { judul: 'J', deskripsi: 'D', path: '/blog/j/', terbit: new Date(), gambar: '/_astro/c.def.svg', locale: 'id' });
    expect(b.image).toBe('https://x.com/og-default.png');
  });
  it('org description tidak menyebut kota produksi (alamat ada di footer)', () => {
    for (const l of ['id', 'en'] as const) {
      const d = (orgJsonLd(site, l) as any).description;
      expect(d).not.toMatch(/dibuat di|made in/i);
    }
    expect((orgJsonLd(site, 'id') as any).description).toContain('dikirim ke seluruh Indonesia');
  });
  it('blog', () => {
    const d = new Date('2026-01-02T00:00:00Z');
    const b: any = blogPostingJsonLd(site, { judul: 'J', deskripsi: 'D', path: '/blog/j/', terbit: d, gambar: '/i.png', locale: 'id' });
    expect(b.author.name).toBe('Tim coverbanserep.com');
    expect(b.datePublished).toBe(d.toISOString());
    expect(b.dateModified).toBe(d.toISOString());
    expect(b.inLanguage).toBe('id');
    expect(b.publisher['@id']).toBe('https://x.com/#organization');
    expect(rt(b)).toEqual(b);
  });
});
