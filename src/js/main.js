/**
 * Точка входа. Сборка: npm run build:js → assets/js/main.min.js
 * Скрипт подключается с defer, поэтому DOM уже готов.
 */
import { initHeader } from './modules/header.js';
import { initMenu } from './modules/menu.js';
import { initReviews } from './modules/reviews.js';
import { initFaq } from './modules/faq.js';
import { initForm } from './modules/form.js';

initHeader();
initMenu();
initReviews();
initFaq();
initForm();

const year = document.querySelector('[data-year]');
if (year) year.textContent = String(new Date().getFullYear());
