// Accessible form behaviour: inline feedback, live announcements and a focused error summary.
import { FIELDS, CHECKS, MESSAGE_MAX, checkForm, summaryText, charactersLeft } from './validate.js';
const $ = (selector) => document.querySelector(selector);
const changed = new Set();

function labelOf(field) {
  return $(`label[for="${field}"]`).textContent.trim();
}
function readValues() {
  const data = new FormData($('#contact'));
  return Object.fromEntries(FIELDS.map((field) => [field, String(data.get(field) ?? '')]));
}
function announce(message) {
  const box = $('#announce');
  box.textContent = '';
  window.setTimeout(() => { box.textContent = message; }, 100);
}
function setupSummaryLinks() {
  $('#error-list').addEventListener('click', (event) => {
    const link = event.target.closest('a');
    if (!link) return;
    event.preventDefault();
    const control = $(link.hash);
    control.closest('.field').scrollIntoView({ block: 'center' });
    control.focus({ preventScroll: true });
  });
}
function setupWriteAgain() {
  $('#write-again').addEventListener('click', () => {
    $('#sent').hidden = true;
    $('#contact').hidden = false;
    $('#name').focus();
  });
}

// Keep the message paragraph and the control's accessible state in sync.
function markField(field, message) {
  const control = $(`#${field}`);
  const error = $(`#${field}-error`);
  error.textContent = message;
  if (message) control.setAttribute('aria-invalid', 'true');
  else control.removeAttribute('aria-invalid');
}

function updateCount() {
  const text = $('#message').value.trim();
  const count = $('#message-count');
  count.textContent = charactersLeft(text, MESSAGE_MAX);
  count.dataset.over = String(text.length > MESSAGE_MAX);
}

function setupLiveChecks() {
  for (const field of FIELDS) {
    const control = $(`#${field}`);
    control.addEventListener('input', () => {
      changed.add(field);
      if (control.getAttribute('aria-invalid') === 'true') {
        markField(field, CHECKS[field](control.value));
      }
      if (field === 'message') updateCount();
    });
    control.addEventListener('change', () => {
      if (field === 'subject') changed.add(field);
    });
    control.addEventListener('blur', () => {
      if (!changed.has(field)) return;
      const message = CHECKS[field](control.value);
      const previous = $(`#${field}-error`).textContent;
      markField(field, message);
      if (message && message !== previous) announce(`${labelOf(field)}: ${message}`);
    });
  }
  $('#message').addEventListener('input', updateCount);
}

function setupSubmit() {
  $('#contact').addEventListener('submit', (event) => {
    event.preventDefault();
    const values = readValues();
    const errors = checkForm(values);
    for (const field of FIELDS) markField(field, errors[field] || '');

    const summary = $('#error-summary');
    const list = $('#error-list');
    list.replaceChildren();
    if (Object.keys(errors).length) {
      for (const [field, message] of Object.entries(errors)) {
        const item = document.createElement('li');
        const link = document.createElement('a');
        link.href = `#${field}`;
        link.textContent = message;
        item.append(link);
        list.append(item);
      }
      $('#error-summary-title').textContent = summaryText(errors);
      summary.hidden = false;
      summary.focus();
      return;
    }

    summary.hidden = true;
    $('#contact').hidden = true;
    $('#sent-text').textContent = `Your message is ready, ${values.name.trim()}. This is a practice form, so nothing was sent: on a real site the answer would go to ${values.email.trim()}.`;
    $('#sent').hidden = false;
    $('#sent').focus();
    $('#contact').reset();
    changed.clear();
    updateCount();
  });
}

function start() {
  if (!$('#contact')) throw new Error('The contact form is missing');
  setupSummaryLinks();
  setupWriteAgain();
  setupLiveChecks();
  setupSubmit();
  updateCount();
}
start();
