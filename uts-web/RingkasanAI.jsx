import { useRef, useState } from 'react'

const API_URL = import.meta.env.VITE_API_RINGKAS_URL ?? 'http://127.0.0.1:8002'

// Peta kategori API -> nilai option di form Tambah UTS.
const PETA_KATEGORI = {
  'Makanan Utama': 'Makanan',
  Kudapan: 'Kudapan',
  Sambal: 'Sambal',
  Minuman: 'Minuman',
}

/**
 * RingkasanAI dipakai di halaman Tambah Resep UTS.
 *
 * Pengguna menulis deskripsi resep, menekan "Ringkas & sarankan kategori",
 * lalu komponen memanggil POST /ringkas dan menampilkan ringkasan 1-3 poin
 * beserta saran kategori. Hasil berlabel "Dibuat AI" dan bisa diedit;
 * saran kategori diteruskan ke form lewat onSaranKategori (keputusan akhir
 * tetap di tangan pengguna).
 */
export default function RingkasanAI({ onSaranKategori }) {
  const [deskripsi, setDeskripsi] = useState('')
  const [memuat, setMemuat] = useState(false)
  const [status, setStatus] = useState('')
  const [hasil, setHasil] = useState(null)
  const [hasilEdit, setHasilEdit] = useState('')
  const [galat, setGalat] = useState('')
  const pengendali = useRef(null)

  async function ringkas() {
    setGalat('')
    setHasil(null)
    setMemuat(true)
    setStatus('Meringkas... perkiraan 5-10 detik.')
    pengendali.current = new AbortController()
    try {
      const resp = await fetch(`${API_URL}/ringkas`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ teks: deskripsi }),
        signal: pengendali.current.signal,
      })
      if (resp.status === 502) {
        setGalat('Layanan AI sedang bermasalah (502). Coba lagi sebentar lagi.')
        return
      }
      if (!resp.ok) {
        const data = await resp.json().catch(() => ({}))
        setGalat(data.detail?.[0]?.msg || `Gagal (${resp.status}).`)
        return
      }
      const data = await resp.json()
      setHasil(data)
      setHasilEdit(data.poin.map((p) => `- ${p}`).join('\n'))
      onSaranKategori?.(PETA_KATEGORI[data.kategori] ?? data.kategori)
    } catch (e) {
      if (e.name === 'AbortError') {
        setStatus('Dibatalkan.')
      } else {
        setGalat('Tidak dapat terhubung ke server ringkas. Periksa apakah API berjalan.')
      }
    } finally {
      setMemuat(false)
      if (pengendali.current?.signal.aborted) setStatus('Dibatalkan.')
      else setStatus('')
    }
  }

  return (
    <section>
      <label htmlFor="deskripsi">Deskripsi resep</label>
      <textarea
        id="deskripsi"
        value={deskripsi}
        onChange={(e) => setDeskripsi(e.target.value)}
        rows={5}
        placeholder="Tulis deskripsi resep di sini (minimal 50 karakter)..."
      />
      <p>{deskripsi.length} karakter</p>
      <div style={{ display: 'flex', gap: '0.5rem' }}>
        <button type="button" onClick={ringkas} disabled={memuat || deskripsi.length < 50}>
          {memuat ? 'Meringkas...' : 'Ringkas & sarankan kategori'}
        </button>
        {memuat && (
          <button type="button" onClick={() => pengendali.current?.abort()}>
            Batal
          </button>
        )}
      </div>
      {status && <p role="status">{status}</p>}
      {galat && <p role="alert">{galat}</p>}
      {hasil && (
        <div>
          <h3>
            Ringkasan{' '}
            <span style={{ fontSize: '0.8rem', border: '1px solid', padding: '0.1rem 0.4rem' }}>
              Dibuat AI
            </span>
          </h3>
          <p>Hasil ini dibuat AI — periksa dan ubah seperlunya sebelum dipakai.</p>
          <textarea value={hasilEdit} onChange={(e) => setHasilEdit(e.target.value)} rows={4} style={{ width: '100%' }} />
          <p>
            Saran kategori: <strong>{hasil.kategori}</strong> (sudah diisi ke form di atas, masih bisa diubah)
          </p>
        </div>
      )}
    </section>
  )
}
