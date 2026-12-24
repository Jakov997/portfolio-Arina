/**
 * Мобильное меню (бургер): открытие/закрытие, Esc, возврат фокуса,
 * блокировка прокрутки, простая «ловушка» фокуса внутри диалога.
 */
const FOCUSABLE = 'a[href], button:not([disabled]), input, select, textarea, [tabindex]:not([tabindex="-1"])';

export function initMenu() {
  const menu = document.querySelector('[data-menu]');
  const openBtn = document.querySelector('[data-menu-open]');
  if (!menu || !openBtn) return;

  const closeBtn = menu.querySelector('[data-menu-close]');
  let lastFocused = null;

  const onKeydown = (e) => {
    if (e.key === 'Escape') {
      close();
      return;
    }
    if (e.key !== 'Tab') return;

    const items = [...menu.querySelectorAll(FOCUSABLE)];
    const first = items[0];
    const last = items[items.length - 1];

    if (e.shiftKey && document.activeElement === first) {
      e.preventDefault();
      last.focus();
    } else if (!e.shiftKey && document.activeElement === last) {
      e.preventDefault();
      first.focus();
    }
  };

  function open() {
    lastFocused = document.activeElement;
    menu.hidden = false;
    openBtn.setAttribute('aria-expanded', 'true');
    document.body.classList.add('is-locked');
    document.addEventListener('keydown', onKeydown);
    closeBtn?.focus();
  }

  function close() {
    menu.hidden = true;
    openBtn.setAttribute('aria-expanded', 'false');
    document.body.classList.remove('is-locked');
    document.removeEventListener('keydown', onKeydown);
    lastFocused?.focus?.();
  }

  openBtn.addEventListener('click', open);
  closeBtn?.addEventListener('click', close);

  // клик по пункту меню — закрываем и даём браузеру прокрутить к якорю
  menu.addEventListener('click', (e) => {
    if (e.target.closest('a[href^="#"]')) close();
  });

  // при переходе на десктоп меню не нужно
  window.matchMedia('(min-width: 1200px)').addEventListener('change', (mq) => {
    if (mq.matches && !menu.hidden) close();
  });
}
