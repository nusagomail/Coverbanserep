import { describe, it, expect } from 'vitest';
import { checkPairs, localeOf, produkKeys, rupiah, slugId } from '../../src/lib/content-pure';

describe('localeOf', () => {
  it('derives locale from entry id prefix', () => {
    expect(localeOf('id/cover-ban-serep-premium')).toBe('id');
    expect(localeOf('en/spare-tire-cover')).toBe('en');
  });
  it('throws on unknown prefix', () => {
    expect(() => localeOf('fr/x')).toThrow();
  });
});

describe('slugId', () => {
  it('has a slug for every key', () => {
    for (const k of produkKeys) expect(slugId[k]).toBeTruthy();
  });
});

describe('checkPairs', () => {
  it('accepts a complete pair', () => {
    expect(
      checkPairs(
        [
          { kunci: 'spare-tire-cover', locale: 'id', slug: 'cover-ban-serep-premium' },
          { kunci: 'spare-tire-cover', locale: 'en', slug: 'spare-tire-cover' },
        ],
        true,
      ),
    ).toEqual([]);
  });
  it('reports missing translation when required', () => {
    expect(checkPairs([{ kunci: 'spare-tire-cover', locale: 'id', slug: 'cover-ban-serep-premium' }], true)[0]).toMatch(/spare-tire-cover.*en/);
  });
  it('allows single-language when not required', () => {
    expect(checkPairs([{ kunci: 'x', locale: 'id', slug: 'a' }], false)).toEqual([]);
  });
  it('reports duplicate slug in one locale', () => {
    expect(
      checkPairs([{ kunci: 'a', locale: 'id', slug: 's' }, { kunci: 'b', locale: 'id', slug: 's' }], false)[0],
    ).toMatch(/slug.*s/);
  });
  it('reports duplicate kunci in one locale', () => {
    expect(
      checkPairs([{ kunci: 'a', locale: 'id', slug: 's1' }, { kunci: 'a', locale: 'id', slug: 's2' }], false)[0],
    ).toMatch(/kunci.*a/);
  });
  it('enforces product slug rules', () => {
    const errs = checkPairs(
      [
        { kunci: 'spare-tire-cover', locale: 'id', slug: 'salah' },
        { kunci: 'spare-tire-cover', locale: 'en', slug: 'salah-en' },
      ],
      true,
      true,
    );
    expect(errs.length).toBe(2);
  });
});

describe('rupiah', () => {
  it('formats with dot grouping and no decimals', () => {
    expect(rupiah(85000)).toBe('Rp 85.000');
    expect(rupiah(1250000)).toBe('Rp 1.250.000');
    expect(rupiah(950)).toBe('Rp 950');
  });
});
