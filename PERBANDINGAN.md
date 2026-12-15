# Perbandingan Eksperimen: PRD Only vs PRD + UX Skill

**Proyek:** Penanganan Perubahan & Bentrok Jadwal Kuliah — Portal Akademik UMM  
**Penyusun:** Raditya Zeliq Amanta ([@YeXiu96](https://github.com/YeXiu96))  
**Acuan Evaluasi:** Parameter Banding Eksperimen Pengembangan Aplikasi (Slide 10 & 11)

---

## 1. Ringkasan Konteks Eksperimen

| Aspek | Eksperimen A: **PRD Only** | Eksperimen B: **PRD + UX Skill** |
|---|---|---|
| **Input Dokumentasi** | 1 dokumen (`PRD.md` / `README.md`) | 6 dokumen spesifikasi (`README.md`, `UX-SPEC.md`, `DESIGN-SYSTEM.md`, `INTERACTION-SPEC.md`, `ACCEPTANCE-CRITERIA.md`, `AGENTS.md`) |
| **Implementasi** | Aplikasi web **PHP + Database MySQL (`database.sql`)** monolitik (`index.php`, `config.php`) | Aplikasi **React Native (TypeScript) + Expo** modular + **Supabase Realtime (WebSocket)** |
| **Repo GitHub** | [Rekayasa-Interaksi-PRD-Only](https://github.com/YeXiu96/Rekayasa-Interaksi-PRD-Only) | [Rekayasa-Interaksi-PRD-UX-Skill](https://github.com/YeXiu96/Rekayasa-Interaksi-PRD-UX-Skill) |
| **Live Website** | [portal-prd-only.infinityfreeapp.com](http://portal-prd-only.infinityfreeapp.com) | [https://portalakademik.vercel.app/](https://portalakademik.vercel.app/) |

---

## 2. Perbandingan Berdasarkan 6 Parameter Evaluasi

### 1. Kelengkapan Fitur
- **PRD Only:** Mengimplementasikan FR-01 s.d. FR-07 secara minimal sesuai interpretasi awal. Hanya mendukung simulasi lokal 1 skenario dan perpindahan sesi langsung dieksekusi sekali klik tanpa konfirmasi.
- **PRD + UX Skill:** Memenuhi FR-01 s.d. FR-07 secara penuh **ditambah** kebutuhan UX kritis: dialog konfirmasi sebelum pindah sesi (`ConfirmationModal.tsx`), penonaktifan sesi yang menimbulkan bentrok baru beserta alasan spesifik, serta dukungan pembaruan *real-time* dari cloud database (`Supabase Realtime`) maupun mode demo.

### 2. Kesesuaian UX (User Experience)
- **PRD Only:** AI menebak sendiri tata letak dan microcopy. Tidak ada pencegahan kesalahan (*error prevention*) saat mahasiswa menekan tombol pindah sesi, serta tabel di desktop tidak dirancang dengan spesifikasi *Moment of Truth* yang terstruktur.
- **PRD + UX Skill:** Dipandu langsung oleh `UX-SPEC.md` (persona Suryo, *Moment of Truth* tahap *During*, alur pindah sesi ≤ 3 langkah). Setiap pesan sistem menggunakan microcopy spesifik (menyebut nama mata kuliah, rentang jam `08.40–10.20`, ruang GKB, dan klausul presensi *asumsi, konfirmasi BAA*).

### 3. Konsistensi Desain
- **PRD Only:** Menggunakan tabel HTML utilitarian sederhana (`Arial`, border `1px solid #999`, tombol standar browser) tanpa *Design System* maupun ringkasan visual.
- **PRD + UX Skill:** Mengikuti `DESIGN-SYSTEM.md` secara ketat melalui `src/constants/theme.ts`: identitas **UMM Maroon (`#8B1D2C`)** dengan logo resmi UMM, layout terpusat (`maxWidth: 1080px`), header modern dengan profil mahasiswa & indikator `Realtime`, 3-card *KPI Summary Strip*, tabel 4 kolom responsif (otomatis menjadi kartu pada mobile `<720px`), ikon vektor Feather (`@expo/vector-icons`), warna semantik konsisten (Danger `#DC2626` / `#FEF2F2`, Warning `#B45309`, Success `#15803D`), status ganda (warna + ikon + teks), dan kontras WCAG ≥ 4,5:1.

### 4. Keberhasilan Pengujian (Acceptance Criteria)
- **PRD Only:** Hanya memiliki 7 poin Acceptance Criteria umum di PRD dan di `CHANGELOG.md` awal berstatus *Not Tested*.
- **PRD + UX Skill:** Memiliki **28 kriteria terukur (`AC-001` s.d. `AC-028`)** dalam format *Given–When–Then* di `ACCEPTANCE-CRITERIA.md` (mencakup *edge cases* seperti `AC-009` no false positive, `AC-016` batal pindah, `AC-019` cegah klik ganda, dan `AC-028` label data demo), lengkap dengan matriks validasi di `CHANGELOG.md`.

### 5. Jumlah Revisi
- **PRD Only:** Membutuhkan lebih banyak penyesuaian manual apabila ingin menyamakan tampilan, teks, dan pencegahan error karena tidak ada spesifikasi UX tertulis di awal.
- **PRD + UX Skill:** Arah implementasi lebih terstruktur sejak awal (*Specification-Driven Development* sesuai `AGENTS.md`); revisi lebih terfokus pada penyelarasan teknis (seperti polyfill & environment variable Expo) bukan menebak-nebak ulang desain UI/UX.

### 6. Waktu Pengembangan & Pemeliharaan
- **PRD Only:** Waktu bangun awal lebih singkat dengan PHP prosedural dalam satu file `index.php` (reload halaman setiap aksi), namun lebih sulit diskalakan ke aplikasi mobile native maupun pembaruan real-time tanpa reload.
- **PRD + UX Skill:** Membutuhkan waktu setup arsitektur di awal (TypeScript, komponen modular, Expo, Supabase), tetapi menghasilkan kode yang *maintainable*, *reusable*, lintas platform (Web, Android, iOS), dan siap diuji ke pengguna nyata pada Worksheet 13.

---

## 3. Kesimpulan
Pendekatan **PRD Only** cocok untuk *rapid prototyping* sederhana, namun berisiko menghasilkan inkonsistensi UX dan celah interaksi (seperti tidak adanya dialog konfirmasi atau penanganan *edge case*). Pendekatan **PRD + UX Skill** memberikan konteks lengkap kepada pengembang maupun AI Coding Agent sehingga menghasilkan aplikasi dengan kualitas UX, konsistensi desain, dan keterujian yang jauh lebih tinggi.
