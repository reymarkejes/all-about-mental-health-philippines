# All About Mental Health PH: Website Project

A fast, accessible, SEO-ready static website (pure HTML, CSS, JavaScript; no build step) for **All About Mental Health PH**.

## Project structure

```
all-about-mental-health-philippines/
├── index.html              Home: hero, about, Pahinga Corner, programs, events, crisis help, FAQ
├── pages/
│   ├── about.html          Mission, beliefs, how we work
│   ├── services.html       Programs & services (seminars, campaigns, outreach)
│   ├── portfolio.html      Events & highlights (photo placeholders)
│   └── contact.html        Contact form + direct contacts
├── assets/
│   ├── css/
│   │   ├── style.css       Theme colors/fonts (CSS variables), layout, components, dark mode
│   │   ├── responsive.css  Tablet/phone adjustments
│   │   └── animations.css  Breathing orb + entrance effects (respects reduced-motion)
│   ├── js/
│   │   ├── main.js         Pahinga Corner (breathing + mood check-in), footer year
│   │   └── contact.js      Contact form validation, opens visitor's email app
│   ├── images/             logo.svg + put photos here
│   └── icons/              favicon.svg
└── README.md
```

## Run locally
Open `index.html` in a browser, or run `python3 -m http.server 8000` in this folder and visit http://localhost:8000.

## Design system
| Token | Color | Source |
|---|---|---|
| `--forest` | #0B4A2F | Cover photo gradient |
| `--emerald` | #14935A | Cover photo gradient |
| `--lime` | #7BC043 | Green ribbon |
| `--gold` | #F5A800 | Sun on the brain logo |
| `--bg` | #FFF9EC | Warm cream |

Fonts: **Fraunces** (headings) and **Nunito Sans** (body) via Google Fonts. Change colors in the `:root` block of `assets/css/style.css`.

## Unique feature: Pahinga Corner
A private (nothing stored or sent) guided breathing exercise (4-2-6) and a Taglish mood check-in on the home page. Not therapy; it points to crisis help when needed.

## SEO included
Unique title and meta description per page, canonical URLs, Open Graph/Twitter tags, JSON-LD (NGO, Event, FAQPage, AboutPage, ContactPage), one H1 per page, semantic landmarks, skip link, mobile-first layout.

## Before launch checklist
- [ ] Replace `https://allaboutmentalhealth.ph/` (placeholder) with the real domain in every `canonical` / `og:url` and the JSON-LD.
- [ ] Verify crisis hotline numbers in `index.html` (#help) with the organization.
- [ ] Add real photos to `assets/images/` (event photos, `og-image.jpg` 1200x630) with permission; add `alt` text.
- [ ] Add `robots.txt` and `sitemap.xml` at the site root (list the 5 pages).
- [ ] Get the organization's approval on all copy and the "45K+" stat.
- [ ] The contact form opens the visitor's email app. For a real form backend, use Formspree/Netlify Forms in `contact.js`.
- [ ] Submit the site to Google Search Console after deploying.

## Deploy (free options)
Netlify (drag and drop the folder), Cloudflare Pages, GitHub Pages, or Vercel.

---
Built by Reymark M. Ejes as a portfolio project for All About Mental Health PH.
