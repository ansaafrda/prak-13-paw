# Bagian 1 No 3 — Apa yang ditampilkan bila keyakinan model rendah

Saya memakai ambang keyakinan **0,6**. Bila skor keyakinan model di bawah 0,6, aplikasi **tidak menetapkan kategori secara otomatis**.

Yang ditampilkan aplikasi:

1. Pesan jujur di dekat kolom kategori: **"Kategori tidak yakin — silakan pilih sendiri."**
2. Kategori dengan skor tertinggi tetap ditampilkan, tetapi hanya sebagai **saran** (pilihan yang sudah terpilih di dropdown, masih bisa diubah), bukan keputusan final.
3. Pengguna wajib memilih kategori secara manual sebelum menyimpan resep.

Alasan saya: kategori yang salah membuat resep sulit ditemukan lewat filter, dan pengguna lebih tahu isi resepnya sendiri daripada model yang ragu-ragu. Lebih baik meminta satu klik tambahan daripada menyimpan kategori yang salah secara diam-diam.
