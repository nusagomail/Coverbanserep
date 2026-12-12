// Slide galeri produk: tombol panah, penanda "1 / 6", dan foto kecil yang aktif. Geser jari dan scroll-snap
// sudah jalan tanpa skrip ini; foto kecil tanpa skrip tetap tautan ke #foto-n.
for (const slider of document.querySelectorAll<HTMLElement>('[data-slider]')) {
  const track = slider.querySelector<HTMLElement>('[data-slider-track]');
  if (!track) continue;
  const slides = [...track.children] as HTMLElement[];
  const prev = slider.querySelector<HTMLButtonElement>('[data-slider-prev]');
  const next = slider.querySelector<HTMLButtonElement>('[data-slider-next]');
  const count = slider.querySelector<HTMLElement>('[data-slider-count]');
  const thumbs = [...slider.querySelectorAll<HTMLAnchorElement>('[data-slider-thumb]')];
  let aktif = -1;

  const indeks = () => Math.round(track.scrollLeft / Math.max(track.clientWidth, 1));
  const ke = (i: number) => {
    const j = Math.max(0, Math.min(slides.length - 1, i));
    track.scrollTo({ left: j * track.clientWidth });
  };
  const perbarui = () => {
    const i = Math.max(0, Math.min(slides.length - 1, indeks()));
    if (i === aktif) return;
    aktif = i;
    if (count) count.textContent = `${i + 1} / ${slides.length}`;
    if (prev) prev.disabled = i === 0;
    if (next) next.disabled = i === slides.length - 1;
    thumbs.forEach((a, k) => {
      if (k === i) {
        a.setAttribute('aria-current', 'true');
        a.scrollIntoView({ block: 'nearest', inline: 'nearest' });
      } else a.removeAttribute('aria-current');
    });
  };

  prev?.addEventListener('click', () => ke(indeks() - 1));
  next?.addEventListener('click', () => ke(indeks() + 1));
  for (const a of thumbs) {
    a.addEventListener('click', (e) => {
      e.preventDefault();
      ke(Number(a.dataset.sliderThumb));
    });
  }
  track.addEventListener('keydown', (e) => {
    if (e.key === 'ArrowLeft' || e.key === 'ArrowRight') {
      e.preventDefault();
      ke(indeks() + (e.key === 'ArrowRight' ? 1 : -1));
    }
  });
  track.addEventListener('scroll', () => requestAnimationFrame(perbarui), { passive: true });
  window.addEventListener('resize', () => ke(aktif));
  for (const el of [prev, next, count]) if (el) el.hidden = false;
  perbarui();
}
