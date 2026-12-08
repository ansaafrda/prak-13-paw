# Bagian 3 No 3 — Dua risiko terbesar fitur AI untuk tema UTS + pengendaliannya

Tema website UTS saya: Resep Masakan Nusantara. Fitur AI-nya: ringkasan deskripsi resep dan saran kategori otomatis.

## Risiko 1: Model mengarang isi resep (halusinasi)

Model bahasa bisa menulis bahan atau langkah yang salah — misalnya menambahkan bahan yang tidak ada di resep asli, atau mengubah takaran. Pengguna yang mengikuti resep itu bisa gagal memasak, dan yang lebih berbahaya, bahan pengganti yang ditulis model bisa memicu alergi.

**Pengendalian:**

- Setiap hasil AI diberi label jelas **"Dibuat AI"** dan catatan "periksa sebelum dipakai".
- Hasil ringkasan bisa diedit pengguna sebelum disimpan — tidak ada hasil AI yang tersimpan otomatis ke koleksi.
- Ringkasan hanya dibuat dari deskripsi yang ditulis pengguna sendiri, bukan dari ingatan model tentang resep.

## Risiko 2: Data pengguna terkirim ke penyedia AI luar

Deskripsi resep yang diketik pengguna dikirim ke layanan AI untuk diproses. Bila layanan itu berada di luar server kampus, isi resep (dan kemungkinan data pribadi yang tertulis di dalamnya) keluar dari kendali kampus dan bisa disimpan atau dipakai melatih model oleh penyedia.

**Pengendalian:**

- Kunci API penyedia hanya disimpan di berkas `.env` di server, tidak pernah di-commit dan tidak pernah dikirim ke browser.
- Mode utama memakai **Ollama lokal** (model berjalan di server sendiri), sehingga teks tidak keluar dari server.
- Jangan mengirim data pribadi (nama, alamat, nomor telepon) ke endpoint ringkas; validasi panjang teks membatasi apa yang bisa dikirim.
