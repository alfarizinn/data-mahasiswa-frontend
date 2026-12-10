import { useState } from 'react';
import { validasiMahasiswa } from '../utils/mahasiswaHelper';

function FormMahasiswa({ onTambah }) {
  const [nim, setNim] = useState('');
  const [nama, setNama] = useState('');
  const [jurusan, setJurusan] = useState('');
  const [error, setError] = useState('');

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

    setNim('');
    setNama('');
    setJurusan('');
    setError('');
  };

  return (
    <form className="form-mahasiswa" onSubmit={handleSubmit}>
      <h3>Tambah Mahasiswa Baru</h3>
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