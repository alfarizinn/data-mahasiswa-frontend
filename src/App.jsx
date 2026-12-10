import { useState, useEffect, useMemo, useCallback } from 'react';
import './App.css';
import Header from './components/Header';
import RingkasanData from './components/RingkasanData';
import FormMahasiswa from './components/FormMahasiswa';
import DaftarMahasiswa from './components/DaftarMahasiswa';
import { filterMahasiswa } from './utils/mahasiswaHelper';

function App() {
  const [daftarMahasiswa, setDaftarMahasiswa] = useState([
    {
      id: 1,
      nim: '103022400012',
      nama: 'Rizky Pratama',
      jurusan: 'S1 Rekayasa Perangkat Lunak',
    },
    {
      id: 2,
      nim: '103022400045',
      nama: 'Nadia Putri',
      jurusan: 'S1 Informatika',
    },
    {
      id: 3,
      nim: '103022400089',
      nama: 'Fajar Nugroho',
      jurusan: 'S1 Sistem Informasi',
    },
  ]);

  const [kataKunci, setKataKunci] = useState('');
  const [kataKunciDebounce, setKataKunciDebounce] = useState('');

  // Optimisasi 1: Debouncing input pencarian (tunda 300ms)
  useEffect(() => {
    const timer = setTimeout(() => {
      setKataKunciDebounce(kataKunci);
    }, 300);

    return () => clearTimeout(timer);
  }, [kataKunci]);

  // Optimisasi 2: useMemo & useCallback cegah komputasi/render ulang berlebihan
  const hasilFilter = useMemo(() => {
    return filterMahasiswa(daftarMahasiswa, kataKunciDebounce);
  }, [daftarMahasiswa, kataKunciDebounce]);

  const tambahMahasiswa = useCallback((mahasiswaBaru) => {
    setDaftarMahasiswa((prev) => [...prev, mahasiswaBaru]);
  }, []);

  return (
    <div className="container">
      <Header />
      <RingkasanData total={hasilFilter.length} />
      <FormMahasiswa onTambah={tambahMahasiswa} />
      <input
        type="text"
        className="input-cari"
        placeholder="Cari mahasiswa (nama, NIM, atau jurusan)..."
        value={kataKunci}
        onChange={(e) => setKataKunci(e.target.value)}
      />
      <DaftarMahasiswa daftarMahasiswa={hasilFilter} />
    </div>
  );
}

export default App;