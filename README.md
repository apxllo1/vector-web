<div align="center">

<img src="assets/icon.png" alt="VECTOR logo" width="112">

# VECTOR

**A considered storefront for useful digital goods.**

[![Stars](https://img.shields.io/github/stars/apxllo1/vector-web?style=for-the-badge&color=8b4c57)](https://github.com/apxllo1/vector-web/stargazers)
[![Last commit](https://img.shields.io/github/last-commit/apxllo1/vector-web?style=for-the-badge&color=432d34)](https://github.com/apxllo1/vector-web/commits/main)
[![Pages workflow](https://img.shields.io/github/actions/workflow/status/apxllo1/vector-web/pages.yml?branch=main&style=for-the-badge&label=pages%20deploy)](https://github.com/apxllo1/vector-web/actions/workflows/pages.yml)

[Live preview](https://apxllo1.github.io/vector-web/) · [Source code](https://github.com/apxllo1/vector-web)

</div>

---

## About

VECTOR is an independent digital-goods storefront concept for useful downloads, creator resources and legitimate software products. The design puts clear product information, compatibility and transparent delivery expectations first.

**Current status:** the public site is a visual storefront preview. There are no live product listings, prices, payment processing, customer accounts or automated digital delivery. The site does not accept purchases.

## Experience

- Editorial storefront design using the existing VECTOR identity
- Responsive desktop and mobile navigation
- Category previews and a clear catalog empty state
- Expandable FAQ answers
- Copy-store-link interaction
- Subtle scroll reveal with reduced-motion support
- Dedicated brand assets page

## Technology

- Semantic HTML
- Responsive CSS
- Vanilla JavaScript
- GitHub Pages deployment
- No build system or package installation required

## Preview

https://apxllo1.github.io/vector-web/

GitHub Pages deploys from the `main` branch through `.github/workflows/pages.yml`.

## Run locally

```bash
git clone https://github.com/apxllo1/vector-web.git
cd vector-web
```

Open `index.html` in a browser.

## Project structure

```text
vector-web/
├── .agents/skills/frontend-design/SKILL.md
├── .github/workflows/pages.yml
├── assets/
│   └── icon.png
├── css/
│   ├── styles.css
│   └── assets.css
├── js/
│   └── site.js
├── index.html
├── assets.html
├── VERSION
├── CHANGELOG.md
└── CONTRIBUTING.md
```

## Brand

The supplied artwork lives at `assets/icon.png`. The storefront uses warm paper, burgundy and coral with DM Sans, DM Serif Display and DM Mono.

## Roadmap

- [x] Storefront design and responsive layout
- [x] Brand assets page
- [x] Mobile navigation and FAQ interactions
- [x] Accessibility and reduced-motion foundations
- [ ] Publish real product listings, details and prices
- [ ] Choose and configure a suitable payment provider
- [ ] Build and test secure digital delivery
- [ ] Complete an end-to-end purchase test before accepting orders

Do not collect payment or promise fulfilment until the payment and delivery systems are configured and tested.

## Contributing

Use the project design guidance in `.agents/skills/frontend-design/SKILL.md` when making visual changes. Keep the interface honest: never add fictional products, reviews, prices, payment badges or delivery claims.

---

<div align="center">

**VECTOR®** · Good digital goods, thoughtfully selected.

</div>
