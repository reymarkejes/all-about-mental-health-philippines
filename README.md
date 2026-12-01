# All About Mental Health PH (AAMH-PH): Website

A fast, accessible, SEO-ready static website (pure HTML, CSS, JavaScript; no build step). Content comes from the founder's `WEBSITE.docx`; the look follows his sample design: deep forest green, white and mint, clean sans-serif type, rounded photo cards, and dark-green call-to-action cards.

## Project structure
```
all-about-mental-health-philippines/
├── index.html              Home: hero, who we are, vision & mission, Pahinga Corner, latest initiatives, crisis help, FAQ
├── pages/
│   ├── about.html          Background, story, what we do, founder, vision & mission, core values
│   ├── programs.html       Programs & Initiatives (key programs, latest events, campaigns)
│   ├── get-involved.html   5 ways to get involved
│   └── contact.html        Facebook, email, location + contact form
├── assets/
│   ├── css/  style.css (theme + components) · responsive.css · animations.css
│   ├── js/   main.js (menu, Pahinga Corner) · contact.js (form → opens email app)
│   ├── images/             logo.svg + photo slots (see assets/images/README.txt)
│   └── icons/              favicon.ico, favicon-32.png, icon-192/512.png, apple-touch-icon.png
└── README.md
```

## Design system (from the founder's sample)
| Token | Color | Use |
|---|---|---|
| `--forest` | #064A2A | Header, hero, footer, dark sections |
| `--forest2` | #0A5F33 | Call-to-action and mission cards |
| `--green` | #0B6B36 | Headings, links |
| `--leaf` | #1FD47A | Accents, glow |
| `--mint` | #E8F5EC | Pills, stat cards, soft sections |

Font: **Inter** (Google Fonts). Change colors in the `:root` block of `assets/css/style.css`.

## Adding photos
Every photo slot shows a green placeholder until you drop an image with the right filename into `assets/images/`. The full filename list is in `assets/images/README.txt`. Replace `logo.svg` with the official logo.

## Before launch checklist
- [ ] Confirm the official email with the founder: this site uses `allaboutmentalph.2025@gmail.com` (from WEBSITE.docx); the Facebook page lists `allaboutmentalhealth2021@gmail.com`.
- [ ] Confirm the Core Values wording on About (derived from the founder's text) and the "6 areas of advocacy" stat.
- [ ] Verify crisis hotline numbers in `index.html` (#help).
- [ ] Add real photos (with consent) and the official logo.
- [ ] Replace the placeholder domain `https://allaboutmentalhealth.ph/` in every canonical / `og:url` and JSON-LD.
- [ ] Add `robots.txt` and `sitemap.xml` at the root; submit to Google Search Console.
- [ ] Get the organization's final approval on all copy.
