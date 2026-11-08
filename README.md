# 📖 Mushaf Digital - Web-Based Quran & Digital Notebook

Aplikasi Mushaf Digital modern, responsif, dan kaya fitur yang dirancang khusus untuk kenyamanan membaca Al-Qur'an, tadabbur, dan pencatatan kajian secara mandiri. Mengusung konsep **Local-First Storage** untuk menjamin privasi pengguna 100% aman tanpa penyimpanan server eksternal.

---

## ✨ Fitur Unggulan

1. **Navigasi Presisi Juz & Surah (1-30)**
   * Dilengkapi daftar 114 surah lengkap dengan filter pencarian cepat (Makkiyah, Madaniyah, Juz 'Amma, dan Pilihan Juz 1-30).
   * Tombol *Lanjut Baca Terakhir* otomatis menyimpan posisi ayat beserta informasi Juz-nya.

2. **Peta Kandungan (Mapping Tematik)**
   * Setiap surah dilengkapi ringkasan tema dan kandungan utama untuk mendalami pesan dan hikmah ayat-ayat Al-Qur'an.

3. **Audio Qari Pilihan Berkualitas Tinggi**
   * Dukungan pemutaran audio murottal dari Qari terkemuka (Mishary Rashid Al-Afasy, Abdurrahman As-Sudais, Abdul Muhsin Al-Qasim, dan Ibrahim Al-Dossari).

4. **Regulasi Tampilan Kustomisasi Fleksibel**
   * Pilihan font Arab berkualitas (Scheherazade New, Amiri, Noto Naskh, dan Lateef).
   * Pengatur ukuran font dinamis (`A-` / `A+`) dan tombol toggle sembunyikan/tampilkan terjemahan.

5. **📝 Catatan Digital Interaktif (Canvas & Ketik)**
   * Lembaran kertas bergaris (*ruled parchment paper*) yang mendukung mode ketik teks dan tulis tangan (*drawing/pen* dengan `PointerEvents` ultra-responsif).
   * Dilengkapi fitur penghapus, pemilihan warna tinta, pembersihan kanvas, serta tombol cetak/simpan ke format **PDF**.

6. **🔒 100% Privacy & Zero Ads**
   * Berbasis arsitektur lokal (`localStorage`) dan teknologi standar **PWA (Progressive Web App)**. Tanpa iklan, tanpa pelacak, dan bebas dari risiko *browser redirection* atau *malware*.

---

## 🛠️ Teknologi yang Digunakan

* **HTML5 & CSS3** (Responsive Flexbox & Grid Design)
* **Vanilla JavaScript (ES6+)** tanpa *dependency* library berat agar performa ringan dan optimal.
* **HTML5 Canvas API** untuk modul Catatan Digital.
* **eQuran API (`equran.id`)** sebagai sumber data teks dan audio Al-Qur'an resmi.

---

## 🚀 Cara Menjalankan (Development / Local)

Aplikasi ini berjalan secara *client-side* murni, sehingga tidak memerlukan *backend server* atau instalasi *Node.js* yang rumit:

1. Clone atau unduh repositori ini ke komputer/laptop kamu:
   ```bash
   git clone [https://github.com/username/mushaf-digital.git](https://github.com/username/mushaf-digital.git)
