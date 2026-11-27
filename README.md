# Awesome UI Engineering & AI Design Stack

Panduan modular dan terkurasi untuk membangun antarmuka web modern yang **tajam secara visual**, **taktil saat disentuh**, **patuh standar aksesibilitas WCAG 2.2**, dan **siap untuk Mobile/PWA** — menggabungkan *Design Tokens*, *Tactile Motion*, *Interactive Vector Illustration*, serta ekosistem *AI Agent Skills & Plugins*.

Seluruh materi di repository ini bersifat **agnostik terhadap gaya visual** (*style-agnostic*): dapat diterapkan untuk antarmuka Minimalist, Editorial, Swiss Grid, Glassmorphism, maupun Neo-Brutalist.

---

## Peta Navigasi Dokumentasi

| Dokumen | Topik Utama |
| --- | --- |
| **[01. UI Packages & Libraries](docs/01-ui-packages-and-libraries.md)** | Katalog terkurasi library React/Next.js modern (styling, headless primitives, motion, ikon, tipografi) beserta link GitHub/NPM dan arsitektur ilustrasi SVG interaktif. |
| **[02. AI Agent Skills & Plugins](docs/02-ai-agent-skills-and-plugins.md)** | Daftar lengkap plugin & skill AI untuk UI/UX, *motion physics*, anatomi SVG isometrik, *anti-AI-slop*, serta audit aksesibilitas & Playwright. |
| **[03. Universal UI & PWA Checklist](docs/03-universal-ui-and-pwa-checklist.md)** | Standar kualitas produksi universal: kontras WCAG 2.2, ergonomika sentuh `44×44px`, isolasi hover mobile, `16px` anti-zoom iOS, dan disiplin animasi. |
| **[04. Reusable UI Prompts](docs/04-reusable-ui-prompts.md)** | 5 template prompt siap pakai untuk AI coding agent: merancang *design tokens*, *micro-interactions*, diagram SVG *Explode View*, *anti-slop polish*, dan audit PWA. |

---

## Ringkasan Cepat Tech Stack yang Direkomendasikan

| Lapisan | Pilihan Utama |
| --- | --- |
| **Framework** | Next.js (App Router) + React + TypeScript |
| **Styling & Tokens** | Tailwind CSS + `clsx` + `tailwind-merge` + `class-variance-authority` |
| **Headless UI** | Radix UI / Base UI / Shadcn UI |
| **Motion & Physics** | Framer Motion (`motion`) + `vaul` (drawer) + `sonner` (toast) |
| **Icons & Fonts** | `lucide-react` + `next/font/google` (`Geist`, `Inter`, `JetBrains Mono`) |
| **Interactive Diagrams** | Pure SVG (proyeksi isometrik / vektor) + Framer Motion `spring` |
| **Verification** | Playwright (E2E & audit viewport `375×812`) + Chrome DevTools (`a11y` & LCP) |

---

## Lisensi

Dirilis di bawah lisensi [MIT](LICENSE). Silakan bagikan, fork, dan adaptasi untuk kebutuhan proyek Anda.
