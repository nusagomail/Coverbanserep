import rss from '@astrojs/rss';
import type { Locale } from '../i18n/ui';
import { blogPath } from '../i18n/routes';
import { getPosts, postSlug } from './content';
import { getSiteUrl } from './site';

const feed = {
  id: { title: 'Blog coverbanserep.com', description: 'Panduan memilih, mendesain, dan merawat cover ban serep dari coverbanserep.com.' },
  en: { title: 'coverbanserep.com Blog', description: 'Guides to choosing, designing and caring for spare tire covers from coverbanserep.com.' },
};

/** RSS feed of published posts for a locale, with absolute links. */
export async function buildRss(locale: Locale): Promise<Response> {
  const site = getSiteUrl();
  const posts = await getPosts(locale);
  return rss({
    title: feed[locale].title,
    description: feed[locale].description,
    site: site.href,
    trailingSlash: true,
    customData: `<language>${locale}</language>`,
    items: posts.map((p) => ({
      title: p.data.judul,
      description: p.data.deskripsi,
      pubDate: p.data.terbit,
      link: new URL(blogPath(postSlug(p), locale), site).href,
    })),
  });
}
