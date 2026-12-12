import { test, expect } from '@playwright/test';

const WA = 'a[href^="https://wa.me/6285186800193"]';
const waText = async (loc: import('@playwright/test').Locator) =>
  new URL((await loc.getAttribute('href')) ?? '').searchParams.get('text') ?? '';

test('product page asks about the product on WhatsApp', async ({ page }) => {
  await page.goto('/produk/cover-ban-serep-premium/');
  await expect(page.getByRole('heading', { level: 1 })).toHaveText('Jual Cover Ban Serep Mobil Premium, Pas dan Bisa Custom Logo');

  const ask = page.locator(`main ${WA}`, { hasText: 'Tanya Cover Ban Serep Premium' }).first();
  await expect(ask).toBeVisible();
  await expect(ask).toHaveAttribute('target', '_blank');
  await expect(ask).toHaveAttribute('rel', 'noopener noreferrer');
  expect(await waText(ask)).toContain('*Cover Ban Serep Premium*');

  // Hero image is the LCP candidate: eager + high priority.
  const hero = page.locator('main [data-slider-track] img').first();
  await expect(hero).toHaveAttribute('loading', 'eager');
  await expect(hero).toHaveAttribute('fetchpriority', 'high');
});

test('each size opens WhatsApp with a pre-filled order, without a form', async ({ page }) => {
  await page.goto('/produk/cover-ban-serep-premium/');
  const box = page.locator('[data-order]');
  await expect(box.locator('input, select, textarea')).toHaveCount(0);

  const kecil = box.locator('[data-ukuran="kecil"]').getByRole('link', { name: 'Pesan Ukuran Kecil via WhatsApp' });
  const besar = box.locator('[data-ukuran="besar"]').getByRole('link', { name: 'Pesan Ukuran Besar via WhatsApp' });
  await expect(kecil).toBeVisible();
  await expect(besar).toHaveAttribute('target', '_blank');
  await expect(box.locator('[data-ukuran="kecil"]')).toContainText('Rp 549.000');
  await expect(box.locator('[data-ukuran="besar"]')).toContainText('Rp 659.000');

  expect(await waText(kecil)).toContain('*Cover Ban Serep Premium*\nUkuran cover: Ukuran Kecil\nWarna: Hitam\nHarga: Rp 549.000\nJumlah: 1');
  const msg = await waText(besar);
  expect(msg).toContain('Ukuran cover: Ukuran Besar\nWarna: Hitam\nHarga: Rp 659.000');
  expect(msg).toContain('*Data pengiriman*\nNama penerima: ');
});

test('english order buttons use the english size names', async ({ page }) => {
  await page.goto('/en/products/spare-tire-cover/');
  const link = page.locator('[data-order] [data-ukuran="kecil"]').getByRole('link', { name: 'Order the Small cover on WhatsApp' });
  const msg = await waText(link);
  expect(msg).toContain('I would like to order:\n\n*Premium Spare Tire Cover*');
  expect(msg).toContain('Cover size: Small\n');
  expect(msg).toContain('Printed logo/design (free): yes/no');
});

test('english product page uses the english name in WhatsApp text', async ({ page }) => {
  await page.goto('/en/products/spare-tire-cover/');
  await expect(page.getByRole('heading', { level: 1 })).toHaveText('Buy a Premium Car Spare Tire Cover That Fits, with Your Own Logo');
  const ask = page.locator(`main ${WA}`, { hasText: 'Ask about the Premium Spare Tire Cover' }).first();
  expect(await waText(ask)).toContain("I'm interested in *Premium Spare Tire Cover*");
});

test('breadcrumb navigates', async ({ page }) => {
  await page.goto('/produk/cover-ban-serep-premium/');
  const crumb = page.getByRole('navigation', { name: 'Jejak halaman' });
  await expect(crumb.locator('[aria-current="page"]')).toHaveText('Cover Ban Serep Premium');
  await crumb.getByRole('link', { name: 'Produk' }).click();
  await expect(page).toHaveURL(/\/produk\/$/);
});

test('language switcher keeps the same product', async ({ page }) => {
  await page.setViewportSize({ width: 1280, height: 800 });
  await page.goto('/produk/cover-ban-serep-premium/');
  await page.locator('header nav[aria-label="Bahasa"] a[hreflang="en"]:visible').click();
  await expect(page).toHaveURL(/\/en\/products\/spare-tire-cover\/$/);
  await expect(page.locator('html')).toHaveAttribute('lang', 'en');
});

test('home shows both sizes with prices and the one product', async ({ page }) => {
  await page.goto('/');
  await expect(page.getByRole('heading', { level: 1 })).toHaveText('Cover Ban Serep Mobil Premium, Pas Sesuai Ukuran Ban Anda');
  await page.getByRole('link', { name: 'Lihat Pilihan Ukuran' }).click();
  await expect(page).toHaveURL(/#ukuran$/);
  const sizes = page.locator('#ukuran li');
  await expect(sizes).toHaveCount(2);
  await expect(sizes.nth(0)).toContainText('Rp 549.000');
  await expect(sizes.nth(1)).toContainText('Rp 659.000');
  const rows = page.locator('#produk li');
  await expect(rows).toHaveCount(1);
  await rows.nth(0).getByRole('link', { name: 'Cover Ban Serep Premium', exact: true }).click();
  await expect(page).toHaveURL(/\/produk\/cover-ban-serep-premium\/$/);
});

test('collection page cards are fully clickable', async ({ page }) => {
  await page.goto('/produk/');
  const card = page.locator('main article').filter({ hasText: 'Cover Ban Serep Premium' });
  await card.scrollIntoViewIfNeeded();
  const box = (await card.locator('img').boundingBox())!;
  await page.mouse.click(box.x + box.width / 2, box.y + box.height / 3);
  await expect(page).toHaveURL(/\/produk\/cover-ban-serep-premium\/$/);
});

test('home lists the latest articles', async ({ page }) => {
  await page.goto('/en/');
  await expect(page.getByRole('heading', { level: 1 })).toHaveText('Premium Car Spare Tire Covers, Sized to Fit Your Tire');
  await expect(page.getByRole('heading', { name: 'Guides', exact: true })).toHaveCount(1);
  await expect(
    page.getByRole('link', { name: 'How to read your tire size and choose your spare tire cover size' }),
  ).toHaveAttribute('href', '/en/blog/how-to-read-spare-tire-size/');
  await expect(page.locator('.yt')).toHaveCount(0);
});

test('faq items expand', async ({ page }) => {
  await page.goto('/produk/cover-ban-serep-premium/');
  const item = page.locator('main details').first();
  await expect(item).not.toHaveAttribute('open', '');
  await item.locator('summary').click();
  await expect(item).toHaveAttribute('open', '');
  await expect(item.locator('p')).toBeVisible();
});

test('contact page offers WhatsApp and phone without a map', async ({ page }) => {
  await page.goto('/kontak/');
  await expect(page.locator(`main ${WA}`)).toBeVisible();
  await expect(page.locator('main a[href="tel:+6285186800193"]')).toBeVisible();
  await expect(page.locator('main address')).toContainText('Karawaci');
  await expect(page.locator('iframe')).toHaveCount(0);
});

test('unknown url shows the bilingual 404 page', async ({ page }) => {
  const res = await page.goto('/tidak-ada-halaman-ini/');
  expect(res?.status()).toBe(404);
  await expect(page.getByRole('heading', { level: 1 })).toHaveText('Halaman Tidak Ditemukan');
  await expect(page.getByRole('link', { name: 'Kembali ke Beranda' })).toHaveAttribute('href', '/');
  await expect(page.getByRole('link', { name: 'Back to Home' })).toHaveAttribute('href', '/en/');
});

test('product photos are a slider: arrows, counter, thumbnails, keyboard', async ({ page }) => {
  await page.setViewportSize({ width: 390, height: 844 });
  await page.goto('/produk/cover-ban-serep-premium/');
  const track = page.locator('[data-slider-track]');
  const count = page.locator('[data-slider-count]');
  const n = await track.locator('> li').count();
  expect(n).toBeGreaterThan(1);
  await expect(count).toHaveText(`1 / ${n}`);
  await expect(page.getByRole('button', { name: 'Foto sebelumnya' })).toBeDisabled();
  await page.getByRole('button', { name: 'Foto berikutnya' }).click();
  await expect(count).toHaveText(`2 / ${n}`);
  await expect(page.locator('[data-slider-thumb="1"]')).toHaveAttribute('aria-current', 'true');
  await page.locator(`[data-slider-thumb="${n - 1}"]`).click();
  await expect(count).toHaveText(`${n} / ${n}`);
  await expect(page.getByRole('button', { name: 'Foto berikutnya' })).toBeDisabled();
  await track.focus();
  await page.keyboard.press('ArrowLeft');
  await expect(count).toHaveText(`${n - 1} / ${n}`);
  // One slide fills the track; the page itself never scrolls sideways.
  const { sw, cw } = await page.evaluate(() => ({ sw: document.documentElement.scrollWidth, cw: document.documentElement.clientWidth }));
  expect(sw).toBeLessThanOrEqual(cw);
});

test.describe('without JavaScript', () => {
  test.use({ javaScriptEnabled: false });
  test('slider still swipes: thumbnails are links, arrows stay hidden', async ({ page }) => {
    await page.goto('/produk/cover-ban-serep-premium/');
    await expect(page.locator('[data-slider-prev]')).toBeHidden();
    await expect(page.locator('a[href="#foto-2"]')).toBeVisible();
    await expect(page.locator('#foto-2 img')).toHaveCount(1);
  });
});
