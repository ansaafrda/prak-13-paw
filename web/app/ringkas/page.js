"use client";
import { useRef, useState } from "react";

const API_URL = process.env.NEXT_PUBLIC_API_URL || "http://127.0.0.1:8002";

export default function Ringkas() {
  const [teks, setTeks] = useState("");
  const [memuat, setMemuat] = useState(false);
  const [status, setStatus] = useState("");
  const [hasil, setHasil] = useState(null);
  const [galat, setGalat] = useState("");
  const [hasilEdit, setHasilEdit] = useState("");
  const pengendali = useRef(null);

  async function ringkas() {
    setGalat("");
    setHasil(null);
    setMemuat(true);
    setStatus("Meringkas... perkiraan 5-10 detik.");
    pengendali.current = new AbortController();
    try {
      const resp = await fetch(`${API_URL}/ringkas`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ teks }),
        signal: pengendali.current.signal,
      });
      if (resp.status === 502) {
        setGalat("Layanan AI sedang bermasalah (502). Coba lagi sebentar lagi.");
        return;
      }
      if (resp.status === 429) {
        setGalat("Terlalu banyak permintaan (429). Tunggu sebentar, lalu coba lagi.");
        return;
      }
      if (!resp.ok) {
        const data = await resp.json().catch(() => ({}));
        const pesan = data.detail?.[0]?.msg || `Gagal (${resp.status}).`;
        setGalat(pesan);
        return;
      }
      const data = await resp.json();
      setHasil(data);
      setHasilEdit(data.poin.map((p) => "- " + p).join("\n") + "\nKategori: " + data.kategori);
    } catch (e) {
      if (e.name === "AbortError") {
        setStatus("Dibatalkan.");
      } else {
        setGalat("Tidak dapat terhubung ke server. Periksa apakah API berjalan.");
      }
    } finally {
      setMemuat(false);
      if (pengendali.current?.signal.aborted) setStatus("Dibatalkan.");
      else setStatus("");
    }
  }

  function batal() {
    pengendali.current?.abort();
  }

  return (
    <main style={{ maxWidth: 640, margin: "2rem auto", fontFamily: "sans-serif", padding: "0 1rem" }}>
      <h1>Ringkas pengumuman</h1>
      <p>Tempel teks pengumuman (50 sampai 4100 karakter), lalu tekan Ringkas.</p>
      <textarea
        value={teks}
        onChange={(e) => setTeks(e.target.value)}
        rows={8}
        style={{ width: "100%" }}
        placeholder="Tempel teks pengumuman di sini..."
      />
      <p>{teks.length} karakter</p>
      <div style={{ display: "flex", gap: "0.5rem" }}>
        <button onClick={ringkas} disabled={memuat || teks.length < 50}>
          {memuat ? "Meringkas..." : "Ringkas"}
        </button>
        {memuat && <button onClick={batal}>Batal</button>}
      </div>
      {status && <p role="status">{status}</p>}
      {galat && <p role="alert" style={{ color: "red" }}>{galat}</p>}
      {hasil && (
        <section>
          <h2>Hasil ringkasan <span style={{ fontSize: "0.8rem", border: "1px solid", padding: "0.1rem 0.4rem" }}>Dibuat AI</span></h2>
          <p>Hasil ini dibuat AI — periksa dan ubah seperlunya sebelum dipakai.</p>
          <textarea value={hasilEdit} onChange={(e) => setHasilEdit(e.target.value)} rows={6} style={{ width: "100%" }} />
          <p>Kategori: {hasil.kategori}</p>
        </section>
      )}
    </main>
  );
}
