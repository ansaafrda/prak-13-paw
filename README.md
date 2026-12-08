# Praktikum 13 — AI pada Aplikasi Web

Annisa Afrida, NIM 124140121 (IF25-22014 Pengembangan Aplikasi Web, ITERA).
A = 1 (digit terakhir NIM), B = 2 (digit kedua dari belakang).

Fitur ringkas pengumuman: endpoint FastAPI yang memanggil model bahasa
(kunci aman di `.env`, keluaran JSON divalidasi Pydantic), lalu antarmuka
Next.js dengan keadaan memuat, tombol Batal, label AI, dan hasil yang bisa diedit.

Tugas di https://kuliah.mhabibalgifari.web.id/sesi/60, deadline 10 Des 2026 00.00.
Setiap soal punya commit sendiri; tautan commit tiap soal ada di jawaban tugas di portal.

## Struktur

- `main.py` — API Ringkas (POST /ringkas, POST /umpan-balik)
- `web/app/ringkas/page.js` — halaman Ringkas (Next.js)
- `uts-web/` — komponen React untuk website UTS (saran kategori + ringkasan deskripsi)
- `docs/` — bukti uji tiap soal
- `124140121_TUGAS4_PEMWEB.pdf` — laporan Bagian 4 No 4
