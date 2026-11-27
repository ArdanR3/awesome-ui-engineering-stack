# 01 · UI Packages & Libraries

Katalog library frontend modern yang terbukti ringan, modular, dan siap produksi untuk aplikasi web & PWA berbasis React/Next.js.

---

## 1. Core Framework & Styling

| Paket | Link Resmi | Kegunaan Spesifik |
| --- | --- | --- |
| **Next.js** | [GitHub](https://github.com/vercel/next.js) · [NPM](https://www.npmjs.com/package/next) | Full-stack React framework (App Router, Server Components, optimasi font via `next/font`, dan metadata PWA). |
| **React** | [GitHub](https://github.com/facebook/react) · [NPM](https://www.npmjs.com/package/react) | Library UI deklaratif untuk membangun komponen interaktif dan state antarmuka. |
| **Tailwind CSS** | [GitHub](https://github.com/tailwindlabs/tailwindcss) · [NPM](https://www.npmjs.com/package/tailwindcss) | Utility-first CSS framework dengan dukungan `@theme` design tokens dan responsive breakpoint yang konsisten. |
| **clsx** | [GitHub](https://github.com/lukeed/clsx) · [NPM](https://www.npmjs.com/package/clsx) | Helper ringan untuk menggabungkan `className` secara kondisional. |
| **tailwind-merge** | [GitHub](https://github.com/dcastil/tailwind-merge) · [NPM](https://www.npmjs.com/package/tailwind-merge) | Menggabungkan kelas Tailwind tanpa konflik override (misal `px-4` menimpa `px-2`). |
| **class-variance-authority (CVA)** | [GitHub](https://github.com/joe-bell/cva) · [NPM](https://www.npmjs.com/package/class-variance-authority) | Mendefinisikan varian komponen (`variant`, `size`, `intent`) secara type-safe. |

```bash
npm install next react react-dom tailwindcss clsx tailwind-merge class-variance-authority
```

---

## 2. Headless Primitives & Component Systems

| Paket / Proyek | Link Resmi | Kegunaan Spesifik |
| --- | --- | --- |
| **Radix UI** | [GitHub](https://github.com/radix-ui/primitives) · [NPM](https://www.npmjs.com/package/radix-ui) | Primitif UI *unstyled* yang sudah menangani fokus keyboard, ARIA, dan portal dialog/popover secara lengkap. |
| **Base UI** | [GitHub](https://github.com/mui/base-ui) · [NPM](https://www.npmjs.com/package/@base-ui-components/react) | Alternatif headless primitives modern dengan API komposabel dan aksesibilitas bawaan. |
| **shadcn/ui** | [GitHub](https://github.com/shadcn-ui/ui) · [Docs](https://ui.shadcn.com) | Koleksi komponen *copy-paste* berbasis Tailwind + Radix/Base UI sehingga kode UI sepenuhnya berada di repository Anda. |

---

## 3. Motion & Micro-Interactions

| Paket | Link Resmi | Kegunaan Spesifik |
| --- | --- | --- |
| **Framer Motion (`framer-motion` / `motion`)** | [GitHub](https://github.com/motiondivision/motion) · [NPM](https://www.npmjs.com/package/framer-motion) | Animasi deklaratif React: `AnimatePresence` untuk mount/unmount modal, physics `spring`, dan `<MotionConfig reducedMotion="user">`. |
| **Vaul** | [GitHub](https://github.com/emilkowalski/vaul) · [NPM](https://www.npmjs.com/package/vaul) | Komponen *drawer* / *bottom sheet* mobile-first dengan gestur drag & momentum alami. |
| **Sonner** | [GitHub](https://github.com/emilkowalski/sonner) · [NPM](https://www.npmjs.com/package/sonner) | Sistem notifikasi toast yang ringan, dapat ditumpuk (*stacked*), dan aksesibel. |
| **canvas-confetti** | [GitHub](https://github.com/catdad/canvas-confetti) · [NPM](https://www.npmjs.com/package/canvas-confetti) | Efek selebrasi partikel ringan untuk momen penyelesaian aksi penting (wajib cek `prefers-reduced-motion`). |

```bash
npm install framer-motion vaul sonner canvas-confetti
```

---

## 4. Icons & Typography

| Paket / Font | Link Resmi | Kegunaan Spesifik |
| --- | --- | --- |
| **Lucide React** | [GitHub](https://github.com/lucide-icons/lucide) · [NPM](https://www.npmjs.com/package/lucide-react) | Set ikon SVG konsisten, ringan (*tree-shakeable*), dan mudah disesuaikan ukuran serta ketebalan *stroke*-nya. |
| **Geist** | [GitHub](https://github.com/vercel/geist-font) · [NPM](https://www.npmjs.com/package/geist) | Keluarga font Sans & Mono modern yang sangat tajam untuk UI aplikasi dan dashboard teknis. |
| **Inter** | [GitHub](https://github.com/rsms/inter) · [Google Fonts](https://fonts.google.com/specimen/Inter) | Font UI netral dengan keterbacaan tinggi di ukuran kecil maupun layar beresolusi rendah. |
| **JetBrains Mono** | [GitHub](https://github.com/JetBrains/JetBrainsMono) · [Google Fonts](https://fonts.google.com/specimen/JetBrains+Mono) | Font monospace dengan pembedaan karakter jelas (`0` vs `O`, `1` vs `l`) untuk angka telemetri, kode, dan badge. |

```bash
npm install lucide-react geist
```

---

## 5. Interactive Vector & Technical Diagrams (`SVG + Framer Motion`)

Untuk diagram sistem, ilustrasi produk interaktif, atau visualisasi arsitektur di halaman dashboard, **pure SVG + Framer Motion** sering kali lebih unggul dibanding *engine* 3D berat (Three.js/WebGL):

- **Ukuran Bundle Kecil & 60fps di Mobile:** Tidak perlu mengunduh ratusan KB runtime WebGL atau khawatir *GPU context lost* di tab browser HP.
- **Tajam di Semua DPI:** Garis vektor, tipografi monospace, dan *leader lines* tetap tajam di layar 1x hingga 3x Retina.
- **Proyeksi Isometrik Ringkas:** Cukup gunakan fungsi proyeksi 30° sederhana (`cos 30° ≈ 0.866`, `sin 30° = 0.5`) untuk mengubah koordinat `(x, y, z)` menjadi titik SVG `(sx, sy)` dan menggambar sisi atas/kiri/kanan dengan *painter's order*.
- **Animasi Berbasis Interaksi:** Gunakan `<motion.g>` dengan transisi `spring` untuk memisahkan lapisan (*Explode View*) atau menggerakkan komponen saat di-hover/klik tanpa animasi loop idle.
