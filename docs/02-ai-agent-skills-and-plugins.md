# 02 · AI Agent Skills & Plugins for UI/UX Engineering

Daftar plugin dan skill AI yang dapat digunakan oleh *coding agent* untuk merancang, mengaudit, memoles animasi, hingga memverifikasi aksesibilitas antarmuka web.

> **Catatan Sumber:** Tautan GitHub hanya dicantumkan untuk plugin yang memiliki repository publik terverifikasi pada metadata resminya. Skill yang berdiri sebagai modul instruksi lokal dicantumkan beserta fungsi dan skenario penggunaannya.

---

## 1. UI/UX & Design Systems

| Skill / Plugin | Sumber | Fungsi & Kapan Digunakan |
| --- | --- | --- |
| `ui-ux-pro-max` | Agent Skill | Referensi komprehensif gaya visual, palet warna, pasangan tipografi, chart, dan pedoman UX lintas stack web/mobile sebelum mulai membangun UI baru. |
| `frontend-design` | Agent Skill | Panduan menyusun arah estetika yang disengaja (*intentional design*) agar antarmuka tidak terlihat seperti template standar. |
| `impeccable` (`adapt`) | Agent Skill | Audit desain menyeluruh untuk web/dashboard/mobile, termasuk adaptasi dari layar desktop ke perangkat sentuh dan pembuatan dokumen `DESIGN.md`. |
| `better-interface` | Agent Skill | Evaluasi antarmuka secara holistik (aksesibilitas, layout, copywriting, tipografi, warna, polish, dan motion) dalam satu laporan terurut prioritas. |
| `interface-review` | Agent Skill | Meninjau *diff* atau *pull request* agar perubahan baru tidak menimbulkan regresi UI/aksesibilitas. |
| `better-ui` | Agent Skill | Memoles detail permukaan komponen: *border-radius*, *optical alignment*, bayangan, dan state ikon. |
| `better-layout` | Agent Skill | Mengatur pengelompokan, struktur grid responsif, urutan baca, dan pencegahan *overflow* saat layar dipersempit. |
| `better-colors` | Agent Skill | Menyusun palet semantik dan menguji rasio kontras warna teks/latar belakang. |
| `better-typography` | Agent Skill | Mengatur skala tipe, *line-height*, *tracking*, pemotongan teks (*truncation*), dan keterbacaan angka/kode. |
| `theme-factory` | Agent Skill | Menyiapkan atau menerapkan tema warna & tipografi secara cepat untuk dokumen, slide, dan halaman web. |

---

## 2. Motion & Physics Engineering

| Skill | Sumber | Fungsi & Kapan Digunakan |
| --- | --- | --- |
| `emil-design-eng` | Agent Skill | Prinsip *design engineering* untuk *micro-interactions*: kurva *ease-out* yang cepat (`cubic-bezier(0.23, 1, 0.32, 1)`), timing tooltip/popover, dan *press feedback* yang terasa fisik. |
| `improve-animations` | Agent Skill | Mengaudit seluruh kode animasi di codebase untuk menemukan komponen yang belum memakai `AnimatePresence`, melanggar `prefers-reduced-motion`, atau memicu *layout thrashing*. |
| `better-motion` | Agent Skill | Menentukan bagian mana yang layak dianimasikan beserta nilai durasi, *easing*, skala, dan jarak transisi yang tepat. |
| `apple-design` | Agent Skill | Prinsip gerakan berbasis fisika, transisi yang dapat diinterupsi (*interruptible springs*), konsistensi spasial, dan *restraint* (tidak berlebihan). |

---

## 3. Technical Vector & Isometric Anatomy

| Skill | Sumber | Fungsi & Kapan Digunakan |
| --- | --- | --- |
| `anatomy` | Agent Skill | Merancang ilustrasi teknis SVG isometrik yang merepresentasikan konsep perangkat lunak sebagai objek fisik nyata (konsol, rak arsip, *test rig*, dll.) lengkap dengan shading multi-nada, *painter's order*, *leader lines*, telemetri langsung, dan mode *Explode View*. |

---

## 4. Anti-AI-Slop & Code Hygiene

| Plugin / Skill | Sumber | Fungsi & Kapan Digunakan |
| --- | --- | --- |
| `antislop` (`antislop-ui`, `antislop-copywriting`, `antislop-layoutmobile`, `antislop-code`) | [github.com/miqdadbadjuber/anti-slop](https://github.com/miqdadbadjuber/anti-slop) · [antislop.ai.id](https://antislop.ai.id) | Menghilangkan pola khas hasil generate AI yang generik: gradien/glassmorphism berlebihan, copywriting kaku, layout mobile yang patah, serta komentar banner/narasi berlebihan di kode. |

---

## 5. Accessibility, Performance & Browser Testing

| Plugin / Skill | Sumber | Fungsi & Kapan Digunakan |
| --- | --- | --- |
| `better-accessibility` | Agent Skill | Mengaudit navigasi keyboard, *focus trap* modal, ARIA attributes, label form, dan kepatuhan zoom/motion terhadap **WCAG 2.2**. |
| `chrome-devtools-plugin` (`a11y-debugging`, `debug-optimize-lcp`) | [github.com/ChromeDevTools/chrome-devtools-mcp](https://github.com/ChromeDevTools/chrome-devtools-mcp) | Debugging aksesibilitas (kontras, ARIA, tap target) serta optimasi *Largest Contentful Paint (LCP)* dan *Core Web Vitals* via Chrome DevTools MCP. |
| `webapp-testing` | Agent Skill (Playwright) | Menjalankan skrip E2E headless browser untuk menguji alur auth, menangkap *console error*, mengambil screenshot visual, dan mengukur overflow serta ukuran elemen di viewport mobile. |

---

## 6. React, Next.js & Deployment Optimization

| Skill Pack | Sumber | Fungsi & Kapan Digunakan |
| --- | --- | --- |
| `vercel-labs/agent-skills` (`react-best-practices`, `composition-patterns`, `web-design-guidelines`, `react-view-transitions`, `vercel-optimize`, `deploy-to-vercel`, dll.) | [github.com/vercel-labs/agent-skills](https://github.com/vercel-labs/agent-skills) | Koleksi skill resmi Vercel untuk optimasi performa Next.js App Router (Server/Client split, bundle size, waterfall elimination), pola komposisi React yang skalabel, audit web design guidelines, dan optimasi deployment Vercel. |
