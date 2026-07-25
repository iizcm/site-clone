---
name: site-clone-skill
description: "Clone any public website into a faithful HTML/CSS replica using browser scraping, CSS extraction, and visual analysis. Triggered by 'copy website X', 'buat clone X', 'replika website'."
tags: [web-cloning, html, css]
version: 1.0.0
---

# Site Clone - Skill

Replicate any public website into an HTML/CSS copy. Uses headless browser (Playwright) to capture DOM, extract CSS rules, and download assets.

## Usage

```bash
node scrape_clone.js <URL> --output <DIR>
```

## Output

- `index.html` — full cloned page with inline styles
- `assets/` — downloaded images, fonts, CSS files

## Example

```bash
cd /tmp
node scrape_clone.js https://example.com --output ./cloned-site
cd cloned-site
open index.html
```

## Ethical Note

Only clone sites you own or have permission to replicate. Do not use for phishing, scams, or unauthorized copyright violations.

## Installation

See `README.md` for full bilingual instructions.
