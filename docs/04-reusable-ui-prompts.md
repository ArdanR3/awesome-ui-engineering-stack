# 04 · Reusable UI Prompts

Kumpulan template prompt generik yang dapat langsung disalin dan disesuaikan untuk mengarahkan AI coding agent di proyek apa pun.

---

## 1. Merancang Design System & Tokens dari Nol

```markdown
Buatkan fondasi Design System untuk aplikasi web [NAMA/JENIS PRODUK] dengan gaya visual [PILIH GAYA: Minimalist / Editorial / Swiss Grid / Neo-Brutalist] menggunakan Tailwind CSS dan CSS Variables:
1. Definisikan palet warna semantik di `globals.css` (`--bg`, `--surface`, `--ink`, `--muted`, `--accent`, `--success`, `--warning`, `--danger`) yang seluruh pasangan teks/latarnya memenuhi rasio kontras WCAG 2.2 (>= 4.5:1).
2. Tentukan 3 peran tipografi (Display, Body Sans, dan Monospace untuk angka/kode) menggunakan `next/font/google`.
3. Buat kelas utilitas dasar untuk Card, Button (lengkap dengan state `:hover` terisolasi `@media (hover: hover) and (pointer: fine)` dan `:active`), Input, serta `:focus-visible` ring kontras tinggi.
4. Dokumentasikan seluruh token tersebut secara ringkas di `DESIGN.md`.
```

---

## 2. Menambahkan Tactile Micro-Interactions & Physics

```markdown
Audit dan tingkatkan seluruh transisi serta micro-interaction pada komponen UI di proyek ini:
1. Bungkus root aplikasi dengan `<MotionConfig reducedMotion="user">` (Framer Motion) dan tambahkan fallback `@media (prefers-reduced-motion: reduce)` di CSS global.
2. Terapkan kurva `cubic-bezier(0.23, 1, 0.32, 1)` dengan durasi `120ms–200ms` untuk feedback tekan tombol, buka/tutup modal (`scale(0.98) -> 1` + `opacity`), dan kemunculan toast.
3. Bungkus modal dan toast dengan `AnimatePresence` agar animasi keluar tetap halus.
4. Pastikan tidak ada animasi loop tak terbatas yang membebani CPU saat halaman diam.
```

---

## 3. Membuat Diagram Anatomi SVG Interaktif (*Explode View*)

```markdown
Buatkan komponen React standalone (`[NamaKomponenFigure].tsx`) berupa ilustrasi teknis isometrik berbasis pure SVG + Framer Motion (tanpa WebGL) untuk memvisualisasikan alur [JELASKAN ALUR SISTEM / KOMPONEN]:
1. Gunakan proyeksi isometrik 30° (`cos 30° = 0.866`, `sin 30° = 0.5`) dengan helper `IsoBox` 3-nada agar setiap bagian terlihat sebagai objek fisik nyata, bukan sekadar kotak dan panah abstrak.
2. Pisahkan menjadi [N] tahap interaktif dengan *leader lines* dan badge teknis yang tidak saling bertabrakan atau menyeberangi objek lain.
3. Tambahkan tombol toggle `EXPLODE VIEW` (beserta shortcut keyboard `E` dan panah `←`/`→`) yang memisahkan lapisan komponen menggunakan transisi `spring`.
4. Pastikan seluruh elemen SVG interaktif memiliki `role="button"`, `tabIndex={0}`, `onKeyDown`, dan `aria-label`, serta bebas animasi loop saat idle.
```

---

## 4. Membersihkan Desain Generik (*Anti-AI-Slop Polish*)

```markdown
Lakukan review dan polish menyeluruh untuk menghilangkan kesan "template AI generik" pada halaman [NAMA HALAMAN]:
1. Ganti gradien/glassmorphism yang tidak fungsional, shadow buram berlebihan, dan copywriting kaku menjadi hierarki visual dan teks UI yang ringkas, jelas, dan langsung ke inti aksi.
2. Ganti seluruh `window.confirm()` / `window.alert()` dengan konfirmasi *inline* yang menyatu dengan desain aplikasi.
3. Periksa kode komponen dan CSS dari sisa kelas tema lama yang tidak terpakai, duplikasi helper, serta komentar kode yang hanya mengulang apa yang sudah jelas tertulis di kode.
```

---

## 5. Audit Aksesibilitas WCAG 2.2 & Mobile PWA (`375×812`)

```markdown
Lakukan audit dan verifikasi runtime (misalnya dengan Playwright) pada viewport desktop dan mobile `375×812`:
1. Pastikan 0 horizontal overflow (`scrollWidth <= innerWidth`) di seluruh rute utama.
2. Pastikan seluruh `<input>`, `<textarea>`, dan `<select>` memiliki ukuran font minimal `16px` di layar mobile (`text-base sm:text-xs`) untuk mencegah auto-zoom di iOS Safari.
3. Pastikan seluruh tombol aksi dan tab interaktif memiliki tinggi sentuh minimal `44px` di layar mobile (`min-h-[44px] sm:min-h-[34px]`).
4. Pastikan seluruh modal memiliki `role="dialog"`, `aria-modal="true"`, `overscroll-contain`, penutupan via `Escape`, *focus trap* `Tab`, dan pengembalian fokus ke tombol pemicu saat ditutup.
```
