# Opslavvy Website (Parcel Route)

Static multi-page website for **Opslavvy** (Bangalore), built with plain HTML, CSS, and JavaScript using the **Parcel Route** neo-brutalist design language.

## Folder Structure

- `index.html`, `services.html`, `about.html`, `platform.html`, `pricing.html`, `get-started.html` — Core marketing and product pages
- `privacy-policy.html`, `terms-of-service.html`, `data-deletion.html`, `cookie-policy.html`, `platform-support.html`, `platform-security.html`, `service-providers-and-subprocessors.html` — Legal, compliance, and support pages
- `style.css` — Parcel Route design system
- `main.js` — Scroll-driven parcel tracker, mobile menu, and Formspree form handler
- `assets/` — Optimized WebP logos, social icons, and SVG favicon
- `content/` — Raw markdown extractions from the Wix source site
- `screenshots/` — Desktop (`1440px`) and mobile (`390px`) verification screenshots
- `AUDIT.md` — Page-by-page content audit against the Wix source

## Run Locally

Serve the folder with any static HTTP server:

```bash
python -m http.server 8080
```

Then open `http://localhost:8080`.

## Configure Formspree Endpoint

The contact forms on `get-started.html` and `services.html` use a Formspree placeholder endpoint:

```html
action="https://formspree.io/f/YOUR_FORM_ID"
```

1. Create a form in [Formspree](https://formspree.io/) and copy your form ID.
2. Replace `YOUR_FORM_ID` in `get-started.html`, `services.html`, and `main.js`.
3. A `mailto:avinash@opslavvy.com` fallback link is included below each form.

## Deploy on GitHub Pages

All asset and page links are relative, and `.nojekyll` is included so the site works cleanly on GitHub Pages under a repository subpath:

1. Push the repository to GitHub (`main` branch).
2. Go to **Settings → Pages**.
3. Set **Source** to **Deploy from a branch**, select `main` and `/ (root)`, and save.
