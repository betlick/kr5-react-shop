export function validateOrderForm({ name, email, phone, comment, consent }) {
  const errors = {};
  const phoneDigits = phone.replace(/\D/g, '');

  if (name.trim().length < 2 || name.trim().length > 100) {
    errors.name = 'Введите имя длиной от 2 до 100 символов.';
  }

  if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.trim()) || email.length > 254) {
    errors.email = 'Введите корректный e-mail.';
  }

  if (!/^\+?[0-9()\s-]+$/.test(phone.trim()) || phoneDigits.length < 10 || phoneDigits.length > 15) {
    errors.phone = 'Введите телефон с 10–15 цифрами.';
  }

  if (comment.trim().length > 500) {
    errors.comment = 'Сократите комментарий до 500 символов.';
  }

  if (!consent) {
    errors.consent = 'Подтвердите, что заявка учебная.';
  }

  return errors;
}
