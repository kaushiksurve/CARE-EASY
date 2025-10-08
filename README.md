## CareEasy – Landing Page

A clean, modern static landing page for CareEasy: an all-in-one caregiving assistant for plants, pets, babies, and elder care.

### Preview locally

- Open `index.html` directly in your browser, or
- Serve the folder with a simple static server:

```bash
# Python 3
python -m http.server 8000
# then open http://localhost:8000
```

### Structure

- `index.html` – Markup for the landing page
- `styles.css` – Responsive, modern styling (dark theme)
- `script.js` – Mobile nav, smooth scroll, simple form handling
- `assets/` – Logo, icons, and favicon placeholders
  - Replace with your own logo and icons anytime.

### Customize

- Replace `assets/logo.svg` and icons under `assets/` with your branding.
- To set a custom logo globally without editing HTML, define this variable before `script.js` loads (in `index.html` head or top of body):

```html
<script>window.CAREEASY_LOGO_PATH = 'your/path/to/logo.png';</script>
```
- Update copy and pricing in `index.html` as your offering evolves.
- Connect the waitlist form to your email provider or backend.

### License

This project is provided as-is for your internal use.

