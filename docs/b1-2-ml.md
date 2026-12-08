# Bagian 1 No 2 — Fitur ML: saran kategori otomatis untuk resep baru

## Jenis tugas

**Klasifikasi multi-kelas** (multi-class classification): setiap resep baru dimasukkan ke tepat satu dari empat kategori yang sudah ada.

## Masukan (input)

Teks resep yang ditulis pengguna di form tambah resep:

- judul resep (mis. "Seblak Bandung"),
- deskripsi singkat resep,
- daftar bahan (mis. "kerupuk, kencur, cabai").

Ketiga teks itu digabung menjadi satu teks masukan untuk model.

## Keluaran (output)

- Satu kategori dari empat pilihan: **Makanan Utama**, **Kudapan**, **Sambal**, atau **Minuman**.
- **Skor keyakinan** (confidence) 0 sampai 1, yaitu seberapa yakin model terhadap kategori pilihannya. Skor ini penting: kalau skornya rendah, aplikasi tidak boleh langsung menetapkan kategori (lihat B1-3).
