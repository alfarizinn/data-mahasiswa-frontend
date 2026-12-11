import { useState } from 'react';
import { validasiMahasiswa } from '../utils/mahasiswaHelper';

function FormMahasiswa({ onTambah }) {
  const [teksAi, setTeksAi] = useState('');
  const [loadingAi, setLoadingAi] = useState(false);
  const [pesanDraf, setPesanDraf] = useState('');
  const [errorAi, setErrorAi] = useState('');

  const [nim, setNim] = useState('');
  const [nama, setNama] = useState('');
  const [jurusan, setJurusan] = useState('');
  const [error, setError] = useState('');

  const handleIsiDenganAi = async () => {
    if (!teksAi.trim()) {
      setErrorAi('Ketik kalimat data mahasiswa dulu sebelum memproses AI.');
      return;
    }

    setLoadingAi(true);
    setErrorAi('');
    setPesanDraf('');

    try {
      const response = await fetch('http://localhost:3000/ai/parse', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          Authorization: 'Bearer token-mahasiswa-2026',
        },
        body: JSON.stringify({ teks: teksAi }),
      });

      const hasil = await response.json();

      if (!response.ok) {
        const pesanServer = Array.isArray(hasil.message)
          ? hasil.message.join(', ')
          : hasil.message;
        throw new Error(pesanServer || 'Gagal memproses permintaan AI');
      }

      // Isi form sebagai draf (Human-in-the-loop: belum disimpan otomatis)
      setNim(hasil.data?.nim || '');
      setNama(hasil.data?.nama || '');
      setJurusan(hasil.data?.jurusan || '');
      setError('');
      setPesanDraf(
        'Draf diisi oleh AI. Periksa kembali isian di bawah, lalu klik "Tambah" untuk menyimpan.'
      );
    } catch (err) {
      setErrorAi(err.message || 'Terjadi gangguan saat menghubungi layanan AI.');
    } finally {
      setLoadingAi(false);
    }
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    const cek = validasiMahasiswa(nim, nama, jurusan);
    if (!cek.valid) {
      setError(cek.pesan);
      return;
    }

    onTambah({
      id: Date.now(),
      nim: nim.trim(),
      nama: nama.trim(),
      jurusan: jurusan.trim(),
    });

    setTeksAi('');
    setNim('');
    setNama('');
    setJurusan('');
    setError('');
    setPesanDraf('');
    setErrorAi('');
  };

  return (
    <form className="form-mahasiswa" onSubmit={handleSubmit}>
      <h3>Tambah Mahasiswa Baru</h3>

      <div className="box-ai">
        <label htmlFor="input-ai">Isi Otomatis Pakai AI (Teks Bebas):</label>
        <textarea
          id="input-ai"
          rows="2"
          placeholder='Contoh: Daftarkan Rina Marlina NIM 103022400150 jurusan S1 Informatika'
          value={teksAi}
          onChange={(e) => setTeksAi(e.target.value)}
        />
        <button
          type="button"
          className="btn-ai"
          onClick={handleIsiDenganAi}
          disabled={loadingAi}
        >
          {loadingAi ? 'Memproses AI...' : 'Isi Draf dengan AI'}
        </button>
        {errorAi && <p className="pesan-error">{errorAi}</p>}
        {pesanDraf && <p className="pesan-draf">{pesanDraf}</p>}
      </div>

      {error && <p className="pesan-error">{error}</p>}
      <input
        type="text"
        placeholder="Masukkan NIM (8-15 digit angka)"
        value={nim}
        onChange={(e) => setNim(e.target.value)}
      />
      <input
        type="text"
        placeholder="Masukkan Nama Lengkap"
        value={nama}
        onChange={(e) => setNama(e.target.value)}
      />
      <input
        type="text"
        placeholder="Masukkan Jurusan"
        value={jurusan}
        onChange={(e) => setJurusan(e.target.value)}
      />
      <button type="submit">Tambah</button>
    </form>
  );
}

export default FormMahasiswa;