---
name: frontend-design
description: Project-specific frontend design rules for VECTOR's storefront. Use when changing its landing page, catalog, product listings, or supporting pages.
---

# VECTOR frontend design skill

## Product and brand
- VECTOR is a small digital-goods storefront for legitimate downloads, creator resources, and properly sourced software keys.
- Preserve the existing burgundy, coral, and warm-paper brand palette and the supplied logo at `assets/icon.png`.
- Keep the storefront honest: do not invent products, prices, reviews, trust badges, payment methods, support channels, or delivery guarantees.
- The catalog is intentionally empty until real listings are supplied. Do not disguise empty states as fake product cards.

## Visual direction
- Editorial, tactile, restrained; closer to a considered independent publisher or design shop than a generic SaaS landing page.
- Use a clear type hierarchy, generous but purposeful spacing, strong alignment, and real content.
- Limit the system to two primary type families plus a mono face for tiny utility labels.
- Use coral as a restrained accent, not as a competing palette.
- Prefer sections, lists, dividers, and strong image/typographic compositions over unnecessary cards.
- Avoid decorative gradients, floating badges, fake dashboards, glassmorphism, pill clusters, excessive uppercase labels, emoji iconography, and repeated rounded rectangles.
- Any image or illustration must communicate the brand or the actual product category; never use abstract decoration as a substitute for product imagery.

## Page structure
- First viewport: brand, one clear headline, one short supporting sentence, one primary action, and one purposeful visual.
- Keep the landing page to a small number of distinct sections. Each section has one job and one clear heading.
- Product listings must prioritize the actual item, its format, compatibility, what's included, price, and delivery information.
- Use plain, useful copy. Remove repeated marketing claims and placeholder filler.

## Implementation
- Keep the existing static HTML/CSS/vanilla JS stack unless a concrete requirement justifies a change.
- Use semantic HTML, visible focus states, keyboard-friendly navigation, descriptive labels, responsive layouts, and reduced-motion support.
- Make controls genuinely functional. Do not present inert filter/search controls.
- Use readable body text and maintain sufficient contrast.
- Check desktop and narrow mobile layouts after structural changes.
- Preserve the existing GitHub Pages workflow and relative asset paths.
