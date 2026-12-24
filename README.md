# Лендинг психолога — HTML / SCSS / JS

Вёрстка по макету «Психолог — редизайн v2» (десктоп 1440, планшет 768, мобайл 390).
Чистый HTML без фреймворков, стили на SCSS (BEM), JS-модули со сборкой в один файл.

## Быстрый старт

```bash
npm install
npm run build        # CSS + JS
npm run watch:css    # пересборка стилей при изменениях
npm run watch:js     # пересборка скриптов (с sourcemap)
```

Открывать через локальный сервер (иначе браузер не загрузит SVG-маски из-за CORS на file://):

```bash
npx serve .          # или любой другой статический сервер
```

## Структура

```
index.html                 — разметка: header → main > section × 9 → footer
assets/                    — то, что уходит на прод
  css/style.min.css        — собранный и минифицированный CSS
  js/main.min.js           — собранный JS (Swiper + модули), минифицирован
  img/                     — ripple.svg (фирменный мотив), placeholder фото, favicon
src/                       — исходники
  scss/
    abstracts/             — токены (_variables), миксины (mq, h-scroll, circle…)
    base/                  — :root-переменные, reset, базовые стили
    components/            — кнопки, UI-элементы, форма (переиспользуемое)
    layout/                — контейнер, заголовки секций, header, мобильное меню, footer
    sections/              — по файлу на секцию страницы
    vendor/                — CSS ядра Swiper и эффекта fade
    main.scss              — точка входа
  js/
    modules/               — header, menu, reviews (Swiper), faq, form
    main.js                — точка входа
```

## Принципы

- **Mobile-first**: базовые стили — мобильный макет, `@include mq(md)` — планшет (≥768), `@include mq(lg)` — десктоп (≥1200).
- **Токены в одном месте**: цвета и брейкпоинты — `src/scss/abstracts/_variables.scss`. Цвета выводятся в CSS-переменные `--c-*`, в SCSS используются через `color('ink')`.
- **Семантика и доступность**: `header / nav / main / section / footer`, заголовки по иерархии, `aria-labelledby` у секций, skip-link, видимый фокус, `prefers-reduced-motion`, `<details>` для FAQ, `<fieldset>/<legend>` и радиокнопки в форме, диалог мобильного меню с ловушкой фокуса и закрытием по Esc.
- **Скорость**: один CSS и один JS-файл (`defer`), Swiper подключается модульно (только ядро + fade + a11y + keyboard), иконки — инлайн SVG-спрайт, декоративные круги — одна SVG-маска, `content-visibility: auto` для секций ниже первого экрана, мобильные карусели запросов — на CSS scroll-snap без JS.

## Что заменить перед публикацией

- Фото: `assets/img/photo-placeholder.svg` → реальное фото (лучше `<picture>` с AVIF/WebP, 1040×1400 для retina).
- Плейсхолдеры `[год]`, `[Вуз]`, телефон, e-mail, ссылки на WhatsApp/Telegram, `canonical`, `og:image`.
- Отправка формы: функция `sendForm()` в `src/js/modules/form.js`.
- Шрифты подключены с Google Fonts. Для максимальной скорости (и 152-ФЗ) их лучше скачать в `assets/fonts` и подключить через `@font-face` с `font-display: swap`.

## Перенос на WordPress

Секции независимы и легко режутся на шаблоны:

| HTML | WordPress |
|---|---|
| `<header class="header">` + `.mobile-menu` | `header.php` (меню — `wp_nav_menu`) |
| каждая `<section>` в `main` | `template-parts/section-*.php` |
| `<footer class="footer">` | `footer.php` |
| слайды `.review` | цикл `WP_Query` по CPT «Отзывы» |
| `.price-card`, `.faq-item`, `.request-card` | повторители ACF / CPT |
| форма | Contact Form 7 или свой обработчик через `admin-ajax.php` / REST |

Стили и скрипт подключаются в `functions.php` через `wp_enqueue_style('theme', get_template_directory_uri() . '/assets/css/style.min.css')` и `wp_enqueue_script('theme', …/assets/js/main.min.js, [], null, ['strategy' => 'defer'])`. Пути к `ripple.svg` в CSS относительные (`../img/`) и продолжат работать внутри темы.
