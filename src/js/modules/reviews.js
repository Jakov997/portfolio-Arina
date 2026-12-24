/**
 * Слайдер отзывов на Swiper.
 * В бандл попадают только ядро Swiper и нужные модули (fade, a11y, keyboard).
 *
 * Разметка:
 *  [data-reviews]            — секция
 *  [data-reviews-slider]     — .swiper
 *  [data-reviews-prev/next]  — стрелки
 *  [data-reviews-current/total] — счётчик «01 / 03»
 *  [data-reviews-dots]       — точки (мобильный)
 *  [data-reviews-preview]    — карточки-превью следующих отзывов
 */
import Swiper from 'swiper';
import { EffectFade, A11y, Keyboard } from 'swiper/modules';

const pad = (n) => String(n).padStart(2, '0');

export function initReviews() {
  const root = document.querySelector('[data-reviews]');
  const el = root?.querySelector('[data-reviews-slider]');
  if (!el) return;

  const slides = [...el.querySelectorAll('.swiper-slide')];
  const total = slides.length;

  const $current = root.querySelector('[data-reviews-current]');
  const $total = root.querySelector('[data-reviews-total]');
  const $dots = root.querySelector('[data-reviews-dots]');
  const previews = [...root.querySelectorAll('[data-reviews-preview]')];

  // данные отзывов для превью берём из самих слайдов — источник правды один
  const data = slides.map((s) => ({
    text: s.querySelector('.review__text')?.textContent.trim() ?? '',
    name: s.querySelector('.review__name')?.textContent.trim() ?? '',
    initial: s.dataset.initial ?? '',
  }));

  if ($total) $total.textContent = pad(total);

  // точки
  const dots = data.map((d, i) => {
    const b = document.createElement('button');
    b.type = 'button';
    b.setAttribute('aria-label', `Отзыв ${i + 1}: ${d.name}`);
    b.addEventListener('click', () => swiper.slideTo(i));
    $dots?.append(b);
    return b;
  });

  const swiper = new Swiper(el, {
    modules: [EffectFade, A11y, Keyboard],
    effect: 'fade',
    fadeEffect: { crossFade: true },
    speed: 500,
    rewind: true,
    autoHeight: false,
    keyboard: { enabled: true, onlyInViewport: true },
    a11y: {
      prevSlideMessage: 'Предыдущий отзыв',
      nextSlideMessage: 'Следующий отзыв',
      slideLabelMessage: 'Отзыв {{index}} из {{slidesLength}}',
    },
    on: {
      init: (s) => update(s.realIndex),
      slideChange: (s) => update(s.realIndex),
    },
  });

  root.querySelector('[data-reviews-prev]')?.addEventListener('click', () => swiper.slidePrev());
  root.querySelector('[data-reviews-next]')?.addEventListener('click', () => swiper.slideNext());

  // превью показывают два следующих отзыва; клик — переход к нему
  previews.forEach((card, offset) => {
    card.addEventListener('click', () => {
      swiper.slideTo((swiper.realIndex + offset + 1) % total);
    });
  });

  function update(index) {
    if ($current) $current.textContent = pad(index + 1);

    dots.forEach((d, i) => d.setAttribute('aria-current', String(i === index)));

    previews.forEach((card, offset) => {
      const item = data[(index + offset + 1) % total];
      if (!item) return;
      card.querySelector('.review-preview__text').textContent = item.text;
      card.querySelector('.review-preview__name').textContent = item.name;
      card.querySelector('.avatar').textContent = item.initial;
    });
  }
}
