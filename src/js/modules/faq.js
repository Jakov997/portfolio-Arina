/**
 * FAQ на нативных <details name="faq">: одновременно открыт один пункт.
 * Современные браузеры делают это сами по атрибуту name,
 * для старых — небольшой фолбэк.
 */
export function initFaq() {
  const items = [...document.querySelectorAll('.faq-item')];
  if (!items.length || 'name' in HTMLDetailsElement.prototype) return;

  items.forEach((item) => {
    item.addEventListener('toggle', () => {
      if (!item.open) return;
      items.forEach((other) => {
        if (other !== item) other.open = false;
      });
    });
  });
}
