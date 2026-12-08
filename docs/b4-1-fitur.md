# Bagian 4 No 1 — Fitur AI yang cocok dengan tema UTS

## Fitur yang saya pilih

**Ringkasan deskripsi resep + saran kategori otomatis** pada halaman Tambah Resep website UTS.

Saat pengguna menulis deskripsi resep baru, ia bisa menekan tombol "Ringkas & sarankan kategori". Aplikasi mengirim deskripsi itu ke endpoint `POST /ringkas`, lalu menampilkan ringkasan 1-3 poin dan saran kategori (salah satu dari Makanan Utama, Kudapan, Sambal, Minuman). Hasilnya berlabel "Dibuat AI", bisa diedit, dan saran kategori mengisi dropdown kategori di form — keputusan akhir tetap di tangan pengguna.

## Alasan memilih fitur ini

1. **Menyelesaikan masalah nyata di UTS**: pengguna sering menulis deskripsi panjang dan ragu memilih kategori. Ringkasan membantu pembaca memahami resep dengan cepat, dan saran kategori mengurangi salah pilih.
2. **Menghubungkan semua yang dipelajari di P13**: memakai endpoint `/ringkas` yang sama dari Bagian 2, antarmuka jujur (label AI, bisa diedit, tombol Batal) dari Bagian 3, dan pengendalian risiko dari B3-3.
3. **Aman bila model salah**: kategori hanya saran (lihat B1-3), ringkasan bisa diedit, dan tidak ada yang tersimpan otomatis.

## Hubungan dengan Bagian 1

Fitur ini adalah gabungan dari dua jawaban Bagian 1:

- **B1-1 / B1-2 (fitur ML)**: saran kategori otomatis adalah klasifikasi multi-kelas — masukannya judul + deskripsi + bahan resep, keluarannya satu dari 4 kategori beserta skor keyakinan.
- **B1-3 (keyakinan rendah)**: bila keyakinan model di bawah 0,6, saran kategori tidak ditetapkan otomatis; aplikasi menampilkan "kategori tidak yakin" dan meminta pengguna memilih manual.
