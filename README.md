# FokusBelajar PJJ

> Aplikasi web untuk membantu mahasiswa PJJ (Pendidikan Jarak Jauh) belajar fokus dengan teknik Pomodoro, rekomendasi AI, dan tools produktivitas.

![Version](https://img.shields.io/badge/version-1.0.0-blue)
![License](https://img.shields.io/badge/license-MIT-green)
![Status](https://img.shields.io/badge/status-active-brightgreen)

---

## 📋 Daftar Isi

- [Fitur Utama](#fitur-utama)
- [Teknologi](#teknologi)
- [Struktur Project](#struktur-project)
- [Cara Penggunaan](#cara-penggunaan)
- [Halaman-Halaman](#halaman-halaman)
- [Kriteria Pendidikan](#kriteria-pendidikan)
- [Tim Pengembang](#tim-pengembang)
- [Lisensi](#lisensi)

---

## 🎯 Fitur Utama

### 1. **Rencana Belajar Interaktif**
- Form untuk menetapkan target belajar harian
- Input nama, kelas/prodi, target, durasi, waktu mulai
- Identifikasi tingkat distraksi dan hambatan utama
- **AI Rule-Based** memberikan rekomendasi metode belajar otomatis
- Data disimpan di browser (LocalStorage)

### 2. **Timer Pomodoro**
- Timer 25 menit untuk fokus maksimal
- Tombol Start, Pause, Reset
- Checklist untuk 3 target belajar
- Dapat disesuaikan durasi: 25/50/75 menit

### 3. **Audio Fokus**
- Tiga pilihan audio latar:
  - 🎵 **Lofi Study** - Musik santai untuk fokus ringan
  - 🔊 **White Noise** - Noise masking untuk lingkungan bising
  - 🌧️ **Rain Ambience** - Suasana hujan yang menenangkan
- Kontrol volume setiap audio terpisah

### 4. **Video Panduan**
- Link ke video pembelajaran belajar efektif
- Ringkasan konten dalam teks

### 5. **AI Rekomendasi (Rule-Based)**
Sistem memberikan saran berdasarkan:
```
IF tingkat_distraksi = TINGGI 
  THEN rekomendasi = "Pomodoro 25 menit"

IF durasi > 50 menit 
  THEN rekomendasi = "Deep Work"

IF hambatan = NOTIFIKASI 
  THEN saran = "Aktifkan mode fokus + matikan HP"
```

---

## 🛠️ Teknologi

| Teknologi | Versi | Keterangan |
|-----------|-------|-----------|
| **HTML5** | 5.0 | Struktur semantik halaman |
| **CSS3** | 3.0 | Styling responsif + grid/flexbox |
| **JavaScript** | ES5+ | Interaktivitas form & timer |
| **LocalStorage** | API | Penyimpanan data di browser |

---

## 📁 Struktur Project

```
fokusbelajar/
├── index.html                    # Halaman beranda
├── rencana.html                  # Form rencana belajar + AI output
├── timer.html                    # Pomodoro timer interaktif
├── audio.html                    # Audio fokus pilihan
├── video.html                    # Video panduan pembelajaran
├── tentang.html                  # Profil pembuat & tujuan
├── kontak.html                   # Form feedback pengguna
├── DOKUMENTASI_KRITERIA.md       # Dokumentasi kriteria pembelajaran
│
├── /assets/
│   ├── /css/
│   │   └── style.css             # CSS utama (5 selector: elemen, class, id, attr, pseudo)
│   ├── /js/
│   │   └── app.js                # JavaScript interaktivitas
│   ├── /audio/
│   │   ├── lofi.mp3              # Audio lofi study
│   │   ├── white-noise.mp3       # Audio white noise
│   │   └── rain.mp3              # Audio rain ambience
│   └── /video/
│       └── panduan.mp4           # Video panduan belajar
│
└── README.md                     # File ini
```

---

## 🚀 Cara Penggunaan

### 1. Setup Lokal
```bash
# Clone repository
git clone https://github.com/Askarastudio/fokusbelajar.git
cd fokusbelajar

# Buka file index.html di browser (tidak perlu server)
# Klik 2x pada fokusbelajar/index.html
```

### 2. Navigasi Website
1. **Beranda** → Penjelasan ringkas fitur
2. **Rencana** → Isi form, AI akan merekomendasikan metode
3. **Pomodoro** → Jalankan timer 25 menit
4. **Audio** → Pilih suara latar yang cocok
5. **Video** → Tonton panduan belajar efektif
6. **Tentang** → Profil pembuat
7. **Kontak** → Isi form feedback

### 3. Menggunakan Rencana Belajar
1. Isi form dengan data lengkap
2. Klik **Submit**
3. Lihat hasil + rekomendasi AI di bagian bawah
4. Data otomatis tersimpan di browser

### 4. Menggunakan Timer
1. Masuk halaman Pomodoro
2. Klik **Start** untuk mulai timer 25 menit
3. Gunakan **Pause** untuk berhenti sementara
4. Klik **Reset** untuk ulang dari awal
5. Centang checklist saat mencapai target

---

## 📄 Halaman-Halaman Utama

| Halaman | URL | Fungsi |
|---------|-----|--------|
| Beranda | `index.html` | Pengenalan aplikasi & ringkasan fitur |
| Rencana Belajar | `rencana.html` | Form input + AI rekomendasi |
| Timer Pomodoro | `timer.html` | Timer 25 menit interaktif |
| Audio Fokus | `audio.html` | 3 pilihan audio latar |
| Video Panduan | `video.html` | Video pembelajaran & tips |
| Tentang | `tentang.html` | Profil pembuat aplikasi |
| Kontak | `kontak.html` | Form feedback pengguna |

---

## 📚 Kriteria Pendidikan

### ✅ Persyaratan Tugas Yang Dipenuhi

#### 1. **Form pada HTML**
- Input text: nama, kelas
- Textarea: target belajar
- Select: durasi belajar
- Radio: tingkat distraksi
- Checkbox: hambatan utama
- Button: submit & reset

#### 2. **Elemen Semantik HTML**
- `<header>` - Bagian atas halaman
- `<nav>` - Menu navigasi
- `<main>` - Konten utama
- `<section>` - Bagian konten
- `<article>` - Konten artikel
- `<aside>` - Tips sampingan
- `<footer>` - Bagian bawah

#### 3. **Menampilkan Video HTML**
- File video lokal: `<video controls>`
- YouTube link eksternal: `<a href="...">`

#### 4. **Menambahkan Audio HTML**
- 3 player audio dengan `<audio controls>`
- Path: `assets/audio/lofi.mp3`, `white-noise.mp3`, `rain.mp3`

#### 5. **Project Web Pribadi**
- Nama: **FokusBelajar PJJ**
- Konten bermanfaat: membantu belajar fokus
- Fitur unik: AI rule-based rekomendasi

#### 6. **Pengenalan Dasar CSS**
- CSS Variables (`:root`)
- Box Model (padding, margin, border)
- Flexbox & Grid layout
- Media query (responsive)
- Gradient & transitions

#### 7. **5 Macam Selector CSS**
1. **Element Selector**: `header {}`, `body {}`
2. **Class Selector**: `.card {}`, `.button {}`
3. **ID Selector**: `#hero {}`, `#timer-display {}`
4. **Attribute Selector**: `input[type="time"] {}`, `a[target="_blank"] {}`
5. **Pseudo-Class/Element**: `a:hover {}`, `.tagline::before {}`

#### 8. **JavaScript Interaktif**
- Form handling & validation
- LocalStorage untuk persist data
- Timer dengan setInterval
- DOM manipulation
- Event listeners

#### 9. **AI Rule-Based**
```javascript
// Contoh logika AI
if (distraksi === "tinggi") {
  rekomendasi = "Pomodoro 25 menit";
}
if (durasi > 50) {
  rekomendasi = "Deep Work";
}
// Dan seterusnya...
```

---

## 👥 Tim Pengembang

### Pembuat Utama

- **👤 Rifqi Kurniansyah**
  - NIM: `220101010105`
  - Program: PJJ S1 Sistem Informasi
  - Role: Frontend Developer & Project Lead

- **👤 Muhamad Chairul Anwar**
  - NIM: `230101010038`
  - Program: PJJ S1 Sistem Informasi
  - Role: Frontend Developer & UI Designer

**Kelas:** Programan Web  
**Institusi:** Universitas XXXX  
**Tahun:** 2026  

---

## 💡 Inspirasi & Tujuan

FokusBelajar PJJ dibuat untuk mengatasi masalah umum mahasiswa PJJ:

1. **Distraksi HP** - Audio & timer membantu fokus tanpa gangguan
2. **Tidak Ada Jadwal** - Form rencana membuat target terstruktur
3. **Kebiasaan Menunda** - Target kecil + metode tepat mendorong action
4. **Kurang Motivasi** - AI rekomendasi personalized meningkatkan efisiensi

---

## 📖 Dokumentasi Lengkap

Lihat file `DOKUMENTASI_KRITERIA.md` untuk penjelasan detail tentang:
- Setiap kriteria pengembangan
- Code examples & best practices
- Implementasi CSS selector
- Logika JavaScript

---

## 📞 Kontak & Support

Isi form **Kontak** di halaman untuk:
- Melaporkan bug
- Memberikan saran fitur
- Meminta audio/video tambahan
- Feedback umum

---

## 📜 Lisensi

MIT License - Bebas untuk digunakan dan dimodifikasi dengan menyertakan credit.

```
Copyright (c) 2026 Rifqi Kurniansyah & Muhamad Chairul Anwar

Permission is hereby granted, free of charge, to any person obtaining a copy
of this software and associated documentation files (the "Software"), to deal
in the Software without restriction, including without limitation the rights
to use, copy, modify, merge, publish, distribute, sublicense, and/or sell
copies of the Software, and to permit persons to whom the Software is
furnished to do so, subject to the following conditions:

The above copyright notice and this permission notice shall be included in all
copies or substantial portions of the Software.
```

---

## 🎉 Terima Kasih

Terima kasih telah menggunakan FokusBelajar PJJ. Semoga membantu Anda belajar lebih fokus dan konsisten!

**Belajar Fokus 25 Menit, Konsisten Tiap Hari.** ✨

---

**Last Updated:** February 15, 2026  
**Repository:** [github.com/Askarastudio/fokusbelajar](https://github.com/Askarastudio/fokusbelajar)
