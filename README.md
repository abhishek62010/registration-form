# Registration Form

A responsive, four-step registration form built with plain HTML, CSS, and JavaScript.

## Live website

https://abhishek62010.github.io/registration-form/

## Form steps

1. **Intro** — username and position
2. **Contact** — mobile phone number and email address
3. **ID** — valid ID number
4. **Password** — password and confirmation

The form validates fields in the browser and checks that both password entries match. It is a front-end example only; it does not transmit or save registration details. A backend is required to create accounts.

## Run locally

From this folder, start a local server:

```bash
python -m http.server 8000
```

Open http://localhost:8000 in your browser.

## Files

- `index.html` — form structure
- `style.css` — layout and responsive styles
- `script.js` — step navigation and validation
