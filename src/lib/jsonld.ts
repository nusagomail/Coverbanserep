import { bisnis } from '../data/bisnis';
import type { Locale } from '../i18n/ui';

const abs = (site: URL, p: string): string => new URL(p, site).href;
const orgId = (site: URL): string => abs(site, '/#organization');

// Structured-data crawlers do not reliably render SVG, so fall back to the default raster social image.
const imageUrl = (site: URL, p: string): string =>
  /\.svg(\?|#|$)/i.test(p) ? abs(site, '/og-default.png') : abs(site, p);

const orgDesc: Record<Locale, string> = {
  id: `${bisnis.nama} adalah spesialis cover ban serep premium dan custom print cover ban serep untuk SUV dan Jeep, dikirim ke seluruh Indonesia.`,
  en: `${bisnis.nama} makes premium spare tire covers and custom printed spare tire covers for SUVs and Jeeps, shipped across Indonesia.`,
};

export function orgJsonLd(site: URL, locale: Locale): object {
  return {
    '@context': 'https://schema.org',
    '@type': ['Organization', 'LocalBusiness'],
    '@id': orgId(site),
    name: bisnis.nama,
    url: abs(site, '/'),
    logo: abs(site, '/icon-512.png'),
    telephone: '+' + bisnis.waNumber,
    address: {
      '@type': 'PostalAddress',
      streetAddress: bisnis.alamat.jalan,
      addressLocality: bisnis.alamat.kecamatan,
      addressRegion: bisnis.alamat.provinsi,
      postalCode: bisnis.alamat.kodePos,
      addressCountry: bisnis.alamat.negara,
    },
    openingHours: bisnis.jam.schema,
    areaServed: { '@type': 'Country', name: bisnis.areaServed },
    description: orgDesc[locale],
    ...(bisnis.sameAs.length > 0 ? { sameAs: [...bisnis.sameAs] } : {}),
  };
}

export function websiteJsonLd(site: URL, locale: Locale): object {
  return {
    '@context': 'https://schema.org',
    '@type': 'WebSite',
    name: bisnis.nama,
    url: abs(site, locale === 'id' ? '/' : '/en/'),
    inLanguage: locale,
    publisher: { '@id': orgId(site) },
  };
}

export function breadcrumbJsonLd(site: URL, items: { name: string; path: string }[]): object {
  return {
    '@context': 'https://schema.org',
    '@type': 'BreadcrumbList',
    itemListElement: items.map((it, i) => ({
      '@type': 'ListItem',
      position: i + 1,
      name: it.name,
      item: abs(site, it.path),
    })),
  };
}

export function faqJsonLd(items: { tanya: string; jawab: string }[]): object {
  return {
    '@context': 'https://schema.org',
    '@type': 'FAQPage',
    mainEntity: items.map((it) => ({
      '@type': 'Question',
      name: it.tanya,
      acceptedAnswer: { '@type': 'Answer', text: it.jawab },
    })),
  };
}

export function productJsonLd(
  site: URL,
  p: {
    nama: string; ringkasan: string; path: string; gambar: string[]; locale: Locale;
    /** Fixed price per cover size, in rupiah; hargaNormal is the struck-through regular price. */
    harga?: { nama: string; harga: number; hargaNormal?: number }[];
    /** Last day the struck-through discount applies (Google: sale period end). */
    diskonSampai?: Date;
  },
): object {
  const url = abs(site, p.path);
  return {
    '@context': 'https://schema.org',
    '@type': 'Product',
    name: p.nama,
    description: p.ringkasan,
    url,
    image: p.gambar.map((g) => imageUrl(site, g)),
    inLanguage: p.locale,
    brand: { '@id': orgId(site) },
    manufacturer: { '@id': orgId(site) },
    ...(p.harga?.length
      ? {
          offers: p.harga.map((h) => ({
            '@type': 'Offer',
            name: h.nama,
            price: h.harga,
            priceCurrency: 'IDR',
            ...(h.hargaNormal
              ? {
                  // Google merchant listings: the regular price is a StrikethroughPrice spec, the sale price stays in `price`.
                  priceSpecification: {
                    '@type': 'UnitPriceSpecification',
                    priceType: 'https://schema.org/StrikethroughPrice',
                    price: h.hargaNormal,
                    priceCurrency: 'IDR',
                  },
                  ...(p.diskonSampai ? { priceValidUntil: p.diskonSampai.toISOString().slice(0, 10) } : {}),
                }
              : {}),
            url,
            seller: { '@id': orgId(site) },
          })),
        }
      : {}),
  };
}

export function blogPostingJsonLd(
  site: URL,
  p: {
    judul: string; deskripsi: string; path: string; terbit: Date;
    diperbarui?: Date; gambar: string; locale: Locale;
  },
): object {
  return {
    '@context': 'https://schema.org',
    '@type': 'BlogPosting',
    headline: p.judul,
    description: p.deskripsi,
    url: abs(site, p.path),
    mainEntityOfPage: abs(site, p.path),
    image: imageUrl(site, p.gambar),
    datePublished: p.terbit.toISOString(),
    dateModified: (p.diperbarui ?? p.terbit).toISOString(),
    inLanguage: p.locale,
    author: { '@type': 'Organization', name: 'Tim coverbanserep.com' },
    publisher: { '@id': orgId(site) },
  };
}
