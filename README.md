# Horizon Scholars of SPF Website

A clean, modern single-page site for summer middle school math tutoring (Scotch Plains-Fanwood).

## Files

| File | Purpose |
|------|---------|
| `index.html` | Page structure and sections |
| `styles.css` | Layout, themes (light/dark), animations |
| `content.js` | **All editable text** — syllabi, pricing, about, Google Form URL |
| `app.js` | Renders content, theme toggle, mobile menu, Google Form embed |

## Edit content

Open `content.js` and edit `window.SITE_CONTENT`:

- **Syllabi** — `syllabus.courses` (6th, 7th, 8th grade)
- **Google Form** — `meta.googleFormUrl`
- **Site credit** — `meta.siteCredit`
- **Pricing, about, location**, etc.

## Run locally

Open `index.html` in a browser, or use a local server:

```bash
npx serve .
```

Then visit the URL shown in the terminal (often `http://localhost:3000`).

## Sign up

Registration uses the embedded **Google Form** on the Sign up section. Update the form URL in `content.js` if you create a new form.
