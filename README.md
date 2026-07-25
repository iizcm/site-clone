<!-- 
  .██╗ ██████╗  ██║  ██╔═══██╗██╔════╝  ██╔═══██╗██╔══██╗
  ██║  ██╔══██╗██████╗██║   ██║██║       ██║   ██║███████║
  ██║  ██║   ██║╔═══╝╚██╗ ██╔╝╚══██╗     ██║   ██║██╔══██║
  ██║  ╚██████╔╝██║    ╚████╔╝    ██║     ╚██████╔╝██║  ██║
  ╚═╝   ╚═════╝ ╚═╝     ╚═══╝     ╚═╝      ╚═════╝ ╚═╝  ╚═╝
  
  HERMES AGENT SKILL • Web Cloning Toolkit • Bilingual EN/ID
  
  MIT License • Community-Maintained • @iizcm/site-clone
-->

# 🌐 Site Clone

> **Replicate any public website into a faithful HTML/CSS replica.**  
> *Kloning website publik ke replika HTML/CSS yang setia.*

---

<div align="center">

```
 ╔══════════════════════════════════════════════════════════════╗
 ║                                                              ║
 ║  ██████╗ ██╗██████╗ ██╗      ██████╗  ██████╗ ██████╗ ██╗   ██╗  ║
 ║  ██╔══██╗██║██╔══██╗██║     ██╔════╝ ██╔═══██╗██╔══██╗██║   ██║  ║
 ║  ██████╔╝██║██████╔╝██║     ██║  ███╗██║   ██║██████╔╝██║   ██║  ║
 ║  ██╔═══╝ ██║██╔══██╗██║     ██║   ██║██║   ██║██╔══██╗██║   ██║  ║
 ║  ██║     ██║██║  ██║███████╗╚██████╔╝╚██████╔╝██║  ██║╚██████╔╝  ║
 ║  ╚═╝     ╚═╝╚═╝  ╚═╝╚══════╝ ╚═════╝  ╚═════╝ ╚═╝  ╚═╝ ╚═════╝   ║
 ║                                                              ║
 ╚══════════════════════════════════════════════════════════════╝
```

[![License: MIT](https://img.shields.io/badge/License-MIT-blue.svg)](LICENSE)
[![Bilingual](https://img.shields.io/badge/lang-EN%20%7C%20ID-green)](#)
[![Hermes Agent](https://img.shields.io/badge/Hermes-Agent-skill-orange)](#)
[![Playwright](https://img.shields.io/badge/browser-Playwright-purple)](#)

</div>

---

## What is it?

Site Clone lets you reproduce any public website as an HTML file with matching structure, layout, and styles. It works by loading the target page in a headless browser (**Playwright**), extracting the DOM tree, capturing computed CSS rules and external assets, then assembling a self-contained HTML copy.

**⚠️ Important:** This skill is for cloning sites **you own or have permission to replicate**. Do not use for phishing, scams, or unauthorized replication of copyrighted material.

---

## How It Works

```
┌─────────────────┐
│   Target URL     │  input: https://example.com
└──────┬──────────┘
       │
       ▼
┌─────────────────┐
│ Headless Browser │  Playwright (Chromium)
│   Scraping       │  waitUntil: networkidle + scroll
└──────┬──────────┘
       │
       ├─▶ Extract DOM tree
       ├── Extract computed CSS rules
       ├─── Download images/fonts/assets
       │
       ▼
┌─────────────────┐
│   Output Files   │  index.html + assets/ folder
└─────────────────┘
```

**Demo Preview:**

![Demo Preview](assets/demo-preview.png)

---

## 🇬🇧 English

### Quick Start

#### 1. Install dependencies

```bash
npm install playwright-core
```

#### 2. Run the clone

```bash
node scrape_clone.js https://example.com --output ./cloned-site
```

Or trigger from Hermes Agent chat by saying:

> *"Copy website https://example.com"*
> *"Buat replika https://example.com"*

#### 3. Inspect the output

```bash
cd cloned-site
ls -la
# ├── index.html          — full page with inline styles
# └── assets/             — downloaded images, fonts, CSS
open index.html           # Open in your browser
```

### Customization After Cloning

The generated HTML uses relative paths, so editing is straightforward:

| What to change | Where to edit |
|----------------|---------------|
| Text content | Directly in `index.html` |
| Images | Replace files in `assets/images/` |
| Colors & fonts | Modify `<style>` section at top of `index.html` |
| Layout sections | Add/remove `<section>` blocks in HTML |

### Troubleshooting

| Problem | Solution |
|---------|----------|
| Blank/white page | Enable `waitUntil: "networkidle"` and scroll to load lazy content |
| Missing images | Images are often loaded dynamically — download manually after inspection |
| No CSS applied | Some sites use CSS-in-JS — extract rules via DevTools → Network tab |
| Login required | Only clone **public pages** — skip auth-required sites |
| Rate limited | Use `--delay 2000` to add delays between requests |

### Ethical Usage Checklist

Before cloning any site, confirm:

- [ ] ✅ I own this website or have written permission
- [ ] ✅ I am NOT using this for phishing or fraud
- [ ] ✅ I respect copyright and trademark laws
- [ ] ✅ The content is publicly accessible (no login required)

If any checkbox cannot be checked → **do not proceed.**

---

## 🇮🇩 Bahasa Indonesia

### Memulai Cepat

#### 1. Instal dependencies

```bash
npm install playwright-core
```

#### 2. Jalankan cloning

```bash
node scrape_clone.js https://contohwebsite.com --output ./klona-web
```

Atau trigger dari chat Hermes Agent dengan berkata:

> *"Salin website https://contohwebsite.com"*
> *"Buat replika https://contohwebsite.com"*

#### 3. Periksa hasil

```bash
cd klona-web
ls -la
# ├── index.html          — halaman lengkap dengan inline styles
# └── assets/             — gambar, font, CSS yang didownload
open index.html           # Buka di browser
```

### Kustomisasi Setelah Cloning

HTML yang dihasilkan menggunakan path relatif, sehingga pengeditan mudah:

| Yang diubah | Mana yang diedit |
|-------------|-----------------|
| Konten teks | Langsung di `index.html` |
| Gambar | Ganti file di `assets/images/` |
| Warna & font | Modifikasi bagian `<style>` di atas `index.html` |
| Section layout | Tambah/hapus blok `<section>` di HTML |

### Troubleshooting

| Masalah | Solusi |
|---------|--------|
| Halaman putih/kosong | Aktifkan `waitUntil: "networkidle"` dan scroll untuk memuat konten lazy |
| Gambar hilang | Gambar sering dimuat secara dinamis — download manual setelah inspeksi |
| CSS tidak diterapkan | Beberapa situs menggunakan CSS-in-JS — ekstrak aturan lewat DevTools → tab Network |
| Perlu login | Hanya kloning **halaman publik** — lewati situs yang butuh autentikasi |
| Terbatas rate | Gunakan `--delay 2000` untuk menambah jeda antar request |

### Checklist Penggunaan Etis

Sebelum cloning website apa pun, konfirmasi:

- [ ] ✅ Saya pemilik website ini atau punya izin tertulis
- [ ] ✅ Saya TIDAK menggunakannya untuk phising atau penipuan
- [ ] ✅ Saya menghormati hukum hak cipta dan merek dagang
- [ ] ✅ Konten dapat diakses publik (tidak perlu login)

Jika ada kotak centang yang tidak bisa dicentang → **jangan lanjutkan.**

---

## Installation for Hermes Agent

To use this skill in Hermes Agent:

```bash
# 1. Clone this repository
git clone https://github.com/iizcm/site-clone.git
cd site-clone

# 2. Copy skill definition
mkdir -p ~/.hermes/skills/web3/site-clone
cp SKILL.md ~/.hermes/skills/web3/site-clone/SKILL.md
cp scripts/*.js ~/.hermes/skills/web3/site-clone/scripts/

# 3. Restart Hermes Agent
hermes gateway restart

# 4. Now say: "copy website https://example.com"
```

---

## Credits

Built as part of the **Hermes Agent Skills Community Collection** — helping everyone build better AI agents together.

**Author:** Community-maintained  
**License:** MIT © 2024  
**Repository:** [github.com/iizcm/site-clone](https://github.com/iizcm/site-clone)

---

<div align="center">

<small>Made with 🖱️ Playwright & ❤️ Community</small>

</div>
