# DESIGN.md: Arsitektur Desain Personal Portfolio

> **Catatan aturan penulisan:** Dokumen ini menjadi acuan tunggal (*source of truth*) sebelum implementasi kode HTML, CSS, JavaScript, dan Bootstrap 5 dimulai. Seluruh keputusan visual memiliki alasan fungsional yang tertulis jelas agar terhindar dari pola template AI generik.

---

## 1. Design Read & Arah Kreatif

**Design Read:**
> Reading this as: Personal Portfolio Website (multi-halaman: `index.html`, `about.html`, `projects.html`, `contact.html`) untuk rekruter, dosen penguji, dan kolaborator kreatif/teknis, dengan gaya **Dark Editorial / Brutalist**, dial **ENERGY 3 / RHYTHM 3 / MOTION 2**.

### Deklarasi Dial Liveliness
| Dial | Level | Implementasi Nyata pada Desain |
| :--- | :--- | :--- |
| **ENERGY** | **3 (Bold)** | Tipografi display *condensed* monumental (`PORTFOLIO`) memenuhi lebar kanvas, kontras tajam hitam pekat dan putih editorial, serta aksen merah terukur pada titik fokus utama. |
| **RHYTHM** | **3 (Asymmetric & Varied)** | Komposisi tiap bagian dan tiap halaman berbeda secara struktural: Hero tiga kolom asimetris, daftar proyek berbasis *editorial ledger* (bukan grid 3 kartu identik), dan halaman About/Contact dengan proporsi kolom tidak simetris. |
| **MOTION** | **2 (Restrained Editorial)** | Transisi tajam berbasis *wipe* / *hairline* dan perubahan status saat hover/fokus/scroll via `IntersectionObserver`, tanpa animasi memantul (*bounce*), mengambang (*floating*), atau *loop* tanpa henti. |

### Alasan Pemilihan Tema Dark Editorial / Brutalist
- **Mengapa dominan hitam?** Latar gelap berfungsi seperti ruang pamer cetak monokrom atau kamar gelap fotografi: menonjolkan foto profil serta dokumentasi proyek tanpa silau latar putih polos, sekaligus menegaskan karakter tegas dan kuratorial (bukan sekadar "dark mode ala teknologi").
- **Motif Identitas (*Identity Motif*):** Perpaduan tiga elemen yang konsisten di semua halaman: (1) judul *masthead* display *condensed* berukuran masif, (2) garis pembatas tipis `1px` (*architectural hairline*) sebagai pengganti kotak kartu berbayangan, dan (3) penomoran indeks tabular (`01`, `02`, `03`) dengan penanda aksen merah.

---

## 2. Analisis Referensi Desain Utama

Referensi utama menempatkan komposisi editorial klasik-brutalis di *above-the-fold* (`index.html`):
1. **Masthead Display `PORTFOLIO` Berukuran Masif:** Kata `PORTFOLIO` dicetak tebal, *condensed*, huruf kapital penuh, membentang di bagian atas kanvas dengan *line-height* rapat (`0.86` hingga `0.90`) sehingga berfungsi sebagai jangkar visual utama (*single focal point*).
2. **Foto Profil di Poros Tengah:** Potret diri berada di sumbu tengah vertikal, dibingkai tegas dengan sudut tajam (`0px` radius) dan batas garis tipis `1px`. Foto diposisikan agar berinteraksi secara visual dengan teks `PORTFOLIO` (sejajar tepat di bawah *baseline* atau sedikit tumpang tindih terkontrol pada desktop tanpa menutupi keterbacaan huruf).
   - **Aturan Aset (R-23 & R-38):** Sebelum foto asli milik pemilik portofolio tersedia di `assets/images/`, gunakan placeholder jujur berlabel `[PORTRAIT PLACEHOLDER]` atau bingkai geometris berlabel jelas, jangan memalsukan foto orang lain.
3. **Informasi Diri di Sisi Kiri dan Kanan:** Ruang kosong di sisi kiri dan kanan foto dimanfaatkan sebagai dua blok informasi asimetris:
   - **Kolom Kiri (Identitas & Narasi Singkat):** Nama lengkap, fokus peran/disiplin, lokasi atau konteks akademik, serta satu kalimat pernyataan posisi kerja yang lugas dan satu tautan aksi utama.
   - **Kolom Kanan (Metadata & Navigasi Cepat):** Indeks tahun/edisi, daftar keahlian inti dalam format teks berbaris (bukan *pill badge* penuh warna), status ketersediaan nyata (hanya jika benar), serta tautan kontak/sosial langsung.

### Translasi ke Struktur Multi-Halaman yang Sudah Ada
Workspace memiliki 4 halaman HTML (`index.html`, `about.html`, `projects.html`, `contact.html`). Setiap halaman mewarisi sistem garis tipis dan tipografi yang sama, tetapi memakai komposisi berbeda:
- `index.html`: Hero referensi utama (`PORTFOLIO` + Kiri / Foto Tengah / Kanan), *Selected Works* dalam format daftar editorial bernomor (*ledger*) dengan pratinjau asimetris, dan ringkasan ajakan kolaborasi di penutup.
- `about.html`: Tata letak split asimetris (kolom kiri *sticky* berisi judul besar & fakta singkat; kolom kanan berisi narasi latar belakang, tabel riwayat pendidikan/pengalaman bergaris tipis, serta matriks *tech stack* tipografis).
- `projects.html`: Kontrol filter kategori interaktif (semua berfungsi dengan JavaScript, lengkap dengan *empty state*), proyek unggulan berformat lebar (*lead case*), diikuti daftar indeks proyek asimetris serta panel/modal detail proyek.
- `contact.html`: Split 5/7 asimetris (kiri: informasi kontak langsung, tautan eksternal, dan catatan respons; kanan: formulir kontak fungsional dengan validasi, *loading state*, *error state*, dan *success feedback*).

---

## 3. Color Palette & Verifikasi Kontras (WCAG AA)

Palet dibatasi ketat menjadi **3 warna inti netral + 1 warna aksen merah** agar fokus visual tetap tajam dan bebas dari kesan template AI berwarna-warni. Tidak ada *gradient* latar belakang, tidak ada *neon glow*, dan tidak ada *blur glassmorphism* berlebih.

### Token Warna (`css/style.css`)
```css
:root {
  /* Core Neutral Palette */
  --bg-canvas: #080808;         /* Hitam obsidian dominan (mengurangi halasi layar OLED dibanding #000000) */
  --bg-surface: #121212;        /* Permukaan elevasi sekunder untuk panel, modal, atau baris sorotan */
  --text-primary: #F5F3EE;      /* Putih editorial hangat untuk teks utama dan heading */
  --text-white: #FFFFFF;        /* Putih murni khusus penekanan kontras maksimal pada judul display */
  --text-muted: #A8A49E;        /* Abu-abu hangat untuk metadata, label sekunder, dan caption */

  /* Deliberate Accent (Merah Editorial) */
  --accent-red: #F03837;        /* Merah aksen utama pada latar gelap & tombol berlatar merah dengan teks hitam */
  --accent-red-surface: #C91D1D;/* Merah gelap khusus jika tombol/badge memakai teks putih */

  /* Hairlines & Interactive Borders */
  --border-hairline: #2A2A2A;   /* Garis pembatas struktural 1px antar kolom/seksi (dekoratif/layout) */
  --border-interactive: #66635E;/* Batas input, tombol outline, dan komponen interaktif (>= 3:1 non-text contrast) */
}
```

### Tabel Verifikasi Kontras (Diuji via `contrast-check.py`)
| Pasangan Warna (Teks / Latar) | Rasio Kontras | Teks Normal (>= 4.5:1) | Teks Besar >= 18px (>= 3.0:1) | Penggunaan |
| :--- | :--- | :--- | :--- | :--- |
| `#FFFFFF` pada `#080808` | **20.03:1** | PASS | PASS | Judul display `PORTFOLIO` dan judul utama halaman |
| `#F5F3EE` pada `#080808` | **18.06:1** | PASS | PASS | Teks isi utama, tautan navigasi, judul proyek |
| `#F5F3EE` pada `#121212` | **16.89:1** | PASS | PASS | Teks utama di dalam modal, panel form, atau permukaan sekunder |
| `#A8A49E` pada `#080808` | **8.08:1** | PASS | PASS | Metadata, tanggal, deskripsi pendukung, label footer |
| `#A8A49E` pada `#121212` | **7.55:1** | PASS | PASS | Teks sekunder di atas permukaan `#121212` |
| `#F03837` pada `#080808` | **5.08:1** | PASS | PASS | Penanda indeks merah, tautan aktif, label error di kanvas utama |
| `#F03837` pada `#121212` | **4.75:1** | PASS | PASS | Aksen merah di atas panel `#121212` |
| `#080808` pada `#F03837` | **5.08:1** | PASS | PASS | Teks hitam di atas tombol aksi utama merah |
| `#FFFFFF` pada `#C91D1D` | **5.71:1** | PASS | PASS | Teks putih di atas permukaan merah gelap (hover/active/tag) |
| `#66635E` pada `#080808` | **3.35:1** | N/A (Non-text) | PASS (>= 3.0:1) | Border input form, tombol sekunder, dan batas kontrol |
| `#66635E` pada `#121212` | **3.13:1** | N/A (Non-text) | PASS (>= 3.0:1) | Border kontrol di dalam modal atau kartu permukaan |

### Aturan Dosis Aksen Merah
- Merah (`#F03837` / `#C91D1D`) hanya dipakai pada **1 hingga 2 titik fokus per layar**: misalnya tombol aksi utama, indikator halaman aktif di navbar, garis/titik penanda indeks proyek yang sedang disorot, atau status validasi error.
- **Dilarang** mewarnai seluruh border, ikon, badge, dan judul dengan merah secara bersamaan.

---

## 4. Typography System

Pemilihan huruf menghindari *default* umum AI (Inter, Space Grotesk, Geist) dan memakai pasangan huruf yang menonjolkan karakter editorial cetak modern:

### Pasangan Font (Google Fonts)
1. **Display & Heading (`--font-display`):** **Oswald** (weights `500`, `600`, `700`) atau **Barlow Condensed** (weights `600`, `700`, `800`).
   - *Rekomendasi utama:* **Oswald** (`700` untuk `PORTFOLIO` dan `H1`, `600` untuk `H2`/`H3`) karena proporsinya sempit (*condensed*), batang huruf tebal dan tegas, sangat cocok untuk kata `PORTFOLIO` berukuran raksasa, serta mendukung karakter Latin standar Bahasa Indonesia dengan rapi.
2. **Body & Editorial Prose (`--font-body`):** **IBM Plex Sans** (weights `400`, `500`, `600`).
   - *Alasan:* Keterbacaan tinggi pada teks berukuran `15px` hingga `18px` di latar gelap, punya struktur geometris yang selaras dengan nuansa editorial tanpa terasa kaku.
3. **Metadata & Tabular Index (`--font-mono`):** **IBM Plex Mono** (weights `400`, `500`).
   - *Aturan batas (R-06):* Hanya digunakan untuk label kecil (`0.75rem` hingga `0.875rem`) seperti nomor urut (`01/04`), tahun proyek, atau tag kategori teknis singkat. Dilarang memakai font monospace sebagai heading besar ala terminal.

### Skala Tipografi Fluid (`clamp()`)
Menggunakan `clamp()` agar ukuran huruf beradaptasi mulus dari layar ponsel (`360px`) hingga desktop lebar (`1440px`) tanpa *overflow* horizontal:

| Level | Target Elemen | Ukuran (`clamp()`) | Line Height | Letter Spacing | Transform / Style |
| :--- | :--- | :--- | :--- | :--- | :--- |
| **Display Hero** | Tulisan `PORTFOLIO` | `clamp(4.25rem, 15.5vw, 13.5rem)` | `0.85` | `-0.03em` | `uppercase`, weight `700` |
| **H1 (Sub-halaman)** | Judul halaman About/Projects/Contact | `clamp(2.75rem, 7vw, 6rem)` | `0.92` | `-0.02em` | `uppercase`, weight `700` |
| **H2** | Judul seksi utama | `clamp(1.75rem, 3.5vw, 3rem)` | `1.05` | `-0.015em` | `uppercase`, weight `600` |
| **H3** | Judul proyek / sub-seksi | `clamp(1.25rem, 2vw, 1.75rem)` | `1.2` | `0` | Normal / Sentence case, weight `600` |
| **Lead Copy** | Kalimat pengantar bio | `clamp(1.0625rem, 1.3vw, 1.25rem)` | `1.55` | `0` | Weight `400` |
| **Body** | Paragraf konten | `1rem` (`16px`) | `1.65` | `0` | Weight `400`, `max-width: 65ch` |
| **Meta / Label** | Indeks `01`, tahun, label form | `0.75rem` (`12px`) hingga `0.8125rem` (`13px`) | `1.4` | `0.06em` | `IBM Plex Mono`, `uppercase` terbatas pada label pendek |

---

## 5. Layout System & Integrasi Bootstrap 5

Desain ini memanfaatkan grid responsif dan utilitas struktural **Bootstrap 5** (`bootstrap@5.3.x`), lalu menimpa (*override*) gaya bawaan Bootstrap yang membulat atau simetris di `css/style.css`.

### Aturan Override Bootstrap 5
- **Zero Radius Global:** Override variabel CSS Bootstrap (`--bs-border-radius: 0`, `--bs-border-radius-sm: 0`, `--bs-border-radius-lg: 0`, `--bs-border-radius-pill: 0`). Seluruh komponen berbentuk siku tajam (`0px`).
- **Grid Berbasis Garis Pembatas (`g-0` + Border):** Gunakan `.container-fluid` dengan pembatas `max-width: 1400px` (`px-3 px-md-4 px-xl-5`) dan `.row.g-0` pada seksi editorial agar batas kolom bertemu rapat menggunakan `border-top`, `border-bottom`, dan `border-end` sebesar `1px solid var(--border-hairline)`.
- **Bebas Shadow & Floating Card:** Tidak memakai `.card` default Bootstrap dengan shadow atau margin seragam.

### Komposisi Hero Halaman Utama (`index.html`)
Menggunakan grid 12 kolom Bootstrap 5 dengan struktur asimetris:
1. **Baris 1 (Masthead Typography):** Full-width `.col-12`, menampung `PORTFOLIO` dengan lebar maksimal kontainer dan garis tipis di bagian bawah (`border-bottom: 1px solid var(--border-hairline)`).
2. **Baris 2 (Komposisi 3 Zona Asimetris):**
   - **Kolom Kiri (`.col-12 col-lg-3`):** Blok identitas pribadi (Nama, Peran, Lokasi, deskripsi singkat, dan tombol aksi utama menuju `projects.html`). Pada desktop ditempatkan rata atas dengan padding editorial.
   - **Kolom Tengah (`.col-12 col-lg-6`):** Bingkai foto profil vertikal (rasio `4:5` atau `3:4`) di tengah, dibatasi `border-lg-start` dan `border-lg-end` tipis `1px`. Foto mengisi bingkai dengan `object-fit: cover` dan `fetchpriority="high"` (tanpa `loading="lazy"`).
   - **Kolom Kanan (`.col-12 col-lg-3`):** Metadata portofolio (Indeks edisi/tahun, fokus bidang dalam daftar vertikal tanpa kapsul, dan tautan kontak cepat). Informasi disusun rata bawah (*align-self-end* pada desktop) untuk menciptakan keseimbangan diagonal dengan kolom kiri yang rata atas.

### Variasi Ritme Antar Seksi (RHYTHM 3)
- **Seksi 1 (Hero):** Tiga kolom asimetris (kiri atas, tengah foto, kanan bawah).
- **Seksi 2 (Selected Works di `index.html`):** Daftar *ledger* horizontal penuh (`border-bottom` per baris), berisi Nomor Indeks (`col-2 col-md-1`), Judul & Deskripsi Singkat (`col-10 col-md-6`), Tahun & Peran (`col-6 col-md-3`), serta Aksi Detail (`col-6 col-md-2`). Bukan 3 kotak kartu sejajar.
- **Seksi 3 (Ringkasan Profil / Pendekatan Kerja):** Split 2 kolom tidak seimbang (`col-lg-4` judul pernyataan besar, `col-lg-8` narasi dan tautan ke `about.html`).
- **Footer:** Satu baris atau dua baris terstruktur sesuai tautan yang benar-benar ada (Navigasi 4 halaman + Email + GitHub/LinkedIn jika ada + Tahun hak cipta), bukan template footer 4 kolom kosong.

---

## 6. Spacing System

Spacing dipakai sebagai alat pembentuk hierarki dan ritme, bukan jarak seragam di semua tempat:

| Token | Nilai Desktop | Nilai Mobile (`< 768px`) | Kegunaan |
| :--- | :--- | :--- | :--- |
| `--space-xs` | `8px` (`0.5rem`) | `6px` | Jarak label dan nilai metadata, jarak antar elemen ikon-teks |
| `--space-sm` | `16px` (`1rem`) | `12px` | Padding internal tombol, celah elemen form |
| `--space-md` | `24px` (`1.5rem`) | `16px` | Padding internal sel grid editorial |
| `--space-lg` | `48px` (`3rem`) | `28px` | Jarak antar sub-blok konten dalam satu seksi |
| `--space-xl` | `88px` (`5.5rem`) | `44px` | Padding vertikal pemisah antar seksi besar |
| `--space-2xl` | `120px` (`7.5rem`) | `56px` | Ruang napas khusus antara Hero dan seksi karya pilihan |

**Catatan Responsif Spacing:** Nilai padding vertikal di mobile dipangkas sekitar 50% agar pengguna ponsel tidak menggulir ruang kosong terlalu panjang (`antislop-layoutmobile`).

---

## 7. Komponen Visual & Standar Aksesibilitas

Seluruh komponen menggunakan elemen HTML semantik native (`<header>`, `<nav>`, `<main>`, `<footer>`, `<button>`, `<a href>`), dilengkapi `cursor: pointer` pada kontrol aktif dan indikator `:focus-visible` kontras tinggi (`outline: 2px solid var(--accent-red); outline-offset: 3px;`).

1. **Navbar (Header Tunggal Tipis)**
   - Tinggi ringkas (`64px`–`72px`), dibatasi `1px solid var(--border-hairline)` di bagian bawah, latar solid `--bg-canvas` (tanpa blur kaca berlebihan).
   - Kiri: Nama/inisial pemilik sebagai tautan teks tipografis ke `index.html`.
   - Kanan (Desktop): Tepat 4 tautan nyata yang sesuai file proyek (`Home` -> `index.html`, `About` -> `about.html`, `Projects` -> `projects.html`, `Contact` -> `contact.html`). Halaman aktif ditandai garis bawah merah atau titik merah statis (tanpa animasi kedip).
   - Mobile (`< 992px`): Tombol toggle Bootstrap Offcanvas atau Collapse wajib diberi label teks terlihat `"MENU"` (bukan ikon hamburger telanjang), target sentuh minimal `44px x 44px`, dan dapat ditutup dengan tombol `Escape`.

2. **Tombol & Tautan Aksi (CTA)**
   - **Primary CTA:** Latar `--accent-red` (`#F03837`) dengan teks hitam `#080808` (rasio `5.08:1`) atau teks putih di atas `#C91D1D` (rasio `5.71:1`), `min-height: 44px`, padding horizontal `24px`, sudut `0px`, huruf tebal.
   - **Secondary CTA:** Latar transparan, border `1px solid var(--border-interactive)` (`#66635E`, rasio `3.35:1`), teks `#F5F3EE`, `min-height: 44px`.
   - **Aturan CTA & Panah (R-08 & R-15):** Gunakan label spesifik (`Lihat Daftar Proyek`, `Kirim Pesan`, `Buka Studi Kasus`), hindari frasa generik (`Learn More`, `Get Started`). Simbol panah (`↗` atau `→`) hanya dipasang pada tautan eksternal atau tautan navigasi daftar ke halaman detail.

3. **Editorial Project Row & Project Card (`projects.html`)**
   - Tidak menggunakan kartu seragam dengan ikon mengambang.
   - Menggunakan baris *ledger* bergaris tipis atau grid asimetris (1 proyek unggulan melebar `col-12 col-lg-8` + detail `col-lg-4`, diikuti grid 2 kolom berbatas hairline `col-md-6`).
   - Klik pada baris/tombol membuka modal detail proyek Bootstrap 5 (`.modal` sudut tajam `0px`, latar `#121212`, border `#66635E`, dapat ditutup via tombol tutup berlabel jelas atau tombol keyboard `Escape`).

4. **Filter Interaktif & UI States (`projects.html`)**
   - Tombol filter (`All`, `Web`, `UI/UX`, dll., sesuai kategori proyek nyata) memiliki atribut `aria-pressed`.
   - Menyediakan **Empty State** informatif jika kategori belum memiliki proyek (beserta tombol reset filter), serta penanganan error gambar jika aset gagal dimuat.

5. **Formulir Kontak (`contact.html`)**
   - Setiap `<input>` dan `<textarea>` wajib memiliki `<label for="...">` yang terlihat di atas field (bukan mengandalkan `placeholder` saja).
   - Gaya field: latar `--bg-surface` (`#121212`), border bawah atau keliling `1px solid var(--border-interactive)` (`#66635E`), fokus mengubah border menjadi `#F03837` + outline jelas.
   - Menyediakan state lengkap: validasi inline dengan teks penjelasan (bukan warna merah saja), state *loading* saat pengiriman simulasi/API, state sukses dengan pesan konfirmasi, dan state error jika gagal.

---

## 8. Responsive Design (Strategi Reflow 3 State)

Tata letak dirancang untuk mengalir ulang (*reflow*) secara sadar di tiga rentang lebar layar agar tablet tidak mewarisi layout ponsel yang terlalu melar atau desktop yang terjepit:

1. **Mobile (`< 768px`, mis. `360px`–`767px`):**
   - **Hero:** Susunan vertikal tunggal (`flex-column` / `col-12`): (1) `PORTFOLIO` menyesuaikan lebar kontainer via `clamp()`, (2) Foto profil terpusat rasio `4:5` dibatasi lebar maks `360px`, (3) Informasi diri kiri, (4) Metadata kanan & CTA utama full-width (`min-height: 48px`).
   - **Navigasi:** Collapse/Offcanvas dengan tombol `MENU` berjarak aman.
   - **Grid & Tabel:** Semua grid 2-3 kolom melebur menjadi 1 kolom penuh (`col-12`), garis vertikal tengah (`border-end`) otomatis berubah menjadi garis horizontal (`border-bottom`).
   - **Larangan:** Tidak ada `100vh` paksa yang memotong konten di layar pendek, tidak ada `overflow-x` (scroll samping), semua area sentuh minimal `44x44px`.

2. **Tablet & Small Laptop (`768px`–`991px`):**
   - **Hero:** Transisi dua zona: Baris atas `PORTFOLIO` penuh; baris kedua membagi `col-md-6` untuk Foto Profil dan `col-md-6` untuk gabungan Identitas Kiri + Metadata Kanan yang dipisahkan garis tipis horizontal di dalam kolomnya.
   - **Projects Ledger:** Grid beralih ke 2 kolom seimbang pada daftar proyek, sebelum masuk ke tata letak asimetris lebar di desktop.

3. **Desktop (`>= 992px` dan `>= 1200px`):**
   - **Hero:** Komposisi penuh 3 kolom asimetris (`3 / 6 / 3`) dengan keseimbangan diagonal (kiri atas, tengah foto poros, kanan bawah).
   - **About & Contact:** Split 2 kolom asimetris (`4 / 8` atau `5 / 7`), judul utama *sticky* di kolom kiri saat kolom kanan digulir (`position: sticky; top: 96px`).

---

## 9. Hover & Animation Style

Sesuai dial **MOTION 2**, gerak hanya digunakan untuk memperjelas perubahan status interaksi dan transisi masuk editorial yang tenang:

- **Tombol & Tautan:** Transisi cepat `180ms cubic-bezier(0.22, 1, 0.36, 1)` pada `background-color`, `color`, dan `border-color`. Status `:active` memberi umpan balik tekan visual (`transform: translateY(1px)` atau penegasan warna `#C91D1D`) agar tetap terasa responsif pada perangkat layar sentuh (*touch*).
- **Baris Proyek (*Ledger Hover*):** Saat kursor melintas (atau mendapat fokus keyboard `:focus-within`), warna latar bergeser halus dari `#080808` ke `#121212`, nomor indeks berubah ke aksen merah `#F03837`, dan gambar pratinjau (jika ada) bergeser dari kontras monokrom ke warna penuh. Pada layar sentuh, seluruh baris tetap memiliki tombol/tautan akses langsung tanpa menyembunyikan informasi di balik hover.
- **Scroll Reveal Editorial:** Elemen utama di bawah *fold* masuk sekali saja saat terlihat di viewport (`IntersectionObserver` di `js/script.js`) dengan pergeseran vertikal tipis (`translateY(14px)` ke `0`) dan `opacity: 0` ke `1` selama `450ms`. Tidak ada animasi berulang saat scroll naik-turun.
- **Aksesibilitas Gerak (R-39):** Wajib membungkus animasi non-esensial di dalam `@media (prefers-reduced-motion: no-preference)` atau menonaktifkannya secara eksplisit pada `@media (prefers-reduced-motion: reduce)` sehingga pengguna sensitif terhadap gerak mendapatkan tampilan statis seketika.

---

## 10. Log Keputusan Desain (Purpose Check R-31)

| Elemen | Alasan Satu Baris (Purpose Statement) |
| :--- | :--- |
| **Background `#080808`** | Memberi bingkai gelap berkarakter ruang pamer cetak untuk menonjolkan foto potret dan karya tanpa silau putih polos. |
| **Aksen Merah `#F03837`** | Menciptakan satu titik henti visual yang tegas bagi hierarki aksi dan penanda indeks tanpa mengacaukan palet netral. |
| **Font Display Oswald** | Proporsi tebal dan sempit memungkinkan kata `PORTFOLIO` mendominasi lebar masthead secara editorial tanpa memakan tinggi layar berlebih. |
| **Font Body IBM Plex Sans** | Menjaga keterbacaan paragraf panjang dan data portofolio pada kontras tinggi di layar gelap. |
| **Garis Pembatas Tipis `1px`** | Menggantikan kotak kartu berbayangan dan membagi grid asimetris Bootstrap 5 seperti tata letak majalah cetak. |
| **Sudut Siku `0px`** | Menegaskan estetika Brutalist dan membedakan tombol, input, serta bingkai foto dari desain template AI serba *pill-rounded*. |
| **Bootstrap 5 `g-0` Grid** | Memudahkan penyusunan komposisi 3 kolom asimetris di desktop yang otomatis *reflow* bersih ke tablet dan ponsel. |
| **Kontras Terukur (`contrast-check.py`)** | Menjamin seluruh teks utama, sekunder, aksen merah, dan border kontrol memenuhi standar aksesibilitas WCAG AA. |

---

## 11. Kebutuhan Konfirmasi Sebelum Coding Dimulai

Sesuai aturan **R-23** dan **R-38** agar tidak ada konten fiktif yang menyamar sebagai data nyata, sebelum fase implementasi kode dimulai, pemilik portofolio perlu menyiapkan atau mengonfirmasi:
1. **Identitas Pribadi:** Nama lengkap, peran/spesialisasi utama, universitas/lokasi, dan bio singkat nyata.
2. **Foto Profil:** File gambar potret asli untuk ditempatkan di `assets/images/` (jika belum ada saat coding dimulai, akan dipakai bingkai placeholder eksplisit berlabel `[PORTRAIT PLACEHOLDER]`).
3. **Daftar Proyek Nyata:** Judul proyek, tahun, peran, teknologi, deskripsi singkat, serta tautan repositori/demo yang benar-benar ada.
4. **Kontak & Tautan Aktif:** Alamat email, GitHub, LinkedIn, atau media sosial yang aktif.
