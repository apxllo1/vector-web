<div align="center">

<img src="assets/icon.png" alt="VECTOR logo" width="112">

# VECTOR

**A curated storefront for digital files, downloads and legitimate software keys.**

[![Stars](https://img.shields.io/github/stars/apxllo1/vector-web?style=for-the-badge&color=8b4c57)](https://github.com/apxllo1/vector-web/stargazers)
[![Last commit](https://img.shields.io/github/last-commit/apxllo1/vector-web?style=for-the-badge&color=432d34)](https://github.com/apxllo1/vector-web/commits/main)
[![Pages workflow](https://img.shields.io/github/actions/workflow/status/apxllo1/vector-web/pages.yml?branch=main&style=for-the-badge&label=pages%20deploy)](https://github.com/apxllo1/vector-web/actions/workflows/pages.yml)
![Version](https://img.shields.io/badge/version-0.2.0-e88b78?style=for-the-badge)
![Status](https://img.shields.io/badge/status-storefront%20foundation-f6f0e9?style=for-the-badge)

</div>

---

## Overview

VECTOR is a digital-goods storefront foundation. The website is designed to present downloadable files, creator resources and legitimate software activation products with clear descriptions and purchase information.

**Current state:** the storefront design and category structure are in place. The product catalog, payment provider and automated digital delivery have not yet been connected. No live products, prices or checkout are advertised.

## Storefront sections

| Section | Purpose |
| --- | --- |
| **Shop** | Featured catalog area and product cards |
| **Files & downloads** | Downloadable files, templates and resources |
| **Software keys** | Legitimate software activation products |
| **Creator resources** | Digital assets and useful tools |
| **How it works** | Product details, checkout and delivery expectations |
| **Brand assets** | Logo artwork and brand colour reference |

## Technology

- Semantic HTML
- Responsive CSS
- Vanilla JavaScript
- No build system or package installation required

## Live preview

When GitHub Pages is enabled and the Pages workflow succeeds, the storefront is published at:

https://apxllo1.github.io/vector-web/

Deployment is handled by `.github/workflows/pages.yml` on pushes to `main` and can also be started manually from the Actions tab.

## Run locally

```bash
git clone https://github.com/apxllo1/vector-web.git
cd vector-web
```

Open `index.html` in a browser.

## Project structure

```text
vector-web/
├── .github/workflows/pages.yml
├── assets/
│   └── icon.png
├── css/
│   ├── styles.css
│   └── assets.css
├── index.html
├── assets.html
├── VERSION
├── CHANGELOG.md
├── CONTRIBUTING.md
└── README.md
```

## Brand palette

| Ink | Wine | Rose | Coral | Cream | Muted |
| --- | --- | --- | --- | --- | --- |
| `#21191D` | `#432D34` | `#8B4C57` | `#E88B78` | `#F6F0E9` | `#BCAEB0` |

The supplied brand artwork is stored at `assets/icon.png`.

## Store functionality roadmap

- [x] Storefront landing page and category presentation
- [x] Responsive navigation and accessibility foundations
- [x] Brand assets page
- [ ] Add real product listings, descriptions and prices
- [ ] Connect a suitable payment/checkout provider
- [ ] Implement secure post-purchase file delivery
- [ ] Implement legitimate software-key fulfilment and support process
- [ ] Publish storefront and test end-to-end purchase flow

Do not collect payment or promise automated delivery until the relevant provider and fulfilment workflow have been configured and tested.

## Versioning

The project follows semantic versioning. Current version: `0.2.0` — storefront foundation.

See [CHANGELOG.md](CHANGELOG.md) for release history.

## Commit conventions

- `feat:` new functionality or pages
- `fix:` bug fixes
- `refactor:` internal code organization
- `style:` visual-only changes
- `docs:` documentation
- `chore:` maintenance and tooling
- `test:` tests and validation

---

<div align="center">

**VECTOR** · Digital goods, made simple.

</div>
