<div align="center">
  <img src="./docs/assets/hero-banner.svg" alt="Awesome UI Engineering & AI Design Stack" width="100%" />
  <br /><br />
  <a href="https://nextjs.org/"><img src="https://img.shields.io/badge/Next.js-15%2B-000000?style=flat-square&logo=nextdotjs" alt="Next.js 15+" /></a>
  <a href="https://tailwindcss.com/"><img src="https://img.shields.io/badge/Tailwind_CSS-v4-38bdf8?style=flat-square&logo=tailwindcss&logoColor=white" alt="Tailwind CSS" /></a>
  <a href="https://motion.dev/"><img src="https://img.shields.io/badge/Framer_Motion-Spring_Physics-c4b5fd?style=flat-square" alt="Framer Motion" /></a>
  <a href="https://www.w3.org/TR/WCAG22/"><img src="https://img.shields.io/badge/WCAG_2.2-AA_Ready-86efac?style=flat-square" alt="WCAG 2.2 AA" /></a>
  <a href="docs/02-ai-agent-skills-and-plugins.md"><img src="https://img.shields.io/badge/AI_Agent-Design_Skills-facc15?style=flat-square" alt="AI Agent Skills" /></a>
  <a href="#peta-navigasi-dokumentasi--starter-templates"><img src="https://img.shields.io/badge/PRs-Welcome-60a5fa?style=flat-square" alt="PRs Welcome" /></a>
  <a href="LICENSE"><img src="https://img.shields.io/badge/License-MIT-f5f0e8?style=flat-square" alt="License: MIT" /></a>
  <br /><br />
  <p>
    <a href="#core-philosophy">Core Philosophy</a> ·
    <a href="#visual-architecture-stack">Architecture</a> ·
    <a href="#ai-assisted-ui-workflow">Workflow</a> ·
    <a href="#interactive-quick-copy-snippets">Quick Snippets</a> ·
    <a href="#peta-navigasi-dokumentasi--starter-templates">Docs &amp; Templates</a>
  </p>
</div>

Panduan modular dan *style-agnostic* untuk membangun antarmuka web modern yang **tajam secara visual**, **taktil saat disentuh**, **patuh standar WCAG 2.2**, dan **siap di-install sebagai Mobile PWA** — dapat diterapkan pada gaya Minimalist, Editorial, Swiss Grid, Glassmorphism, maupun Neo-Brutalist.

---

## Core Philosophy

| 1. Craft & Tactile Feel | 2. Universal Accessibility & Mobile Ergonomics | 3. AI-Assisted Precision |
| :--- | :--- | :--- |
| Mengutamakan *design tokens* yang konsisten, kurva *ease-out* responsif (`120ms–200ms`), dan ilustrasi vektor SVG yang terasa seperti objek fisik nyata. | Target sentuh `>= 44px`, input mobile `>= 16px` (anti auto-zoom iOS), isolasi `:hover` non-sentuh, dan dukungan penuh `prefers-reduced-motion`. | Memakai katalog *AI Design Skills* yang terkurasi agar *coding agent* tidak menghasilkan UI generik (*AI slop*), lengkap dengan audit Playwright `375×812`. |

---

## Visual Architecture Stack

![5-Layer UI Engineering Stack Architecture](docs/assets/ui-stack-architecture.svg)

1. **`[01] Design Tokens & Typography`:** Variabel CSS semantik, rasio kontras WCAG 2.2 (`>= 4.5:1`), serta pemisahan font *Display*, *Body Sans*, dan *Tabular Monospace*.
2. **`[02] Headless Primitives & Styling`:** Tailwind CSS dipadukan dengan Radix UI / Base UI / shadcn/ui, `clsx`, `tailwind-merge`, dan `CVA` untuk varian komponen type-safe.
3. **`[03] Tactile Motion & Physics`:** Framer Motion (`AnimatePresence` + `spring`), `vaul`, dan `sonner` dengan `<MotionConfig reducedMotion="user">`.
4. **`[04] Interactive SVG Anatomy`:** Diagram teknis isometrik 30° berbasis pure SVG + Framer Motion (`60fps`, zero WebGL bloat, mendukung mode *Explode View*).
5. **`[05] WCAG 2.2 & Mobile/PWA Audit`:** Verifikasi otomatis via Playwright di viewport `375×812` dan Chrome DevTools (`a11y` & Core Web Vitals).

---

## AI-Assisted UI Workflow

```mermaid
flowchart LR
  A["1. Wireframe & Tokens"] --> B["2. Component & Motion"]
  B --> C["3. Vector Anatomy (SVG)"]
  C --> D["4. Anti-Slop Polish"]
  D --> E["5. WCAG & Mobile Audit (375px)"]
  E --> F["6. Production PWA"]
```

---

## Interactive Quick-Copy Snippets

> [!IMPORTANT]
> **Aturan Emas Mobile & PWA:**
> - Gunakan font input minimal **`16px`** di mobile (`text-base sm:text-xs`) agar Safari iOS tidak melakukan *auto-zoom*.
> - Pastikan tombol aksi punya tinggi sentuh minimal **`44px`** di layar sentuh (`min-h-[44px] sm:min-h-[36px]`).
> - Isolasi efek `:hover` di dalam `@media (hover: hover) and (pointer: fine)` agar tidak terjadi *sticky hover* di HP.
> - Selalu hormati `prefers-reduced-motion` lewat CSS maupun `<MotionConfig reducedMotion="user">`.

<details>
<summary><b>CSS: Tactile Physics &amp; Mobile Touch Guard</b> (klik untuk melihat &amp; copy)</summary>

```css
:root {
  --ease-out: cubic-bezier(0.23, 1, 0.32, 1);
  --dur-press: 120ms;
}

.ui-tactile-btn {
  min-height: 44px;
  -webkit-tap-highlight-color: transparent;
  transition: transform var(--dur-press) var(--ease-out);
}

.ui-tactile-btn:active:not(:disabled) {
  transform: translateY(2px) scale(0.985);
}

@media (hover: hover) and (pointer: fine) {
  .ui-tactile-btn:hover:not(:disabled) {
    transform: translateY(-1px);
  }
}

@media (prefers-reduced-motion: reduce) {
  *, *::before, *::after {
    animation-duration: 0.01ms !important;
    transition-duration: 0.01ms !important;
  }
}
```

</details>

<details>
<summary><b>React / Framer Motion: Spring &amp; Modal Transition Preset</b> (klik untuk melihat &amp; copy)</summary>

```tsx
export const TACTILE_EASE = [0.23, 1, 0.32, 1] as const;

export const MODAL_MOTION = {
  initial: { opacity: 0, scale: 0.98 },
  animate: { opacity: 1, scale: 1 },
  exit: { opacity: 0, scale: 0.98 },
  transition: { duration: 0.2, ease: TACTILE_EASE },
};

export const ANATOMY_SPRING = {
  type: "spring" as const,
  stiffness: 280,
  damping: 24,
};
```

</details>

---

## Peta Navigasi Dokumentasi & Starter Templates

| File | Deskripsi |
| --- | --- |
| **[docs/01-ui-packages-and-libraries.md](docs/01-ui-packages-and-libraries.md)** | Katalog terkurasi library React/Next.js modern beserta link GitHub/NPM dan arsitektur SVG + Framer Motion. |
| **[docs/02-ai-agent-skills-and-plugins.md](docs/02-ai-agent-skills-and-plugins.md)** | Katalog plugin & skill AI untuk UI/UX, *motion physics*, anatomi isometrik, *anti-AI-slop*, serta audit Playwright/DevTools. |
| **[docs/03-universal-ui-and-pwa-checklist.md](docs/03-universal-ui-and-pwa-checklist.md)** | Checklist kualitas produksi universal: kontras WCAG 2.2, ergonomika sentuh `44×44px`, dan disiplin animasi. |
| **[docs/04-reusable-ui-prompts.md](docs/04-reusable-ui-prompts.md)** | 5 template prompt generik siap pakai untuk merancang token, motion, diagram SVG, *anti-slop polish*, dan audit PWA. |
| **[templates/ui-foundation.css](templates/ui-foundation.css)** | Starter CSS siap salin (*ease-out*, hover isolation, `16px` anti-zoom, `overscroll-contain`, `prefers-reduced-motion`). |
| **[templates/reduced-motion-provider.tsx](templates/reduced-motion-provider.tsx)** | Komponen wrapper `<MotionConfig reducedMotion="user">` untuk Next.js App Router. |

---

## Lisensi

Dirilis di bawah lisensi [MIT](LICENSE). Silakan gunakan, fork, dan adaptasi untuk proyek Anda.
