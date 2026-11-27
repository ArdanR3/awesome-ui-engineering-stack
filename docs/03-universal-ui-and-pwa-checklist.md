# 03 · Universal UI & PWA Quality Checklist

Checklist ini berlaku untuk **semua gaya desain** (Minimalist, Editorial, Swiss Grid, Glassmorphism, maupun Neo-Brutalist) agar aplikasi web terasa solid di desktop sekaligus nyaman diinstall sebagai PWA di HP.

---

## 1. Contrast & Typography (WCAG 2.2)

- [ ] **Rasio Kontras Teks Normal ≥ `4.5:1`** (termasuk teks di dalam badge, tab aktif/nonaktif, dan pesan error).
- [ ] **Kontras Placeholder Terbaca:** Hindari placeholder terlalu pudar (misal `opacity-30`); gunakan tingkat keterbacaan yang tetap jelas di latar input.
- [ ] **Ukuran Input Mobile ≥ `16px` (`text-base sm:text-xs` / `sm:text-sm`):** Browser iOS Safari otomatis melakukan *zoom-in* paksa jika `<input>`, `<textarea>`, atau `<select>` memiliki `font-size < 16px`.
- [ ] **Skala Tipografi Jelas:** Pisahkan font *display/heading*, *body*, dan *tabular/monospace* (`font-mono` untuk angka telemetri, timestamp, dan kode agar tidak bergeser saat nilai berubah).
- [ ] **Anti-Overflow Teks Panjang:** Tambahkan `min-w-0` pada child *flex/grid* serta `truncate` atau `break-words` untuk judul, nama file, dan URL panjang.

---

## 2. Mobile & Touch Ergonomics

- [ ] **Target Sentuh Minimum `44×44px`:** Setiap tombol aksi, tab, link navigasi, dan tombol tutup modal di layar sentuh minimal `min-h-[44px]` (dapat diperkecil di desktop lewat `sm:min-h-[34px]`).
- [ ] **Zero Horizontal Overflow di `375×812`:** Pastikan `document.documentElement.scrollWidth <= window.innerWidth` di seluruh halaman.
- [ ] **Isolasi `:hover` untuk Perangkat Non-Sentuh:** Bungkus efek hover di `@media (hover: hover) and (pointer: fine)` agar tombol tidak mengalami *sticky hover* setelah diketuk di layar HP.
- [ ] **Safe Area PWA:** Tambahkan `viewportFit: "cover"` serta padding aman `pt-[env(safe-area-inset-top)]` / `pb-[env(safe-area-inset-bottom)]` untuk layar HP berponi (*notch*) dan *home indicator*.
- [ ] **Bebas `window.confirm()` & `window.alert()`:** Ganti dialog native browser dengan konfirmasi *inline* atau komponen dialog kustom yang konsisten di mode PWA standalone.
- [ ] **Modal Scroll Containment:** Terapkan `overscroll-contain` pada container modal agar menggulir isi modal tidak ikut menggeser halaman belakang (*scroll chaining*).

---

## 3. Motion Discipline & Accessibility

- [ ] **Hormati `prefers-reduced-motion`:**
  - Bungkus root aplikasi dengan `<MotionConfig reducedMotion="user">` (Framer Motion).
  - Tambahkan media query CSS `@media (prefers-reduced-motion: reduce)` untuk memendekkan durasi transisi/animasi ke `0.01ms`.
- [ ] **Kurva Easing yang Responsif:** Gunakan *strong ease-out* seperti `cubic-bezier(0.23, 1, 0.32, 1)` dengan durasi singkat (`120ms–200ms`) untuk feedback tekan tombol, popover, dan modal.
- [ ] **Tanpa Idle Loop Tak Terbatas:** Hindari animasi yang berputar terus-menerus di elemen pasif atau elemen yang sedang tersembunyi di luar layar.
- [ ] **Aksesibilitas Modal & SVG Interaktif:**
  - Modal wajib memiliki `role="dialog"`, `aria-modal="true"`, tutup dengan tombol `Escape`, *focus trap* `Tab`, dan mengembalikan fokus ke tombol pembuka saat ditutup.
  - Elemen SVG interaktif wajib memiliki `role="button"`, `tabIndex={0}`, `onKeyDown` (`Enter`/`Space`), dan `aria-label` yang deskriptif.
- [ ] **Persistensi Error Toast:** Toast berisi pesan error tidak boleh hilang otomatis dalam hitungan detik sebelum pengguna sempat membacanya (WCAG 2.2.2); sediakan tombol tutup manual.
