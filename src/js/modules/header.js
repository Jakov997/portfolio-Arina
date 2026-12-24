/**
 * Тень у «пилюли» шапки после начала прокрутки.
 * IntersectionObserver вместо scroll-листенера — без нагрузки на главный поток.
 */
export function initHeader() {
  const header = document.querySelector('[data-header]');
  if (!header) return;

  const sentinel = document.createElement('div');
  sentinel.setAttribute('aria-hidden', 'true');
  sentinel.style.cssText = 'position:absolute;top:0;left:0;width:1px;height:1px;';
  document.body.prepend(sentinel);

  new IntersectionObserver(([entry]) => {
    header.classList.toggle('is-scrolled', !entry.isIntersecting);
  }).observe(sentinel);
}
