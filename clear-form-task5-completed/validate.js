// Validation rules for the Clear Form practice project.
export const NAME_MIN = 2;
export const NAME_MAX = 80;
export const MESSAGE_MIN = 20;
export const MESSAGE_MAX = 1000;
export const SUBJECTS = ['repair', 'booking', 'shop', 'other'];
export const FIELDS = ['name', 'email', 'subject', 'message'];

export function checkName(value) {
  const text = String(value ?? '').trim();
  if (!text) return 'Enter your name';
  if (text.length < NAME_MIN) return `Your name needs at least ${NAME_MIN} characters`;
  if (text.length > NAME_MAX) return `Your name can have at most ${NAME_MAX} characters`;
  return '';
}

export function checkEmail(value) {
  const text = String(value ?? '').trim();
  if (!text) return 'Enter your email address';
  if (!/^[^\s@]+@[^\s@.]+(\.[^\s@.]+)+$/.test(text)) return 'Enter an email address like name@example.com';
  return '';
}

export function checkSubject(value) {
  return SUBJECTS.includes(String(value ?? '').trim()) ? '' : 'Choose what your message is about';
}

export function checkMessage(value) {
  const text = String(value ?? '').trim();
  if (!text) return 'Write your message';
  if (text.length < MESSAGE_MIN) return `Write at least ${MESSAGE_MIN} characters (you have ${text.length})`;
  if (text.length > MESSAGE_MAX) return `Make it ${MESSAGE_MAX} characters or fewer (you have ${text.length})`;
  return '';
}

export const CHECKS = { name: checkName, email: checkEmail, subject: checkSubject, message: checkMessage };

export function checkForm(values = {}) {
  const errors = {};
  for (const field of FIELDS) {
    const message = CHECKS[field](values[field] ?? '');
    if (message) errors[field] = message;
  }
  return errors;
}

export function summaryText(errors) {
  const count = Object.keys(errors ?? {}).length;
  if (!count) return '';
  return count === 1 ? 'There is 1 problem with the form' : `There are ${count} problems with the form`;
}

export function charactersLeft(text, max) {
  const remaining = max - String(text ?? '').trim().length;
  if (remaining < 0) return `${Math.abs(remaining)} ${Math.abs(remaining) === 1 ? 'character' : 'characters'} too many`;
  return remaining === 1 ? '1 character left' : `${remaining} characters left`;
}
