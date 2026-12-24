/**
 * Форма заявки: маска телефона, валидация, отправка.
 * Сейчас отправка имитируется. Для WordPress замените sendForm()
 * на fetch к admin-ajax.php / REST API или подключите Contact Form 7.
 */
const PHONE_DIGITS = 11;

function formatPhone(value) {
  let d = value.replace(/\D/g, '');
  if (!d) return '';
  if (d[0] === '8') d = '7' + d.slice(1);
  if (d[0] !== '7') d = '7' + d;
  d = d.slice(0, PHONE_DIGITS);

  let out = '+7';
  if (d.length > 1) out += ' (' + d.slice(1, 4);
  if (d.length >= 4) out += ')';
  if (d.length > 4) out += ' ' + d.slice(4, 7);
  if (d.length > 7) out += '-' + d.slice(7, 9);
  if (d.length > 9) out += '-' + d.slice(9, 11);
  return out;
}

async function sendForm(formData) {
  // TODO: заменить на реальный endpoint
  await new Promise((r) => setTimeout(r, 600));
  return { ok: true, data: Object.fromEntries(formData) };
}

export function initForm() {
  const form = document.querySelector('[data-form]');
  if (!form) return;

  const phone = form.querySelector('[data-phone]');
  const status = form.querySelector('[data-form-status]');
  const submit = form.querySelector('[type="submit"]');

  phone?.addEventListener('input', () => {
    phone.value = formatPhone(phone.value);
  });

  const setStatus = (text, isError = false) => {
    status.textContent = text;
    status.classList.toggle('is-error', isError);
  };

  function validate() {
    let valid = true;

    form.querySelectorAll('.field__input[required]').forEach((input) => {
      let ok = input.value.trim().length > 0;
      if (input === phone) ok = input.value.replace(/\D/g, '').length === PHONE_DIGITS;
      input.classList.toggle('is-invalid', !ok);
      input.setAttribute('aria-invalid', String(!ok));
      if (!ok && valid) input.focus();
      valid = valid && ok;
    });

    const agree = form.querySelector('[name="agree"]');
    const agreeOk = agree.checked;
    agree.closest('.checkbox').classList.toggle('is-invalid', !agreeOk);
    return valid && agreeOk;
  }

  form.addEventListener('submit', async (e) => {
    e.preventDefault();
    if (!validate()) {
      setStatus('Пожалуйста, заполните имя, телефон и отметьте согласие.', true);
      return;
    }

    submit.disabled = true;
    setStatus('Отправляем…');

    try {
      const res = await sendForm(new FormData(form));
      if (!res.ok) throw new Error();
      form.reset();
      setStatus('Спасибо! Заявка отправлена — я свяжусь с вами в ближайшее время.');
    } catch {
      setStatus('Не удалось отправить. Попробуйте ещё раз или напишите в мессенджер.', true);
    } finally {
      submit.disabled = false;
    }
  });
}
