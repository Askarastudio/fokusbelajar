# Dokumentasi Kriteria FokusBelajar PJJ

Dokumen ini menjelaskan implementasi kriteria pembuatan website di setiap file HTML dan CSS.

---

## 1. FORM PADA HTML

**Lokasi:** `rencana.html`, `kontak.html`

### File: rencana.html
```html
<!-- FORM BELAJAR: Menggunakan elemen <form> dengan beberapa tipe input -->
<form id="rencana-form">
  <input type="text" name="nama" />           <!-- Input text untuk nama -->
  <textarea name="target" />                   <!-- Input textarea untuk paragraf -->
  <select name="durasi">                       <!-- Select dropdown untuk pilihan -->
    <option value="25">25 menit</option>      <!-- Option dalam dropdown -->
  </select>
  <input type="time" name="mulai" />          <!-- Input time untuk jam -->
  <input type="radio" name="distraksi" />     <!-- Radio button untuk pilihan tunggal -->
  <input type="checkbox" name="hambatan" />   <!-- Checkbox untuk pilihan ganda -->
  <button type="submit">Submit</button>        <!-- Tombol submit -->
</form>
```

### File: kontak.html
```html
<!-- FORM KONTAK: Form untuk feedback pengguna -->
<form id="kontak-form">
  <input type="text" name="nama" />           <!-- Input nama -->
  <input type="email" name="email" />         <!-- Input email dengan validasi -->
  <select name="kategori" />                  <!-- Dropdown kategori -->
  <textarea name="pesan" />                   <!-- Textarea untuk pesan panjang -->
  <button type="submit">Kirim</button>
</form>
```

---

## 2. ELEMEN SEMANTIK PADA HTML

**Lokasi:** Semua file HTML (index.html, rencana.html, timer.html, audio.html, video.html, tentang.html, kontak.html)

Setiap halaman menggunakan struktur semantik standar:

```html
<!-- HEADER SEMANTIK: Judul utama website -->
<header class="container">
  <h1>Judul Website</h1>
  <p class="tagline">Tagline deskriptif</p>
</header>

<!-- NAV SEMANTIK: Menu navigasi utama -->
<nav aria-label="Menu utama">
  <ul>
    <li><a href="#">Link</a></li>
  </ul>
</nav>

<!-- MAIN SEMANTIK: Konten utama halaman -->
<main class="container">
  
  <!-- SECTION SEMANTIK: Bagian konten terpisah -->
  <section>
    
    <!-- ARTICLE SEMANTIK: Konten artikel independen -->
    <article class="card">
      <h3>Judul Artikel</h3>
      <p>Isi artikel...</p>
    </article>
  </section>

  <!-- ASIDE SEMANTIK: Konten sampingan/tips -->
  <aside class="aside-tip">
    <strong>Tips:</strong> Informasi tambahan
  </aside>
</main>

<!-- FOOTER SEMANTIK: Bagian bawah website -->
<footer>
  <p>&copy; 2026 FokusBelajar PJJ.</p>
</footer>
```

---

## 3. MENAMPILKAN VIDEO PADA HTML

**Lokasi:** `video.html`

### Pilihan 1: Video Lokal
```html
<!-- VIDEO LOKAL: Memutar file video dari folder assets -->
<video controls width="100%" src="assets/video/panduan.mp4"></video>
<!-- Atribut:
     - controls: Tampilkan tombol play/pause/volume
     - width: Lebar video responsif
     - src: Path ke file video
-->
```

### Pilihan 2: Video YouTube Link
```html
<!-- VIDEO YOUTUBE LINK: Link eksternal ke YouTube -->
<a href="https://www.youtube.com/watch?v=od-XYTEQJYg" target="_blank">
  Klik di sini → Buka video di YouTube
</a>
<!-- target="_blank": Buka di tab baru -->
```

---

## 4. MENAMBAHKAN AUDIO PADA HTML

**Lokasi:** `audio.html`

```html
<!-- AUDIO FOKUS: Tiga pilihan audio menggunakan <audio> element -->

<!-- Audio 1: Lofi Study -->
<audio controls src="assets/audio/lofi.mp3"></audio>
<!-- Atribut:
     - controls: Tampilkan player audio dengan tombol play/pause/volume
     - src: Path ke file audio mp3
-->

<!-- Audio 2: White Noise -->
<audio controls src="assets/audio/white-noise.mp3"></audio>

<!-- Audio 3: Rain Ambience -->
<audio controls src="assets/audio/rain.mp3"></audio>

<!-- Catatan: Pengguna bisa play/pause setiap audio terpisah -->
```

---

## 5. PEMBUATAN PROJECT WEB PRIBADI DENGAN HTML

**Nama Project:** FokusBelajar PJJ
**Tujuan:** Web edukasi untuk membantu mahasiswa PJJ belajar fokus

### Struktur Folder (Kepribadian Project):
```
/fokusbelajar/
  ├── index.html           <!-- Halaman personal beranda -->
  ├── rencana.html         <!-- Feature utama: form rencana belajar -->
  ├── timer.html           <!-- Feature: Pomodoro timer interaktif -->
  ├── audio.html           <!-- Feature: Audio fokus pilihan -->
  ├── video.html           <!-- Feature: Video panduan pembelajaran -->
  ├── tentang.html         <!-- Halaman profil pembuat (PERSONAL) -->
  ├── kontak.html          <!-- Form kontak feedback pengguna -->
  └── /assets/
      ├── /css/style.css   <!-- Styling utama -->
      ├── /js/app.js       <!-- Logika interaktif -->
      ├── /audio/          <!-- File audio lokal -->
      └── /video/          <!-- File video lokal -->
```

### Konten Personal:
```html
<!-- PROFIL PEMBUAT: Halaman tentang.html -->
<h2>Profil</h2>
<p><strong>Rifqi Kurniansyah</strong> - Mahasiswa SI501 (220101010105)</p>
<p><strong>Muhamad Chairul Anwar</strong> - Mahasiswa PJJ (230101010038)</p>
<p>Aplikasi ini dibuat kelompok kelas Programan Web...</p>

<!-- TUJUAN PROJECT: Menjelaskan purpose website -->
<h3>Tujuan Web</h3>
<p>Menjadi teman belajar harian yang sederhana, fokus, dan rapi.</p>
```

---

## 6. PENGENALAN DASAR CSS

**Lokasi:** `assets/css/style.css`

CSS digunakan untuk styling dan layout dengan konsep:

### Variabel CSS (Custom Properties):
```css
/* VARIABEL CSS: Mendefinisikan warna dan ukuran yang reusable */
:root {
  --ink: #0d1b2a;        /* Warna utama gelap -->
  --sea: #1b4965;        <!-- Warna aksen biru -->
  --mint: #60d394;       <!-- Warna aksen hijau -->
  --sun: #f4d35e;        <!-- Warna aksen kuning -->
}
```

### Box Model & Layout:
```css
/* BOX MODEL: Padding, margin, border, width -->
.card {
  padding: 20px;         /* Ruang dalam element -->
  margin: 0 auto;        /* Ruang luar element -->
  border: 1px solid;     /* Garis border -->
  border-radius: 16px;   /* Sudut melengkung -->
}

/* LAYOUT FLEXBOX: Mengatur posisi item -->
.grid {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(220px, 1fr));
  gap: 20px;             /* Jarak antar item -->
}

/* MEDIA QUERY: Responsive design untuk mobile -->
@media (max-width: 720px) {
  nav ul {
    flex-wrap: wrap;
  }
}
```

---

## 7. 5 MACAM SELECTOR PADA CSS

**Lokasi:** `assets/css/style.css`

### Selector 1: SELECTOR ELEMEN (Element Selector)
```css
/* Menargetkan elemen HTML berdasarkan tag -->
body {
  color: var(--ink);
  background: radial-gradient(circle at top, #e7f2ff, #ffffff 45%);
}

header {
  padding: 32px 0 0;
}
```

### Selector 2: SELECTOR CLASS (Class Selector)
```css
/* Menargetkan elemen dengan class menggunakan . -->
.card {
  background: var(--card);
  border-radius: 16px;
  padding: 20px;
  box-shadow: var(--shadow);
}

.button {
  padding: 12px 20px;
  background: var(--sea);
  color: #ffffff;
}
```

### Selector 3: SELECTOR ID (ID Selector)
```css
/* Menargetkan elemen dengan ID unik menggunakan # */
#hero {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(260px, 1fr));
  gap: 24px;
  align-items: center;
}
```

### Selector 4: SELECTOR ATRIBUT (Attribute Selector)
```css
/* Menargetkan elemen berdasarkan atribut HTML */
input[type="time"] {
  background: #ffffff;
}

input[type="text"] {
  width: 100%;
  padding: 10px 12px;
  border: 1px solid rgba(13, 27, 42, 0.2);
}

a[target="_blank"] {
  /* Style untuk link yang buka di tab baru */
}
```

### Selector 5: PSEUDO-CLASS & PSEUDO-ELEMENT
```css
/* PSEUDO-CLASS: State interaktif yang terjadi saat user melakukan aksi */
a:hover {
  color: var(--sea);        /* Warna berubah saat di-hover -->
}

button:hover {
  transform: translateY(-2px);  /* Efek naik saat di-hover -->
  box-shadow: 0 10px 20px rgba(27, 73, 101, 0.2);
}

/* PSEUDO-ELEMENT: Membuat elemen baru dengan CSS */
.tagline::before {
  content: "• ";            /* Menambah bullet point -->
}
```

---

## RINGKASAN IMPLEMENTASI

| Kriteria | File | Contoh |
|----------|------|--------|
| Form HTML | rencana.html, kontak.html | `<form>`, `<input>`, `<textarea>`, `<select>` |
| Elemen Semantik | Semua .html | `<header>`, `<nav>`, `<main>`, `<section>`, `<article>`, `<aside>`, `<footer>` |
| Video HTML | video.html | `<video>`, `<a>` ke YouTube |
| Audio HTML | audio.html | `<audio controls>` |
| Project Web Pribadi | Keseluruhan | Profil pembuat, tujuan, fitur unik |
| CSS Dasar | style.css | Variabel, box model, flexbox, grid, media query |
| Selector 1 (Elemen) | style.css | `body {}`, `header {}` |
| Selector 2 (Class) | style.css | `.card {}`, `.button {}` |
| Selector 3 (ID) | style.css | `#hero {}` |
| Selector 4 (Atribut) | style.css | `input[type="time"] {}` |
| Selector 5 (Pseudo) | style.css | `a:hover {}`, `.tagline::before {}` |

---

## AI BONUS

**Lokasi:** `app.js`

Website juga mengimplementasikan **Rule-Based AI** yang:
- Menganalisis input: distraksi, durasi, hambatan, waktu mulai
- Memberikan rekomendasi metode belajar otomatis
- Menyarankan aksi cepat berdasarkan kondisi pengguna

