<div align="center">

<img src="assets/icon.png" alt="VECTOR logo" width="112">

# VECTOR

**A considered digital presence for a company built around ideas.**

[![Stars](https://img.shields.io/github/stars/apxllo1/vector-web?style=for-the-badge&color=8b4c57)](https://github.com/apxllo1/vector-web/stargazers)
[![Last commit](https://img.shields.io/github/last-commit/apxllo1/vector-web?style=for-the-badge&color=432d34)](https://github.com/apxllo1/vector-web/commits/main)
[![Pages workflow](https://img.shields.io/github/actions/workflow/status/apxllo1/vector-web/pages.yml?branch=main&style=for-the-badge&label=pages%20deploy)](https://github.com/apxllo1/vector-web/actions/workflows/pages.yml)
![Version](https://img.shields.io/badge/version-0.1.0-e88b78?style=for-the-badge)
![Status](https://img.shields.io/badge/status-in%20development-f6f0e9?style=for-the-badge)

</div>

---

## Project overview

VECTOR is a responsive, static company website with a dedicated brand-assets page. The project uses semantic HTML and a shared CSS layer to keep the experience lightweight, easy to maintain, and straightforward to host.

| Project | Details |
| --- | --- |
| **Current version** | `0.1.0` — initial foundation |
| **Status** | In development |
| **Stack** | HTML · CSS · Vanilla JavaScript |
| **Build system** | None required |
| **Default branch** | `main` |
| **Hosting** | GitHub Pages workflow prepared; publishing not enabled yet |

## What's inside

| Area | Description |
| --- | --- |
| **Company landing page** | Main introduction, capabilities, approach, and contact section |
| **Brand assets** | Logo preview, downloadable PNG, and colour references |
| **Shared styles** | Central stylesheet for consistent layout and visual design |
| **Automated deployment** | GitHub Actions workflow prepared for GitHub Pages |

## Preview locally

No package installation or build command is needed.

1. Clone the repository.
2. Open `index.html` in a browser.
3. Use the navigation to visit the brand-assets page.

```bash
git clone https://github.com/apxllo1/vector-web.git
cd vector-web
```

## Repository layout

```text
vector-web/
├── .github/
│   └── workflows/
│       └── pages.yml      # GitHub Pages deployment
├── assets/
│   └── icon.png           # VECTOR brand artwork
├── css/
│   └── styles.css         # Shared styles
├── index.html             # Main website
├── assets.html            # Brand assets page
├── VERSION                # Current project version
├── CHANGELOG.md           # Release history
├── CONTRIBUTING.md        # Contribution and commit guide
└── README.md
```

## Brand system

| Token | Value |
| --- | --- |
| Ink | `#21191D` |
| Wine | `#432D34` |
| Rose | `#8B4C57` |
| Coral | `#E88B78` |
| Cream | `#F6F0E9` |
| Muted | `#BCAEB0` |

The supplied VECTOR artwork is stored at `assets/icon.png` and is used as the site icon and brand mark.

## Versioning

The project follows semantic versioning:

- **MAJOR** — incompatible changes to the website or project structure.
- **MINOR** — new backward-compatible pages or functionality.
- **PATCH** — backward-compatible fixes and refinements.

The current `0.1.0` version marks the initial website foundation. It is a project version, not a claim of a published package release.

See [CHANGELOG.md](CHANGELOG.md) for the release history.

## Deployment

A GitHub Actions workflow is included at `.github/workflows/pages.yml`. Once GitHub Pages is enabled for this repository and its source is set to **GitHub Actions**, pushes to `main` can publish the static site automatically.

**Current hosting note:** this repository is private. GitHub Pages on GitHub Free requires a public repository; alternatively, private-repository Pages hosting requires an eligible paid plan. The repository visibility has not been changed.

## Commit convention

Commits use [Conventional Commits](https://www.conventionalcommits.org/):

| Prefix | Use |
| --- | --- |
| `feat:` | New feature or page |
| `fix:` | Bug fix |
| `refactor:` | Code organization without behavior changes |
| `style:` | Visual-only changes |
| `docs:` | Documentation |
| `chore:` | Maintenance and tooling |
| `test:` | Tests and validation |

Examples: `feat: add brand assets page`, `fix: improve mobile navigation`, `docs: update deployment guide`.

## Inspiration & documentation

The repository presentation takes cues from large, well-maintained open-source projects:

- [sindresorhus/awesome](https://github.com/sindresorhus/awesome) — concise orientation and scannable sections. **547k+ stars** when checked.
- [freeCodeCamp/freeCodeCamp](https://github.com/freeCodeCamp/freeCodeCamp) — clear project context and contributor-facing documentation. **459k+ stars** when checked.
- [codecrafters-io/build-your-own-x](https://github.com/codecrafters-io/build-your-own-x) — a focused project statement and direct navigation. **567k+ stars** when checked.

Star counts change over time. These are inspiration references, not affiliations or endorsements.

---

<div align="center">

**VECTOR** · Built with intent.

</div>
