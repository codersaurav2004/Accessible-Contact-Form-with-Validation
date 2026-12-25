# Clear Form — Accessible Contact Form

**Workora Web Development · Task 5**

> **Live page:** Add your GitHub Pages URL after publishing.  
> **GitHub repository:** Add your public repository URL after creating it.

A responsive contact form for the fictional Lakeside Cycles shop. It validates the visitor's name, email, subject and message, explains each problem beside its field, and provides an accessible error summary.

## Features

- Properly associated labels, required fields, autocomplete and helpful hints.
- JavaScript validation for all four fields, with plain-language messages beside the relevant control.
- `aria-describedby` connects controls to hints, errors and the message counter.
- `aria-invalid` identifies fields with errors.
- A polite `aria-live` region announces newly displayed field errors to screen readers.
- Submitting an invalid form creates a focused summary with links to each field.
- The message character counter reports remaining characters or the amount over the limit.
- A focused confirmation panel appears when all fields are valid. This is a practice form: it does not send or store messages.
- Visible keyboard focus and a skip link to the main form.

## Run locally

Requires Node.js 20 or newer. No npm packages are required.

```bash
node serve.mjs
```

Open `http://localhost:8080`, then run the supplied checks in another terminal:

```bash
node check.mjs
```

**Automated result:** 23 of 23 checks passed.

## Accessibility testing

The starter's automated checks verify the form structure and validation logic. They do not replace a browser-based keyboard or Lighthouse audit.

Before submitting:

1. Open the page in Chrome or Edge.
2. Use only `Tab`, `Shift+Tab`, `Enter`, `Space` and the keyboard to complete the form.
3. Submit it empty; verify the error summary receives focus. Tab to its first link and press Enter; verify focus moves to the matching field.
4. Enter `kavya@` in the email field and leave it; verify the inline error appears. Finish it as `kavya@example.com`; verify the error clears.
5. Enter a message longer than 1,000 characters; verify the counter reports the number of extra characters.
6. Complete every field correctly and submit; verify the thank-you panel receives focus.
7. In Chrome DevTools, open **Lighthouse**, select **Accessibility** only, and run the audit. Fix any findings and rerun it.
8. Save a screenshot showing the Lighthouse Accessibility score as `lighthouse.png` in this folder, then add it below.

### Lighthouse Accessibility report

**Not captured in this build.** A Lighthouse score must come from a real browser audit of the deployed page; it should not be fabricated or inferred from the automated source checks. Add your genuine screenshot here:

`![Lighthouse Accessibility score](lighthouse.png)`

## Publish with GitHub Pages

1. Create a public GitHub repository.
2. Upload the *contents* of this folder to the repository root. `index.html` must sit beside `README.md`.
3. In **Settings → Pages**, choose **Deploy from a branch**, select `main` and `/(root)`, then save.
4. Wait for deployment. Your URL will look like `https://YOUR-USERNAME.github.io/YOUR-REPOSITORY/`.
5. Open both the repository and live page in a private/incognito window before submitting.

## What I learned

I practised writing validation as small reusable functions and connecting each field to its error text with accessible attributes. The key accessibility detail is moving focus to the error summary after an unsuccessful submit, while keeping keyboard focus visible throughout the form.

## Project files

- `index.html` — semantic form markup and accessible relationships.
- `validate.js` — independent validation rules and message helpers.
- `main.js` — live validation, announcements, summary links and submit flow.
- `style.css` — responsive styling, error states and visible focus indicators.
- `check.mjs` — supplied automated checks.
