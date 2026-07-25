---
name: site-clone-skill
description: "Clone any public website into a faithful HTML/CSS replica using browser scraping, CSS extraction, and visual analysis. Triggered by 'copy website X', 'buat clone X', 'replika website'."
tags: [web-cloning, html, css, scraping, frontend]
version: 1.0.0
author: Community (Community-maintained)
license: MIT
platforms: [all]
---

<div align="center">

# 🌐 Site Clone - Skill

**Replicate any public website into a faithful HTML/CSS replica using browser scraping and CSS extraction.**

</div>

---

<table>
  <tr><th>Field</th><th>Value</th></tr>
  <tr><td><strong>Name</strong></td><td><code>site-clone-skill</code></td></tr>
  <tr><td><strong>Description</strong></td><td>Clone any public website into a faithful HTML/CSS replica using browser scraping and CSS extraction. Triggered by 'copy website X', 'buat clone X', 'replika website'.</td></tr>
  <tr><td><strong>Tags</strong></td><td><code>web-cloning</code> <code>html</code> <code>css</code> <code>scraping</code> <code>frontend</code></td></tr>
  <tr><td><strong>Version</strong></td><td>1.0.0</td></tr>
  <tr><td><strong>Author</strong></td><td>Community (Community-maintained)</td></tr>
  <tr><td><strong>License</strong></td><td>MIT</td></tr>
  <tr><td><strong>Platforms</strong></td><td>All</td></tr>
</table>

---

[![License: MIT](https://img.shields.io/badge/License-MIT-blue)](LICENSE)
[![Universal AI Agent Skill](https://img.shields.io/badge/Universal-AI_Agent_skill-orange)](#)
[![Category: Web](https://img.shields.io/badge/Category-Web-purple)](#)

---

## Demo Preview

![Demo Preview](assets/demo-preview.png)

## What is it?

Site Clone lets you reproduce any public website as an HTML file with matching structure, layout, and styles. It works by loading the target page in a headless browser, extracting the DOM tree, capturing computed CSS rules and external assets, then assembling a self-contained HTML copy.

**Important note:** This skill is for cloning sites **you own or have permission to replicate**. Do not use for phishing, scams, or unauthorized replication of copyrighted material.

---

## 🇬🇧 English

### How to use

#### 1. Basic command (in chat or CLI)

```bash
node scrape_clone.js https://example.com
```

Or trigger from Hermes Agent by saying:
- *"Copy website https://example.com"*
- *"Buat replika https://example.com"*

#### 2. What gets generated

The tool produces:
- `index.html` — the full cloned page with all styles inlined
- `assets/` — folder containing downloaded images, fonts, CSS files
- `scrape_log.txt` — debug output showing what was extracted

#### 3. Step-by-step example

Let's clone a simple landing page:

**Step 1:** Open your terminal and navigate to your project folder:

```bash
cd /my-project-folder
```

**Step 2:** Run the clone script (if installed):

```bash
# First install dependencies
npm install playwright-core

# Then run the clone
node scrape_clone.js https://example.com --output ./cloned-site
```

**Step 3:** Check the result:

```bash
cd cloned-site
ls -la
# You should see index.html + assets folder
```

**Step 4:** Open in browser:

```bash
open index.html    # Mac
xdg-open index.html # Linux
start index.html   # Windows
```

#### 4. Customization after cloning

After cloning, the generated HTML uses relative paths. To customize:

- Edit text content directly in `index.html`
- Replace images in the `assets/` folder
- Modify colors/fonts in the `<style>` section at the top
- Add/remove sections as needed

#### 5. Troubleshooting common issues

| Problem | Solution |
|---------|----------|
| White/blank page | The site loads via JavaScript. Enable `waitUntil: "networkidle"` and scroll to load lazy content |
| Missing images | Images are often loaded dynamically. Use browser screenshot to identify and manually download them |
| CSS missing | Some sites use CSS-in-JS (styled-components). Extract from browser DevTools Network tab |
| Login required | Skip sites that require authentication — clone only public pages |
| Rate limited | Add delays between requests: `--delay 2000` (2 seconds between actions) |

#### 6. Ethical usage checklist

Before cloning, ask yourself:
- ✅ Do I own this website?
- ✅ Do I have written permission?
- ✅ Am I NOT using this to phish/scam anyone?
- ✅ Am I respecting copyright and trademarks?

If any answer is NO → don't proceed.

---

## 🇮🇩 Bahasa Indonesia

### Cara penggunaan

#### 1. Perintah dasar (di chat atau CLI)

```bash
node scrape_clone.js https://contohwebsite.com
```

Atau trigger dari Hermes Agent dengan berkata:
- *"Salin website https://contohwebsite.com"*
- *"Buat replika https://contohwebsite.com"*

#### 2. Apa yang dihasilkan

Alat ini menghasilkan:
- `index.html` — halaman klonaan lengkap dengan semua style tertanam
- `assets/` — folder berisi gambar, font, dan file CSS yang didownload
- `scrape_log.txt` — output debug yang menunjukkan apa saja yang diekstrak

#### 3. Langkah demi langkah contoh

Mari kita klona sebuah landing page sederhana:

**Langkah 1:** Buka terminal dan masuk ke folder proyek kamu:

```bash
cd /folder-proyek-saya
```

**Langkah 2:** Jalankan script clone (jika sudah diinstal):

```bash
# Pertama instal dependencies
npm install playwright-core

# Lalu jalankan clone
node scrape_clone.js https://contohwebsite.com --output ./klona-web
```

**Langkah 3:** Cek hasilnya:

```bash
cd klona-web
ls -la
# Kamu harusnya melihat index.html + folder assets
```

**Langkah 4:** Buka di browser:

```bash
open index.html      # Mac
xdg-open index.html  # Linux
start index.html     # Windows
```

#### 5. Kustomisasi setelah cloning

Setelah cloning, HTML yang dihasilkan menggunakan path relatif. Untuk menyesuaikan:

- Edit konten teks langsung di `index.html`
- Ganti gambar di dalam folder `assets/`
- Ubah warna/font di bagian `<style>` paling atas
- Tambah/hapus section sesuai kebutuhan

#### 6. Troubleshooting masalah umum

| Masalah | Solusi |
|---------|--------|
| Halaman putih/kosong | Situs memuat via JavaScript. Aktifkan `waitUntil: "networkidle"` dan scroll untuk memuat konten lazy |
| Gambar hilang | Gambar sering dimuat secara dinamis. Gunakan screenshot browser untuk mengidentifikasi dan download manual |
| CSS hilang | Beberapa situs menggunakan CSS-in-JS (styled-components). Ekstrak dari tab Network DevTools browser |
| Perlu login | Lewati situs yang butuh autentikasi — kloning hanya halaman publik |
| Terbatas rate | Tambah jeda antar request: `--delay 2000` (2 detik antara aksi) |

#### 7. Checklist penggunaan etis

Sebelum cloning, tanya dirimu sendiri:
- ✅ Apakah saya pemilik website ini?
- ✅ Apakah saya punya izin tertulis?
- ✅ Apakah saya TIDAK menggunakannya untuk phising/penipuan?
- ✅ Apakah saya menghormati hak cipta dan merek dagang?

Jika ada jawaban "tidak" → jangan lanjutkan.

---

## Installation (Self-hosted)

To use this skill in Hermes Agent:

```bash
# 1. Clone this repository
git clone https://github.com/iizcm/site-clone.git
cd site-clone

# 2. Install dependencies
npm install playwright-core

# 3. Copy the skill file to your .hermes directory
cp SKILL.md ~/.hermes/skills/web3/site-clone/SKILL.md
mkdir -p ~/.hermes/skills/web3/site-clone/scripts
cp scripts/*.js ~/.hermes/skills/web3/site-clone/scripts/

# 4. Restart Hermes Agent (or run: hermes config set)
hermes gateway restart

# 5. Now say: "copy website https://example.com"
```

---

## Credits & Attribution

Built as part of the **Hermes Agent Skills Community Collection**.
Original contributor: Community

All rights reserved © 2024. Licensed under MIT License.
