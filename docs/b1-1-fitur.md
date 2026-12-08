# Bagian 1 No 1 — Dua fitur website UTS: mana yang cocok untuk ML, mana yang cukup aturan biasa

Website UTS saya adalah koleksi **Resep Masakan Nusantara** (12 resep, kategori: Makanan Utama, Kudapan, Sambal, Minuman).

## Cocok untuk machine learning: saran kategori otomatis untuk resep baru

Saat pengguna menambah resep baru lewat form, saya ingin aplikasi menyarankan kategorinya secara otomatis dari tulisan resep itu sendiri. Ini cocok untuk ML karena aturannya tidak bisa saya tulis satu per satu: kata-kata dalam judul, deskripsi, dan bahan resep sangat beragam, dan hubungan antara kata dan kategori hanya terlihat setelah melihat banyak contoh. Model klasifikasi belajar dari 12 resep yang sudah ada (plus contoh tambahan), lalu menebak kategori resep baru yang belum pernah dilihat.

## Cukup aturan biasa: filter dan pencarian resep berdasarkan kategori dan daerah asal

Untuk menampilkan resep berdasarkan kategori atau daerah asal, saya tidak butuh ML sama sekali. Aturannya sudah pasti dan tidak berubah: tampilkan resep yang kolom `kategori`-nya sama persis dengan pilihan pengguna, atau yang kolom `daerah_asal`-nya mengandung kata kunci pencarian. Pencocokan persis seperti ini cepat, hasilnya selalu bisa dijelaskan ("resep ini tampil karena kategorinya Kudapan"), dan tidak pernah salah menebak — berbeda dengan model ML yang selalu punya peluang salah.
