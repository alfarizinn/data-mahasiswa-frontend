import { useState } from 'react';

function FormMahasiswa({ onTambah }) {
  const [nim, setNim] = useState('');
  const [nama, setNama] = useState('');
  const [jurusan, setJurusan] = useState('');

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!nim.trim() || !nama.trim() || !jurusan.trim()) return;

    onTambah({
      id: Date.now(),
      nim,
      nama,
      jurusan,
    });

    setNim('');
    setNama('');
    setJurusan('');
  };

  return (
    <form className="form-mahasiswa" onSubmit={handleSubmit}>
      <h3>Tambah Mahasiswa Baru</h3>
      <input
        type="text"
        placeholder="Masukkan NIM"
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